import type { Metadata } from 'next'
import Link from 'next/link'
import './globals.css'
import { listPages } from '@/lib/content'
import { getSettings } from '@/lib/settings'
import ThemeProvider from '@/components/ThemeProvider'

export const metadata: Metadata = {
  title: 'Terra Lynch - Educator',
  description: 'Personal website of Terra Lynch, educator',
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  // Fetch all pages from CMS (already sorted by order in listPages)
  const allPages = await listPages()
  
  // Filter out "home" page (already linked via "/")
  const navPages = allPages.filter(page => page.slug !== 'home')

  // Fetch site settings
  const settings = await getSettings()

  return (
    <html lang="en">
      <body>
        <ThemeProvider settings={settings} />
        <nav className="navbar">
          <div className="nav-container">
            <Link href="/" className="nav-logo">Terra Lynch</Link>
            <div className="nav-links">
              <Link href="/">Home</Link>
              {navPages.map((page) => (
                <Link key={page.slug} href={`/${page.slug}`}>
                  {page.title}
                </Link>
              ))}
              <Link href="/blog">Blog</Link>
            </div>
          </div>
        </nav>
        <main>{children}</main>
        <footer className="footer">
          <p>&copy; {new Date().getFullYear()} Terra Lynch. All rights reserved.</p>
        </footer>
      </body>
    </html>
  )
}
