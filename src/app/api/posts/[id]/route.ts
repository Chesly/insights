import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'
import { revalidatePath, revalidateTag } from 'next/cache'
import { generateSlug, estimateReadTime } from '@/lib/utils'
import { getSessionProfile, isAllowedElevatedAccess } from '@/lib/auth/session'

function revalidatePost(post: { slug?: string | null; section?: string | null } | null) {
  if (!post) return
  const section = post.section === 'coffee' ? 'coffee' : post.section === 'how-to' ? 'how-to' : 'insights'
  revalidateTag('posts', { expire: 0 })
  revalidatePath('/sitemap.xml')
  revalidatePath('/llms.txt')
  revalidatePath('/')
  revalidatePath('/how-to')
  revalidatePath(`/${section}`)
  if (post.slug) revalidatePath(`/${section}/${post.slug}`)
}

// Authors (non-elevated role) may only edit/delete posts they wrote
// themselves. Elevated roles (admin/super_admin) are unrestricted, and a
// role-check failure fails open — see getSessionProfile.
async function assertCanModify(supabase: Awaited<ReturnType<typeof createClient>>, postId: string, userId: string) {
  const session = await getSessionProfile()
  if (!session || isAllowedElevatedAccess(session)) return null
  const { data: post } = await supabase.from('posts').select('author_id').eq('id', postId).single()
  if (post && post.author_id !== userId) {
    return NextResponse.json({ error: 'You can only edit your own posts.' }, { status: 403 })
  }
  return null
}

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('posts')
    .select(`
      *,
      category:categories!category_id(id, name, slug, color, icon),
      author:profiles!author_id(id, full_name, avatar_url, email),
      tags:post_tags(tag:tags(id, name, slug))
    `)
    .eq('id', id)
    .single()

  if (error) return NextResponse.json({ error: error.message }, { status: 404 })
  return NextResponse.json({ data })
}

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const forbidden = await assertCanModify(supabase, id, user.id)
  if (forbidden) return forbidden

  const body = await req.json()
  const tagNames: string[] = body.tags || []
  const categoryIds: string[] = body.category_ids || []
  const seriesAssignments: { series_id: string; series_order: number | null }[] = Array.isArray(body.series_assignments)
    ? body.series_assignments.filter((item: { series_id?: string }) => item?.series_id).map((item: { series_id: string; series_order?: number | null }) => ({
        series_id: item.series_id,
        series_order: item.series_order == null ? null : Number(item.series_order),
      }))
    : body.series_id ? [{ series_id: body.series_id, series_order: body.series_order == null ? null : Number(body.series_order) }] : []
  const { tags: _tags, category_ids: _categoryIds, series_assignments: _seriesAssignments, ...postData } = body

  const { data: previousPost } = await supabase.from('posts').select('slug, section, published_at, body, body_json').eq('id', id).single()

  // Never overwrite a stored article with an unexpectedly empty editor payload.
  const meaningfulBody = (html: unknown) => typeof html === 'string' && (/<(?:img|video|table|iframe)\b/i.test(html) || html.replace(/<[^>]*>/g, '').replace(/&nbsp;|&#160;/gi, '').trim().length > 0)
  if (previousPost && meaningfulBody(previousPost.body) && 'body' in postData && !meaningfulBody(postData.body)) {
    return NextResponse.json({ error: 'The article body is empty. Reload the editor before saving to protect the existing content.' }, { status: 400 })
  }

  // Validate an explicitly edited publication date. Scheduled release remains separate.
  if (postData.published_at) {
    const requestedDate = new Date(postData.published_at)
    if (!Number.isFinite(requestedDate.getTime()) || requestedDate.getTime() > Date.now()) {
      return NextResponse.json({ error: 'Publication date must be valid and not in the future. Use scheduling for future releases.' }, { status: 400 })
    }
    postData.published_at = requestedDate.toISOString()
  }
  // Auto set published_at
  if (postData.status === 'published' && !postData.published_at) {
    postData.published_at = previousPost?.published_at || new Date().toISOString()
  }
  if (postData.body) {
    postData.read_time = estimateReadTime(postData.body)
  }
  if (postData.title && !body.slug) {
    // Only auto-generate if explicitly not sent
  }

  const { data: post, error } = await supabase
    .from('posts')
    .update({ ...postData, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single()

  if (error) return NextResponse.json({ error: error.message }, { status: 400 })

  // Sync tags
  await supabase.from('post_tags').delete().eq('post_id', id)
  for (const name of tagNames) {
    const tagSlug = generateSlug(name)
    const { data: tag } = await supabase
      .from('tags')
      .upsert({ name, slug: tagSlug }, { onConflict: 'slug' })
      .select('id')
      .single()
    if (tag) await supabase.from('post_tags').upsert({ post_id: id, tag_id: tag.id })
  }

  // Sync categories (multi-category support)
  await supabase.from('post_categories').delete().eq('post_id', id)
  for (const catId of categoryIds) {
    await supabase.from('post_categories').upsert({ post_id: id, category_id: catId })
  }

  // Keep the many-to-many series assignments in sync with the post.
  await supabase.from('post_series').delete().eq('post_id', id)
  if (seriesAssignments.length > 0) {
    const { error: seriesError } = await supabase.from('post_series').insert(
      seriesAssignments.map(assignment => ({ post_id: id, ...assignment }))
    )
    if (seriesError) return NextResponse.json({ error: seriesError.message }, { status: 400 })
  }

  revalidatePost(previousPost)
  revalidatePost(post)

  return NextResponse.json({ data: post })
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const forbidden = await assertCanModify(supabase, id, user.id)
  if (forbidden) return forbidden

  const { data: existing } = await supabase.from('posts').select('slug, section').eq('id', id).single()

  // Delete tags junction first
  await supabase.from('post_tags').delete().eq('post_id', id)
  const { error } = await supabase.from('posts').delete().eq('id', id)
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })

  revalidatePost(existing)

  return NextResponse.json({ success: true })
}
