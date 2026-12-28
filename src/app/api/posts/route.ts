import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'
import { revalidatePath, revalidateTag } from 'next/cache'
import { generateSlug, estimateReadTime } from '@/lib/utils'

export async function GET(req: NextRequest) {
  const supabase = await createClient()
  const { searchParams } = new URL(req.url)
  const status = searchParams.get('status')
  const slug = searchParams.get('slug')
  const limit = parseInt(searchParams.get('limit') || '20')
  const page = parseInt(searchParams.get('page') || '1')
  const from = (page - 1) * limit
  const uncategorized = searchParams.get('uncategorized')

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let query: any = supabase
    .from('posts')
    .select(`
      id, title, slug, excerpt, featured_image, image_caption,
      status, featured, trending, popular, read_time, view_count,
      published_at, scheduled_at, created_at, updated_at,
      seo_title, meta_description, og_image, canonical_url,
      category:categories!category_id(id, name, slug, color, icon),
      author:profiles!author_id(id, full_name, avatar_url),
      tags:post_tags(tag:tags(id, name, slug))
    `, { count: 'exact' })
    .order('created_at', { ascending: false })
    .range(from, from + limit - 1)

  if (status) query = query.eq('status', status)
  if (slug) query = query.eq('slug', slug).single()
  if (uncategorized) query = query.is('category_id', null)

  const { data, error, count } = await query
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json({ data, count })
}

export async function POST(req: NextRequest) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const body = await req.json()
  const slug = body.slug || generateSlug(body.title)
  const readTime = estimateReadTime(body.body || '')
  const suppliedPublishedAt = body.published_at ? new Date(body.published_at) : null
  if (suppliedPublishedAt && (!Number.isFinite(suppliedPublishedAt.getTime()) || suppliedPublishedAt.getTime() > Date.now())) {
    return NextResponse.json({ error: 'Publication date must be a valid date that is not in the future. Use scheduling for future releases.' }, { status: 400 })
  }

  // Handle tags separately
  const tagNames: string[] = body.tags || []
  const categoryIds: string[] = body.category_ids || []
  const seriesAssignments: { series_id: string; series_order: number | null }[] = Array.isArray(body.series_assignments)
    ? body.series_assignments.filter((item: { series_id?: string }) => item?.series_id).map((item: { series_id: string; series_order?: number | null }) => ({
        series_id: item.series_id,
        series_order: item.series_order == null ? null : Number(item.series_order),
      }))
    : body.series_id ? [{ series_id: body.series_id, series_order: body.series_order == null ? null : Number(body.series_order) }] : []

  const { data: post, error } = await supabase
    .from('posts')
    .insert({
      title: body.title,
      slug,
      excerpt: body.excerpt,
      body: body.body,
      body_json: body.body_json,
      featured_image: body.featured_image,
      image_caption: body.image_caption,
      author_id: user.id,
      category_id: body.category_id || null,
      section: body.section || 'insights',
      series_id: seriesAssignments[0]?.series_id || null,
      series_order: seriesAssignments[0]?.series_order ?? null,
      status: body.status || 'draft',
      featured: body.featured || false,
      trending: body.trending || false,
      popular: body.popular || false,
      seo_title: body.seo_title,
      meta_description: body.meta_description,
      og_image: body.og_image,
      canonical_url: body.canonical_url,
      published_at: body.status === 'published' ? (suppliedPublishedAt?.toISOString() || new Date().toISOString()) : null,
      scheduled_at: body.scheduled_at || null,
      read_time: readTime,
      faq: body.faq || [],
      related_post_ids: Array.isArray(body.related_post_ids) ? body.related_post_ids.filter((id:unknown)=>typeof id==='string' && /^[0-9a-f-]{36}$/i.test(id)) : [],
    })
    .select()
    .single()

  if (error) return NextResponse.json({ error: error.message }, { status: 400 })

  if (seriesAssignments.length > 0 && post) {
    const { error: seriesError } = await supabase.from('post_series').insert(
      seriesAssignments.map(assignment => ({ post_id: post.id, ...assignment }))
    )
    if (seriesError) {
      await supabase.from('posts').delete().eq('id', post.id)
      return NextResponse.json({ error: seriesError.message }, { status: 400 })
    }
  }

  // Handle tags
  if (tagNames.length > 0 && post) {
    for (const name of tagNames) {
      const tagSlug = generateSlug(name)
      const { data: tag } = await supabase
        .from('tags')
        .upsert({ name, slug: tagSlug }, { onConflict: 'slug' })
        .select('id')
        .single()
      if (tag) {
        await supabase.from('post_tags').upsert({ post_id: post.id, tag_id: tag.id })
      }
    }
  }

  // Handle categories (multi-category support)
  if (categoryIds.length > 0 && post) {
    for (const catId of categoryIds) {
      await supabase.from('post_categories').upsert({ post_id: post.id, category_id: catId })
    }
  }

  if (post) {
    const section = post.section === 'coffee' ? 'coffee' : post.section === 'how-to' ? 'how-to' : 'insights'
    revalidateTag('posts', { expire: 0 })
  revalidatePath('/sitemap.xml')
  revalidatePath('/llms.txt')
    revalidatePath('/')
    revalidatePath('/how-to')
    revalidatePath(`/${section}`)
    if (post.slug) revalidatePath(`/${section}/${post.slug}`)
  }

  return NextResponse.json({ data: post }, { status: 201 })
}
