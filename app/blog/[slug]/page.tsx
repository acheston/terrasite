import { notFound } from 'next/navigation'
import Link from 'next/link'
import { readBlogPost } from '@/lib/blog'
import ReactMarkdown from 'react-markdown'

export default async function BlogPost({ params }: { params: { slug: string } }) {
  const post = await readBlogPost(params.slug)

  if (!post) {
    notFound()
  }

  return (
    <div className="container">
      <Link href="/blog" className="read-more" style={{ marginBottom: '1rem', display: 'inline-block' }}>
        ← Back to Blog
      </Link>
      <h1 className="page-title">{post.title}</h1>
      <div className="blog-post-meta" style={{ marginBottom: '2rem' }}>
        {new Date(post.date).toLocaleDateString()}
      </div>
      <div className="page-content">
        <ReactMarkdown>{post.content}</ReactMarkdown>
      </div>
    </div>
  )
}
