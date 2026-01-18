import { readPageContent } from '@/lib/content'

export default async function Contact() {
  const pageContent = await readPageContent('contact')

  return (
    <div className="container">
      <h1 className="page-title">{pageContent?.title || 'Contact'}</h1>
      <div className="page-content">
        <div dangerouslySetInnerHTML={{ __html: pageContent?.content || '<p>Contact information coming soon!</p>' }} />
      </div>
    </div>
  )
}
