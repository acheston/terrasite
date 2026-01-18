import { redirect } from 'next/navigation'
import Link from 'next/link'
import { verifySession } from '@/lib/auth'
import { listPages } from '@/lib/content'
import { readBlogPosts } from '@/lib/blog'
import AdminDashboard from '@/components/AdminDashboard'

export default async function AdminPage() {
  const isAuthenticated = await verifySession()

  if (!isAuthenticated) {
    redirect('/admin/login')
  }

  const pages = await listPages()
  const posts = await readBlogPosts()

  return (
    <div className="admin-container">
      <AdminDashboard initialPages={pages} initialPosts={posts} />
    </div>
  )
}
