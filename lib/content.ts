import fs from 'fs/promises'
import path from 'path'

const contentDir = path.join(process.cwd(), 'content', 'pages')

export interface PageContent {
  title: string
  slug: string
  content: string
  order?: number
  image?: string
  imageSize?: 'small' | 'medium' | 'large'
  imageLayout?: 'standalone' | 'left' | 'right'
}

export async function readPageContent(slug: string): Promise<PageContent | null> {
  try {
    const filePath = path.join(contentDir, `${slug}.json`)
    const fileContents = await fs.readFile(filePath, 'utf8')
    return JSON.parse(fileContents)
  } catch (error) {
    return null
  }
}

export async function listPages(): Promise<PageContent[]> {
  try {
    await fs.mkdir(contentDir, { recursive: true })
    const files = await fs.readdir(contentDir)
    const pages: PageContent[] = []
    
    for (const file of files) {
      if (file.endsWith('.json')) {
        const content = await readPageContent(file.replace('.json', ''))
        if (content) {
          // Ensure order field exists (default to 999 if not set)
          if (content.order === undefined) {
            content.order = 999
          }
          pages.push(content)
        }
      }
    }
    
    // Sort by order, then by title
    pages.sort((a, b) => {
      const orderA = a.order ?? 999
      const orderB = b.order ?? 999
      if (orderA !== orderB) {
        return orderA - orderB
      }
      return a.title.localeCompare(b.title)
    })
    
    return pages
  } catch (error) {
    return []
  }
}

export async function savePageContent(page: PageContent): Promise<void> {
  await fs.mkdir(contentDir, { recursive: true })
  const filePath = path.join(contentDir, `${page.slug}.json`)
  await fs.writeFile(filePath, JSON.stringify(page, null, 2), 'utf8')
}

export async function deletePage(slug: string): Promise<void> {
  const filePath = path.join(contentDir, `${slug}.json`)
  try {
    await fs.unlink(filePath)
  } catch (error) {
    // File doesn't exist, ignore
  }
}
