import { redirect, notFound } from 'next/navigation'
import { verifySession } from '@/lib/auth'
import { readPageContent } from '@/lib/content'
import PageEditor from '@/components/PageEditor'

export default async function EditPage({ params }: { params: { slug: string } }) {
  const isAuthenticated = await verifySession()

  if (!isAuthenticated) {
    redirect('/admin/login')
  }

  const page = await readPageContent(params.slug === 'new' ? '' : params.slug)
  
  // If slug is "new", create empty page object
  const pageData = params.slug === 'new' 
    ? { title: '', slug: '', content: '', order: undefined, image: undefined, imageSize: undefined, imageLayout: undefined }
    : page || { title: '', slug: '', content: '', order: undefined, image: undefined, imageSize: undefined, imageLayout: undefined }

  if (params.slug !== 'new' && !page) {
    notFound()
  }

  return (
    <div className="admin-container">
      <PageEditor initialPage={pageData} isNew={params.slug === 'new'} />
    </div>
  )
}
