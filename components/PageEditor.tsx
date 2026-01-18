'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import RichTextEditor from './RichTextEditor'

interface Page {
  title: string
  slug: string
  content: string
  order?: number
  image?: string
  imageSize?: 'small' | 'medium' | 'large'
  imageLayout?: 'standalone' | 'left' | 'right'
}

interface PageEditorProps {
  initialPage: Page
  isNew: boolean
}

export default function PageEditor({ initialPage, isNew }: PageEditorProps) {
  const router = useRouter()
  const [page, setPage] = useState(initialPage)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [uploading, setUploading] = useState(false)

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setUploading(true)
    setError('')

    try {
      const formData = new FormData()
      formData.append('file', file)

      const response = await fetch('/api/admin/upload', {
        method: 'POST',
        body: formData,
      })

      const data = await response.json()

      if (response.ok) {
        setPage({ ...page, image: data.path })
      } else {
        setError(data.error || 'Failed to upload image')
      }
    } catch (err) {
      setError('An error occurred while uploading the image.')
    } finally {
      setUploading(false)
    }
  }

  const handleRemoveImage = () => {
    setPage({ ...page, image: undefined })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const url = isNew ? '/api/admin/pages' : `/api/admin/pages/${initialPage.slug}`
      const method = isNew ? 'POST' : 'PUT'

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(page),
      })

      const data = await response.json()

      if (response.ok) {
        router.push('/admin')
        router.refresh()
      } else {
        setError(data.error || 'Failed to save page')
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
        <h1>{isNew ? 'Create New Page' : `Edit Page: ${initialPage.title}`}</h1>
        <Link href="/admin" className="btn btn-secondary">
          Back to Dashboard
        </Link>
      </div>

      <form onSubmit={handleSubmit} className="admin-section">
        <div className="form-group">
          <label htmlFor="title">Page Title</label>
          <input
            type="text"
            id="title"
            value={page.title}
            onChange={(e) => setPage({ ...page, title: e.target.value })}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="slug">URL Slug</label>
          <input
            type="text"
            id="slug"
            value={page.slug}
            onChange={(e) => setPage({ ...page, slug: e.target.value.toLowerCase().replace(/\s+/g, '-') })}
            required
            disabled={page.slug === 'home' && !isNew}
            placeholder="e.g., services, testimonials"
          />
          <small style={{ color: '#718096', marginTop: '0.25rem', display: 'block' }}>
            {page.slug === 'home' && !isNew 
              ? 'The home page slug cannot be changed'
              : `This will be the URL: /${page.slug || 'slug'}`}
          </small>
        </div>

        <div className="form-group">
          <label htmlFor="order">Navigation Order</label>
          <input
            type="number"
            id="order"
            value={page.order ?? ''}
            onChange={(e) => setPage({ ...page, order: e.target.value ? parseInt(e.target.value) : undefined })}
            placeholder="e.g., 1, 2, 3 (lower numbers appear first)"
          />
          <small style={{ color: '#718096', marginTop: '0.25rem', display: 'block' }}>
            Lower numbers appear first in the navigation. Leave empty to add to end.
          </small>
        </div>

        <div className="form-group">
          <label htmlFor="image">Page Image</label>
          {page.image && (
            <div style={{ marginBottom: '1rem' }}>
              <img
                src={page.image}
                alt="Page preview"
                style={{
                  maxWidth: '100%',
                  maxHeight: '300px',
                  objectFit: 'contain',
                  border: '1px solid #e2e8f0',
                  borderRadius: '4px',
                  padding: '0.5rem',
                  backgroundColor: '#f7fafc',
                }}
              />
              <button
                type="button"
                onClick={handleRemoveImage}
                className="btn btn-danger"
                style={{ marginTop: '0.5rem' }}
              >
                Remove Image
              </button>
            </div>
          )}
          <input
            type="file"
            id="image"
            accept="image/*"
            onChange={handleImageUpload}
            disabled={uploading}
          />
          <small style={{ color: '#718096', marginTop: '0.25rem', display: 'block' }}>
            {uploading ? 'Uploading...' : 'Upload an image to display at the top of the page. Max size: 5MB'}
          </small>
          {page.image && (
            <>
              <div className="form-group" style={{ marginTop: '1rem' }}>
                <label htmlFor="imageSize">Image Size</label>
                <select
                  id="imageSize"
                  value={page.imageSize || 'large'}
                  onChange={(e) => setPage({ ...page, imageSize: e.target.value as 'small' | 'medium' | 'large' })}
                >
                  <option value="small">Small (1/3 width)</option>
                  <option value="medium">Medium (1/2 width)</option>
                  <option value="large">Large (full width)</option>
                </select>
                <small style={{ color: '#718096', marginTop: '0.25rem', display: 'block' }}>
                  Choose how wide the image should appear on the page.
                </small>
              </div>
              <div className="form-group" style={{ marginTop: '1rem' }}>
                <label htmlFor="imageLayout">Image Layout</label>
                <select
                  id="imageLayout"
                  value={page.imageLayout || 'standalone'}
                  onChange={(e) => setPage({ ...page, imageLayout: e.target.value as 'standalone' | 'left' | 'right' })}
                >
                  <option value="standalone">Standalone (image above text)</option>
                  <option value="left">Text left, image right</option>
                  <option value="right">Image left, text right</option>
                </select>
                <small style={{ color: '#718096', marginTop: '0.25rem', display: 'block' }}>
                  Choose how the image is positioned relative to the text content.
                </small>
              </div>
            </>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="content">Content</label>
          <RichTextEditor
            content={page.content}
            onChange={(html) => setPage({ ...page, content: html })}
          />
          <small style={{ color: '#718096', marginTop: '0.25rem', display: 'block' }}>
            Use the toolbar above to format your content. Bold, italic, headings, lists, links, and images are supported.
          </small>
        </div>

        {error && <p style={{ color: '#e53e3e', marginBottom: '1rem' }}>{error}</p>}

        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Saving...' : isNew ? 'Create Page' : 'Save Changes'}
          </button>
          <Link href="/admin" className="btn btn-secondary">
            Cancel
          </Link>
        </div>
      </form>
    </>
  )
}
