import { redirect, notFound } from 'next/navigation'
import { verifySession } from '@/lib/auth'
import { readBlogPost } from '@/lib/blog'
import BlogEditor from '@/components/BlogEditor'

export default async function EditBlogPost({ params }: { params: { slug: string } }) {
  const isAuthenticated = await verifySession()

  if (!isAuthenticated) {
    redirect('/admin/login')
  }

  const post = await readBlogPost(params.slug === 'new' ? '' : params.slug)
  
  // If slug is "new", create empty post object
  const postData = params.slug === 'new' 
    ? { title: '', slug: '', date: new Date().toISOString().split('T')[0], excerpt: '', content: '' }
    : post ? { ...post, date: post.date.split('T')[0] } : { title: '', slug: '', date: new Date().toISOString().split('T')[0], excerpt: '', content: '' }

  if (params.slug !== 'new' && !post) {
    notFound()
  }

  return (
    <div className="admin-container">
      <BlogEditor initialPost={postData} isNew={params.slug === 'new'} />
    </div>
  )
}
