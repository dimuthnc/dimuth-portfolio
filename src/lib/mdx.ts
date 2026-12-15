import { promises as fs } from "fs"
import path from "path"
import matter from "gray-matter"
import readingTime from "reading-time"
import { unified } from "unified"
import remarkParse from "remark-parse"
import remarkMdx from "remark-mdx"
import { visit } from "unist-util-visit"
import GithubSlugger from "github-slugger"
import type { Root, Heading } from "mdast"

export type TocItem = { id: string; text: string; level: number }

export type MdxFrontmatter = {
  title: string
  date: string
  tags?: string[]
  description?: string
}

export type MdxPost = {
  slug: string
  frontmatter: MdxFrontmatter
  content: string
  toc: TocItem[]
  readingTimeText: string
}

const BLOG_DIR = path.join(process.cwd(), "content", "blog")

export async function getAllMdxSlugs(): Promise<string[]> {
  try {
    const files = await fs.readdir(BLOG_DIR)
    return files.filter(f => f.endsWith(".mdx")).map(f => f.replace(/\.mdx$/, ""))
  } catch {
    return []
  }
}

export async function getMdxPost(slug: string): Promise<MdxPost | null> {
  const filePath = path.join(BLOG_DIR, `${slug}.mdx`)

  // Security check: Prevent Path Traversal
  const relative = path.relative(BLOG_DIR, filePath)
  if (relative.startsWith('..') || path.isAbsolute(relative)) {
    return null
  }

  try {
    const raw = await fs.readFile(filePath, "utf-8")
    const { data, content } = matter(raw)
    const fm = data as MdxFrontmatter
    const body = stripDuplicateTitle(content, fm.title)
    const rt = readingTime(body).text
    const toc = await buildToc(body)
    return { slug, frontmatter: fm, content: body, toc, readingTimeText: rt }
  } catch {
    return null
  }
}

// Some older posts use # for sections. Keep the page title as the only h1
// and apply the same hierarchy to the MDX renderer and its navigation.
export function articleHeadings() {
  return (tree: Root) => {
    if (!tree.children.some(node => node.type === "heading" && node.depth === 1)) return
    visit(tree, "heading", node => {
      if (node.depth < 6) node.depth++
    })
  }
}

async function buildToc(markdown: string): Promise<TocItem[]> {
  const tree = unified().use(remarkParse).use(remarkMdx).parse(markdown) as unknown as Root
  articleHeadings()(tree)
  const headings: TocItem[] = []
  const slugger = new GithubSlugger()
  visit(tree, "heading", (node) => {
    const h = node as Heading
    const depth: number = h.depth || 0
    const text = collectText(h)
    const id = slugger.slug(text)
    if (depth < 2 || depth > 3) return
    headings.push({ id, text, level: depth })
  })
  return headings
}

function collectText(node: Heading): string {
  let text = ""
  visit(node, child => {
    if (child.type === "text" || child.type === "inlineCode") text += child.value
  })
  return text.trim()
}

/**
 * Some posts open with a `# Title` that repeats the frontmatter title. The
 * page renders the frontmatter title as the h1, so drop that first heading
 * when it matches and avoid two h1s on the page.
 */
function stripDuplicateTitle(content: string, title: string | undefined): string {
  if (!title) return content
  const m = content.match(/^\s*#\s+(.+?)\s*\n+/)
  if (!m) return content
  const normalise = (s: string) => s.replace(/\s+/g, " ").trim().toLowerCase()
  return normalise(m[1]) === normalise(title) ? content.slice(m[0].length) : content
}
