import { NextRequest, NextResponse } from 'next/server'
import { verifySession } from '@/lib/auth'
import { savePageContent, deletePage, readPageContent } from '@/lib/content'

export async function PUT(
  request: NextRequest,
  { params }: { params: { slug: string } }
) {
  const isAuthenticated = await verifySession()

  if (!isAuthenticated) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const page = await request.json()

    if (!page.title || !page.slug || page.content === undefined) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    // Prevent changing the slug of the home page
    if (params.slug === 'home' && page.slug !== 'home') {
      return NextResponse.json({ error: 'The home page slug cannot be changed' }, { status: 400 })
    }

    // If slug changed, check if new slug exists
    if (page.slug !== params.slug) {
      const existing = await readPageContent(page.slug)
      if (existing) {
        return NextResponse.json({ error: 'Page with this slug already exists' }, { status: 400 })
      }
      // Delete old page if slug changed
      await deletePage(params.slug)
    }

    await savePageContent(page)
    return NextResponse.json({ success: true, page })
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { slug: string } }
) {
  const isAuthenticated = await verifySession()

  if (!isAuthenticated) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  // Prevent deletion of home page
  if (params.slug === 'home') {
    return NextResponse.json({ error: 'The home page cannot be deleted' }, { status: 400 })
  }

  try {
    await deletePage(params.slug)
    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
