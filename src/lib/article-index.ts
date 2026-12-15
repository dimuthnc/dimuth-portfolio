import { loadBlogs, type BlogPost } from "./content"
import { getMdxPost } from "./mdx"

// Only the list metadata crosses the client boundary. Both pages are pre-rendered.
export async function articleIndex(limit?: number): Promise<BlogPost[]> {
  const posts = (await loadBlogs()).slice(0, limit)
  return Promise.all(posts.map(async post => {
    if (post.type === "external") return post
    const mdx = await getMdxPost(post.slug)
    return { ...post, readingTime: mdx?.readingTimeText }
  }))
}
