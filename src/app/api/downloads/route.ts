import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'
import { revalidatePath, revalidateTag } from 'next/cache'
import { getSessionProfile, isAllowedElevatedAccess } from '@/lib/auth/session'
import { isOwnedImageKitUrl, downloadAssetUrls } from '@/lib/imagekit'

export async function GET() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const session = await getSessionProfile()
  if (!session || !isAllowedElevatedAccess(session)) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  }
  const { data, error } = await supabase
    .from('downloads')
    .select('*, category:categories(id,name,color,icon)')
    .order('created_at', { ascending: false })
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json({ data })
}

export async function POST(req: NextRequest) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const session = await getSessionProfile()
  if (!session || !isAllowedElevatedAccess(session)) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  }
  const body = await req.json()
  if (downloadAssetUrls(body).some(url => !isOwnedImageKitUrl(url))) {
    return NextResponse.json({ error: 'Use files and images from this site’s ImageKit account.' }, { status: 400 })
  }
  const { data, error } = await supabase.from('downloads').insert(body).select().single()
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  revalidateTag('downloads', { expire: 0 })
  revalidatePath('/sitemap.xml')
  revalidatePath('/llms.txt')
  revalidatePath('/tools')
  if (data?.slug) revalidatePath(`/tools/${data.slug}`)
  return NextResponse.json({ data }, { status: 201 })
}
