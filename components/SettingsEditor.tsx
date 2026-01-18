'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

interface SiteSettings {
  fontFamily?: string
  bodyFontSize?: string
  primaryColor?: string
  secondaryColor?: string
  accentColor?: string
  textColor?: string
  bgColor?: string
  lightBg?: string
  borderColor?: string
  navTextColor?: string
}

interface SettingsEditorProps {
  initialSettings: SiteSettings
}

const fontOptions = [
  { value: '-apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", "Oxygen", "Ubuntu", "Cantarell", "Fira Sans", "Droid Sans", "Helvetica Neue", sans-serif', label: 'System Default' },
  { value: '"Georgia", "Times New Roman", serif', label: 'Georgia (Serif)' },
  { value: '"Times New Roman", Times, serif', label: 'Times New Roman' },
  { value: '"Palatino Linotype", "Book Antiqua", Palatino, serif', label: 'Palatino' },
  { value: '"Arial", "Helvetica", sans-serif', label: 'Arial' },
  { value: '"Verdana", "Geneva", sans-serif', label: 'Verdana' },
  { value: '"Tahoma", "Geneva", sans-serif', label: 'Tahoma' },
  { value: '"Trebuchet MS", "Helvetica", sans-serif', label: 'Trebuchet MS' },
  { value: '"Courier New", Courier, monospace', label: 'Courier New (Monospace)' },
  { value: '"Lucida Console", Monaco, monospace', label: 'Lucida Console (Monospace)' },
  { value: '"Gill Sans", "Gill Sans MT", Calibri, sans-serif', label: 'Gill Sans' },
  { value: '"Helvetica Neue", Helvetica, Arial, sans-serif', label: 'Helvetica Neue' },
]

export default function SettingsEditor({ initialSettings }: SettingsEditorProps) {
  const router = useRouter()
  const [settings, setSettings] = useState(initialSettings)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSuccess(false)
    setLoading(true)

    try {
      const response = await fetch('/api/admin/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings),
      })

      const data = await response.json()

      if (response.ok) {
        setSuccess(true)
        router.refresh()
        setTimeout(() => setSuccess(false), 3000)
      } else {
        setError(data.error || 'Failed to save settings')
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
        <h1>Site Settings</h1>
        <Link href="/admin" className="btn btn-secondary">
          Back to Dashboard
        </Link>
      </div>

      <form onSubmit={handleSubmit} className="admin-section">
        <h2>Font Settings</h2>
        
        <div className="form-group">
          <label htmlFor="fontFamily">Font Family</label>
          <select
            id="fontFamily"
            value={settings.fontFamily || ''}
            onChange={(e) => setSettings({ ...settings, fontFamily: e.target.value })}
          >
            {fontOptions.map((font) => (
              <option key={font.value} value={font.value}>
                {font.label}
              </option>
            ))}
          </select>
          <small style={{ color: '#718096', marginTop: '0.25rem', display: 'block' }}>
            Choose the default font family for your site
          </small>
        </div>

        <div className="form-group">
          <label htmlFor="bodyFontSize">Body Font Size</label>
          <input
            type="text"
            id="bodyFontSize"
            value={settings.bodyFontSize || '1rem'}
            onChange={(e) => setSettings({ ...settings, bodyFontSize: e.target.value })}
            placeholder="1rem"
          />
          <small style={{ color: '#718096', marginTop: '0.25rem', display: 'block' }}>
            Set the default font size for body text. Use CSS units like rem, em, or px (e.g., 1rem, 16px, 1.2em)
          </small>
        </div>

        <h2 style={{ marginTop: '2rem', marginBottom: '1rem' }}>Color Settings</h2>

        <div className="form-group">
          <label htmlFor="primaryColor">Primary Color</label>
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            <input
              type="color"
              id="primaryColor"
              value={settings.primaryColor || '#4a5568'}
              onChange={(e) => setSettings({ ...settings, primaryColor: e.target.value })}
              style={{ width: '60px', height: '40px', cursor: 'pointer' }}
            />
            <input
              type="text"
              value={settings.primaryColor || '#4a5568'}
              onChange={(e) => setSettings({ ...settings, primaryColor: e.target.value })}
              placeholder="#4a5568"
              style={{ flex: 1 }}
            />
          </div>
          <small style={{ color: '#718096', marginTop: '0.25rem', display: 'block' }}>
            Main color for navigation bar, headings, and footer
          </small>
        </div>

        <div className="form-group">
          <label htmlFor="secondaryColor">Secondary Color</label>
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            <input
              type="color"
              id="secondaryColor"
              value={settings.secondaryColor || '#718096'}
              onChange={(e) => setSettings({ ...settings, secondaryColor: e.target.value })}
              style={{ width: '60px', height: '40px', cursor: 'pointer' }}
            />
            <input
              type="text"
              value={settings.secondaryColor || '#718096'}
              onChange={(e) => setSettings({ ...settings, secondaryColor: e.target.value })}
              placeholder="#718096"
              style={{ flex: 1 }}
            />
          </div>
          <small style={{ color: '#718096', marginTop: '0.25rem', display: 'block' }}>
            Used for subheadings and secondary text
          </small>
        </div>

        <div className="form-group">
          <label htmlFor="accentColor">Accent Color</label>
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            <input
              type="color"
              id="accentColor"
              value={settings.accentColor || '#ed8936'}
              onChange={(e) => setSettings({ ...settings, accentColor: e.target.value })}
              style={{ width: '60px', height: '40px', cursor: 'pointer' }}
            />
            <input
              type="text"
              value={settings.accentColor || '#ed8936'}
              onChange={(e) => setSettings({ ...settings, accentColor: e.target.value })}
              placeholder="#ed8936"
              style={{ flex: 1 }}
            />
          </div>
          <small style={{ color: '#718096', marginTop: '0.25rem', display: 'block' }}>
            Used for buttons and links
          </small>
        </div>

        <div className="form-group">
          <label htmlFor="textColor">Text Color</label>
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            <input
              type="color"
              id="textColor"
              value={settings.textColor || '#2d3748'}
              onChange={(e) => setSettings({ ...settings, textColor: e.target.value })}
              style={{ width: '60px', height: '40px', cursor: 'pointer' }}
            />
            <input
              type="text"
              value={settings.textColor || '#2d3748'}
              onChange={(e) => setSettings({ ...settings, textColor: e.target.value })}
              placeholder="#2d3748"
              style={{ flex: 1 }}
            />
          </div>
          <small style={{ color: '#718096', marginTop: '0.25rem', display: 'block' }}>
            Main text color for body content
          </small>
        </div>

        <div className="form-group">
          <label htmlFor="bgColor">Background Color</label>
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            <input
              type="color"
              id="bgColor"
              value={settings.bgColor || '#ffffff'}
              onChange={(e) => setSettings({ ...settings, bgColor: e.target.value })}
              style={{ width: '60px', height: '40px', cursor: 'pointer' }}
            />
            <input
              type="text"
              value={settings.bgColor || '#ffffff'}
              onChange={(e) => setSettings({ ...settings, bgColor: e.target.value })}
              placeholder="#ffffff"
              style={{ flex: 1 }}
            />
          </div>
          <small style={{ color: '#718096', marginTop: '0.25rem', display: 'block' }}>
            Main background color for pages
          </small>
        </div>

        <div className="form-group">
          <label htmlFor="lightBg">Light Background Color</label>
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            <input
              type="color"
              id="lightBg"
              value={settings.lightBg || '#f7fafc'}
              onChange={(e) => setSettings({ ...settings, lightBg: e.target.value })}
              style={{ width: '60px', height: '40px', cursor: 'pointer' }}
            />
            <input
              type="text"
              value={settings.lightBg || '#f7fafc'}
              onChange={(e) => setSettings({ ...settings, lightBg: e.target.value })}
              placeholder="#f7fafc"
              style={{ flex: 1 }}
            />
          </div>
          <small style={{ color: '#718096', marginTop: '0.25rem', display: 'block' }}>
            Used for subtle backgrounds and highlights
          </small>
        </div>

        <div className="form-group">
          <label htmlFor="borderColor">Border Color</label>
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            <input
              type="color"
              id="borderColor"
              value={settings.borderColor || '#e2e8f0'}
              onChange={(e) => setSettings({ ...settings, borderColor: e.target.value })}
              style={{ width: '60px', height: '40px', cursor: 'pointer' }}
            />
            <input
              type="text"
              value={settings.borderColor || '#e2e8f0'}
              onChange={(e) => setSettings({ ...settings, borderColor: e.target.value })}
              placeholder="#e2e8f0"
              style={{ flex: 1 }}
            />
          </div>
          <small style={{ color: '#718096', marginTop: '0.25rem', display: 'block' }}>
            Used for borders and dividers
          </small>
        </div>

        <div className="form-group">
          <label htmlFor="navTextColor">Navigation Text Color</label>
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            <input
              type="color"
              id="navTextColor"
              value={settings.navTextColor || '#ffffff'}
              onChange={(e) => setSettings({ ...settings, navTextColor: e.target.value })}
              style={{ width: '60px', height: '40px', cursor: 'pointer' }}
            />
            <input
              type="text"
              value={settings.navTextColor || '#ffffff'}
              onChange={(e) => setSettings({ ...settings, navTextColor: e.target.value })}
              placeholder="#ffffff"
              style={{ flex: 1 }}
            />
          </div>
          <small style={{ color: '#718096', marginTop: '0.25rem', display: 'block' }}>
            Color for navigation bar text and links
          </small>
        </div>

        {error && <p style={{ color: '#e53e3e', marginBottom: '1rem' }}>{error}</p>}
        {success && <p style={{ color: '#48bb78', marginBottom: '1rem' }}>Settings saved successfully!</p>}

        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Saving...' : 'Save Settings'}
          </button>
          <Link href="/admin" className="btn btn-secondary">
            Cancel
          </Link>
        </div>
      </form>
    </>
  )
}
