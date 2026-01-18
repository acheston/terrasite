import { NextRequest, NextResponse } from 'next/server'
import { verifySession } from '@/lib/auth'
import { saveBlogPost, readBlogPost } from '@/lib/blog'

export async function POST(request: NextRequest) {
  const isAuthenticated = await verifySession()

  if (!isAuthenticated) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const post = await request.json()

    if (!post.title || !post.slug || !post.content || !post.date || !post.excerpt) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    // Check if post already exists
    const existing = await readBlogPost(post.slug)
    if (existing) {
      return NextResponse.json({ error: 'Blog post with this slug already exists' }, { status: 400 })
    }

    await saveBlogPost(post)
    return NextResponse.json({ success: true, post })
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
