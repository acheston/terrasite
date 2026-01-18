import Link from 'next/link'
import { readBlogPosts } from '@/lib/blog'

export default async function BlogList() {
  const posts = await readBlogPosts()

  return (
    <div className="container">
      <h1 className="page-title">Blog</h1>
      <div className="blog-list">
        {posts.map((post) => (
          <div key={post.slug} className="blog-post-card">
            <h2><Link href={`/blog/${post.slug}`}>{post.title}</Link></h2>
            <div className="blog-post-meta">
              {new Date(post.date).toLocaleDateString()}
            </div>
            <p className="blog-post-excerpt">{post.excerpt}</p>
            <Link href={`/blog/${post.slug}`} className="read-more">Read more →</Link>
          </div>
        ))}
        {posts.length === 0 && (
          <p>No blog posts yet. Check back soon!</p>
        )}
      </div>
    </div>
  )
}
