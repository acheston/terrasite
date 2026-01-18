import { notFound } from 'next/navigation'
import { readPageContent } from '@/lib/content'

export default async function Page({ params }: { params: { slug: string } }) {
  const pageContent = await readPageContent(params.slug)

  if (!pageContent) {
    notFound()
  }

  const imageLayout = pageContent.imageLayout || 'standalone'
  const hasImage = !!pageContent.image

  return (
    <div className="container">
      <h1 className="page-title">{pageContent.title}</h1>
      {hasImage && imageLayout === 'standalone' && (
        <div className={`page-image-container page-image-${pageContent.imageSize || 'large'}`}>
          <img src={pageContent.image} alt={pageContent.title} className="page-image" />
        </div>
      )}
      <div className={`page-content-wrapper ${hasImage && imageLayout !== 'standalone' ? `page-content-with-image-${imageLayout}` : ''}`}>
        {hasImage && imageLayout !== 'standalone' && (
          <div className={`page-image-container page-image-${pageContent.imageSize || 'large'} page-image-${imageLayout}`}>
            <img src={pageContent.image} alt={pageContent.title} className="page-image" />
          </div>
        )}
        <div className="page-content">
          <div dangerouslySetInnerHTML={{ __html: pageContent.content || '' }} />
        </div>
      </div>
    </div>
  )
}
