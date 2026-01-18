import Link from 'next/link'
import { readPageContent } from '@/lib/content'
import { readBlogPosts } from '@/lib/blog'

export default async function Home() {
  const pageContent = await readPageContent('home')
  const recentPosts = (await readBlogPosts()).slice(0, 3)

  return (
    <div className="container">
      <div className="page-content">
        <div dangerouslySetInnerHTML={{ __html: pageContent?.content || '<p>Welcome to Terra Lynch&apos;s website. Content coming soon!</p>' }} />
      </div>
      
      {recentPosts.length > 0 && (
        <section style={{ marginTop: '3rem' }}>
          <h2 style={{ marginBottom: '1rem' }}>Latest Blog Posts</h2>
          <div className="blog-list">
            {recentPosts.map((post) => (
              <div key={post.slug} className="blog-post-card">
                <h3><Link href={`/blog/${post.slug}`}>{post.title}</Link></h3>
                <div className="blog-post-meta">
                  {new Date(post.date).toLocaleDateString()}
                </div>
                <p className="blog-post-excerpt">{post.excerpt}</p>
                <Link href={`/blog/${post.slug}`} className="read-more">Read more →</Link>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
