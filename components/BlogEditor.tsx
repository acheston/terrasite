'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

interface BlogPost {
  title: string
  slug: string
  date: string
  excerpt: string
  content: string
}

interface BlogEditorProps {
  initialPost: BlogPost
  isNew: boolean
}

export default function BlogEditor({ initialPost, isNew }: BlogEditorProps) {
  const router = useRouter()
  const [post, setPost] = useState(initialPost)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const url = isNew ? '/api/admin/blog' : `/api/admin/blog/${initialPost.slug}`
      const method = isNew ? 'POST' : 'PUT'

      // Convert date to ISO string
      const postData = {
        ...post,
        date: new Date(post.date).toISOString(),
      }

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(postData),
      })

      const data = await response.json()

      if (response.ok) {
        router.push('/admin')
        router.refresh()
      } else {
        setError(data.error || 'Failed to save post')
      }
    } catch (err) {
      setError('An error occurred. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <div className="admin-header">
        <h1>{isNew ? 'Create New Blog Post' : `Edit Blog Post: ${initialPost.title}`}</h1>
        <Link href="/admin" className="btn btn-secondary">
          Back to Dashboard
        </Link>
      </div>

      <form onSubmit={handleSubmit} className="admin-section">
        <div className="form-group">
          <label htmlFor="title">Post Title</label>
          <input
            type="text"
            id="title"
            value={post.title}
            onChange={(e) => setPost({ ...post, title: e.target.value })}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="slug">URL Slug</label>
          <input
            type="text"
            id="slug"
            value={post.slug}
            onChange={(e) => setPost({ ...post, slug: e.target.value.toLowerCase().replace(/\s+/g, '-') })}
            required
            placeholder="e.g., my-first-post"
          />
          <small style={{ color: '#718096', marginTop: '0.25rem', display: 'block' }}>
            This will be the URL: /blog/{post.slug || 'slug'}
          </small>
        </div>

        <div className="form-group">
          <label htmlFor="date">Date</label>
          <input
            type="date"
            id="date"
            value={post.date}
            onChange={(e) => setPost({ ...post, date: e.target.value })}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="excerpt">Excerpt</label>
          <textarea
            id="excerpt"
            value={post.excerpt}
            onChange={(e) => setPost({ ...post, excerpt: e.target.value })}
            required
            rows={3}
            placeholder="Short description of the post..."
          />
        </div>

        <div className="form-group">
          <label htmlFor="content">Content (Markdown)</label>
          <textarea
            id="content"
            value={post.content}
            onChange={(e) => setPost({ ...post, content: e.target.value })}
            required
            placeholder="Write your blog post in Markdown format..."
          />
          <small style={{ color: '#718096', marginTop: '0.25rem', display: 'block' }}>
            You can use Markdown syntax: # for headings, **bold**, *italic*, etc.
          </small>
        </div>

        {error && <p style={{ color: '#e53e3e', marginBottom: '1rem' }}>{error}</p>}

        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Saving...' : isNew ? 'Create Post' : 'Save Changes'}
          </button>
          <Link href="/admin" className="btn btn-secondary">
            Cancel
          </Link>
        </div>
      </form>
    </>
  )
}
