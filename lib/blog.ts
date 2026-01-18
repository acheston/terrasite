import fs from 'fs/promises'
import path from 'path'
import matter from 'gray-matter'

const blogDir = path.join(process.cwd(), 'content', 'blog')

export interface BlogPost {
  title: string
  slug: string
  date: string
  excerpt: string
  content: string
}

export async function readBlogPost(slug: string): Promise<BlogPost | null> {
  try {
    const filePath = path.join(blogDir, `${slug}.md`)
    const fileContents = await fs.readFile(filePath, 'utf8')
    const { data, content } = matter(fileContents)
    
    return {
      title: data.title || '',
      slug: slug,
      date: data.date || new Date().toISOString(),
      excerpt: data.excerpt || '',
      content: content,
    }
  } catch (error) {
    return null
  }
}

export async function readBlogPosts(): Promise<BlogPost[]> {
  try {
    await fs.mkdir(blogDir, { recursive: true })
    const files = await fs.readdir(blogDir)
    const posts: BlogPost[] = []
    
    for (const file of files) {
      if (file.endsWith('.md')) {
        const slug = file.replace('.md', '')
        const post = await readBlogPost(slug)
        if (post) {
          posts.push(post)
        }
      }
    }
    
    // Sort by date, newest first
    posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    
    return posts
  } catch (error) {
    return []
  }
}

export async function saveBlogPost(post: BlogPost): Promise<void> {
  await fs.mkdir(blogDir, { recursive: true })
  
  const frontmatter = `---
title: ${post.title}
date: ${post.date}
excerpt: ${post.excerpt}
---

${post.content}`
  
  const filePath = path.join(blogDir, `${post.slug}.md`)
  await fs.writeFile(filePath, frontmatter, 'utf8')
}

export async function deleteBlogPost(slug: string): Promise<void> {
  const filePath = path.join(blogDir, `${slug}.md`)
  try {
    await fs.unlink(filePath)
  } catch (error) {
    // File doesn't exist, ignore
  }
}
