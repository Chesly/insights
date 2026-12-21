import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'
import { revalidateTag } from 'next/cache'
import { getSessionProfile, isAllowedElevatedAccess } from '@/lib/auth/session'

export async function GET() {
  const supabase = await createClient()
  const { data, error } = await supabase.from('site_settings').select('key,value')
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  const settings: Record<string, string> = {}
  data?.forEach((row) => { settings[row.key] = row.value || '' })
  return NextResponse.json({ data: settings })
}

export async function PUT(req: NextRequest) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const session = await getSessionProfile()
  if (!session || !isAllowedElevatedAccess(session)) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  }

  const body = await req.json() as Record<string, string>
  const rows = Object.entries(body).map(([key, value]) => ({ key, value, updated_by: user.id }))
  if (rows.length === 0) return NextResponse.json({ data: {} })

  const { error } = await supabase.from('site_settings').upsert(rows, { onConflict: 'key' })
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  revalidateTag('site-settings', { expire: 0 })
  return NextResponse.json({ data: body })
}
