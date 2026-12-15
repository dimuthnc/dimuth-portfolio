import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { BlogList } from "@/components/blog-list"
import { PortfolioGrid } from "@/components/portfolio-grid"
import { CodeBlock } from "@/components/code-block"
import { CvNav } from "@/components/cv-nav"
import CollapsibleSection from "@/components/collapsible-section"
import type { BlogPost } from "@/lib/content"

const posts: BlogPost[] = [
  {
    type: "internal",
    slug: "example",
    title: "How to use the Kafka connector with PostgreSQL",
    shortTitle: "Kafka connector",
    date: "2026-02-18",
    source: "dimuthmenikgama.com",
    tags: ["Java"],
    excerpt: "Archive your events.",
  },
  {
    type: "external",
    url: "https://example.org",
    title: "Banking and APIs",
    date: "2020-02-18",
    source: "Medium",
    tags: ["Banking"],
    excerpt: "Open banking",
  },
]

describe("Studio", () => {
  it("combines topic filtering and full-title search while keeping the article URL", async () => {
    const user = userEvent.setup()
    render(<BlogList posts={posts} />)
    await user.type(screen.getByRole("searchbox"), "POSTGRES")
    expect(screen.getByRole("link", { name: "Kafka connector" })).toHaveAttribute("href", "/blog/example")
    await user.click(screen.getByRole("button", { name: "Banking" }))
    expect(screen.getByRole("status")).toHaveTextContent("No matching articles")
    await user.clear(screen.getByRole("searchbox"))
    expect(screen.getByRole("button", { name: /Banking and APIs/ })).toBeInTheDocument()
  })

  it("keeps source and demo links distinct after filtering projects", async () => {
    render(<PortfolioGrid projects={[
      { title: "Demo", kind: "site", tags: ["HTML"], description: "Web app", url: "https://example.org", secondaryUrl: "https://example.org/repo" },
      { title: "Tool", kind: "repo", tags: ["Java"], description: "API", url: "https://example.org/api" },
    ]} />)
    await userEvent.click(screen.getByRole("button", { name: "HTML" }))
    expect(screen.queryByText("Tool")).not.toBeInTheDocument()
    expect(screen.getByRole("link", { name: "Source" })).toHaveAttribute("href", "https://example.org/repo")
    expect(screen.getByRole("link", { name: "View site" })).toHaveAttribute("href", "https://example.org")
  })

  it("opens the selected CV section", async () => {
    render(<><CvNav /><CollapsibleSection id="education" title="Education">Degree</CollapsibleSection></>)
    const link = screen.getByRole("link", { name: "Education" })
    expect(document.getElementById("education")).not.toHaveAttribute("open")
    await userEvent.click(link)
    expect(document.getElementById("education")).toHaveAttribute("open")
  })

  it("copies code without the button label", async () => {
    const user = userEvent.setup()
    render(<CodeBlock><code>example()</code></CodeBlock>)
    await user.click(screen.getByRole("button", { name: "Copy" }))
    expect(await navigator.clipboard.readText()).toBe("example()")
  })
})
