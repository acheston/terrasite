'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

interface Page {
  title: string
  slug: string
  content: string
  order?: number
}

interface BlogPost {
  title: string
  slug: string
  date: string
  excerpt: string
}

interface AdminDashboardProps {
  initialPages: Page[]
  initialPosts: BlogPost[]
}

export default function AdminDashboard({ initialPages, initialPosts }: AdminDashboardProps) {
  const router = useRouter()
  const [pages, setPages] = useState(initialPages)
  const [posts, setPosts] = useState(initialPosts)

  const handleLogout = async () => {
    await fetch('/api/admin/logout', { method: 'POST' })
    router.push('/admin/login')
    router.refresh()
  }

  const handleDeletePage = async (slug: string) => {
    if (slug === 'home') {
      alert('The home page cannot be deleted.')
      return
    }

    if (!confirm(`Are you sure you want to delete the page "${slug}"?`)) {
      return
    }

    const response = await fetch(`/api/admin/pages/${slug}`, {
      method: 'DELETE',
    })

    if (response.ok) {
      setPages(pages.filter(p => p.slug !== slug))
      router.refresh()
    } else {
      alert('Failed to delete page')
    }
  }

  const handleDeletePost = async (slug: string) => {
    if (!confirm(`Are you sure you want to delete the blog post "${slug}"?`)) {
      return
    }

    const response = await fetch(`/api/admin/blog/${slug}`, {
      method: 'DELETE',
    })

    if (response.ok) {
      setPosts(posts.filter(p => p.slug !== slug))
      router.refresh()
    } else {
      alert('Failed to delete post')
    }
  }

  return (
    <>
      <div className="admin-header">
        <h1>Admin Dashboard</h1>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <Link href="/admin/settings" className="btn btn-secondary">
            Site Settings
          </Link>
          <button onClick={handleLogout} className="btn btn-secondary">
            Logout
          </button>
        </div>
      </div>

      <div className="admin-section">
        <h2>Pages</h2>
        <Link href="/admin/pages/new" className="btn btn-primary" style={{ marginBottom: '1rem' }}>
          Add New Page
        </Link>
        <ul className="admin-list">
          {pages.map((page) => (
            <li key={page.slug} className="admin-list-item">
              <span>
                <Link href={`/admin/pages/${page.slug}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                  {page.title} ({page.slug}) {page.order !== undefined && <span style={{ color: '#718096', fontSize: '0.9rem' }}>• Order: {page.order}</span>}
                </Link>
              </span>
              <div>
                <Link href={`/admin/pages/${page.slug}`} className="btn btn-secondary" style={{ marginRight: '0.5rem' }}>
                  Edit
                </Link>
                {page.slug !== 'home' && (
                  <button
                    onClick={() => handleDeletePage(page.slug)}
                    className="btn btn-danger"
                  >
                    Delete
                  </button>
                )}
                {page.slug === 'home' && (
                  <span style={{ color: '#718096', fontSize: '0.875rem' }}>Cannot delete</span>
                )}
              </div>
            </li>
          ))}
          {pages.length === 0 && <li>No pages yet. Create one to get started!</li>}
        </ul>
      </div>

      <div className="admin-section">
        <h2>Blog Posts</h2>
        <Link href="/admin/blog/new" className="btn btn-primary" style={{ marginBottom: '1rem' }}>
          Add New Blog Post
        </Link>
        <ul className="admin-list">
          {posts.map((post) => (
            <li key={post.slug} className="admin-list-item">
              <span>
                <Link href={`/admin/blog/${post.slug}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                  {post.title} ({new Date(post.date).toLocaleDateString()})
                </Link>
              </span>
              <div>
                <Link href={`/admin/blog/${post.slug}`} className="btn btn-secondary" style={{ marginRight: '0.5rem' }}>
                  Edit
                </Link>
                <button
                  onClick={() => handleDeletePost(post.slug)}
                  className="btn btn-danger"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
          {posts.length === 0 && <li>No blog posts yet. Create one to get started!</li>}
        </ul>
      </div>
    </>
  )
}
