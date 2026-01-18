import { NextRequest, NextResponse } from 'next/server'
import { verifySession } from '@/lib/auth'
import { savePageContent, readPageContent } from '@/lib/content'

export async function POST(request: NextRequest) {
  const isAuthenticated = await verifySession()

  if (!isAuthenticated) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const page = await request.json()

    if (!page.title || !page.slug || page.content === undefined) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    // Check if page already exists
    const existing = await readPageContent(page.slug)
    if (existing) {
      return NextResponse.json({ error: 'Page with this slug already exists' }, { status: 400 })
    }

    await savePageContent(page)
    return NextResponse.json({ success: true, page })
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
