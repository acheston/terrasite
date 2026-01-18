import { NextRequest, NextResponse } from 'next/server'
import { verifySession } from '@/lib/auth'
import { saveBlogPost, deleteBlogPost, readBlogPost } from '@/lib/blog'

export async function PUT(
  request: NextRequest,
  { params }: { params: { slug: string } }
) {
  const isAuthenticated = await verifySession()

  if (!isAuthenticated) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const post = await request.json()

    if (!post.title || !post.slug || !post.content || !post.date || !post.excerpt) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    // If slug changed, check if new slug exists
    if (post.slug !== params.slug) {
      const existing = await readBlogPost(post.slug)
      if (existing) {
        return NextResponse.json({ error: 'Blog post with this slug already exists' }, { status: 400 })
      }
      // Delete old post if slug changed
      await deleteBlogPost(params.slug)
    }

    await saveBlogPost(post)
    return NextResponse.json({ success: true, post })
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

  try {
    await deleteBlogPost(params.slug)
    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
