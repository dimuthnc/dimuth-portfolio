"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowRight, ArrowUpRight, Search } from "lucide-react"
import type { BlogPost } from "@/lib/content"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { CoverArt } from "./cover-art"

const topics = ["All", "Kafka", "Banking", "Java", "Data mining"]
const dateFormat = new Intl.DateTimeFormat("en-GB", {
  year: "numeric", month: "short", day: "numeric", timeZone: "UTC",
})

export function BlogList({ posts, compact = false }: { posts: BlogPost[]; compact?: boolean }) {
  const [pending, setPending] = useState<Extract<BlogPost, { type: "external" }> | null>(null)
  const [query, setQuery] = useState("")
  const [topic, setTopic] = useState("All")
  const search = query.trim().toLowerCase()
  const results = posts.filter(post => {
    const text = [post.title, post.shortTitle, post.excerpt, post.source, ...post.tags].join(" ").toLowerCase()
    return text.includes(search) && (topic === "All" || text.includes(topic.toLowerCase()))
  })

  return (
    <>
      {!compact && (
        <div className="studio-filters">
          <label className="relative">
            <Search aria-hidden className="absolute left-4 top-1/2 -translate-y-1/2" size={19} />
            <input className="site-input" type="search" aria-label="Search articles" placeholder="Search articles"
              value={query} onChange={e => setQuery(e.target.value)} />
          </label>
          <div className="fx-cluster" role="group" aria-label="Filter articles by topic">
            {topics.map(t => (
              <Button key={t} size="sm" variant={t === topic ? "default" : "quiet"}
                aria-pressed={t === topic} onClick={() => setTopic(t)}>{t}</Button>
            ))}
          </div>
        </div>
      )}
      <p role="status" className={results.length ? "sr-only" : "fx-prose"}>
        {results.length ? `${results.length} ${results.length === 1 ? "article" : "articles"}` : "No matching articles. Try another topic or search term."}
      </p>
      <div className={compact ? "studio-latest" : "studio-grid"}>
        {results.map((post, index) => {
          const title = post.shortTitle || post.title
          const Heading = compact ? "h3" : "h2"
          return (
            <article key={post.type === "internal" ? post.slug : post.url} className="studio-post">
              <CoverArt index={index} />
              <div className="min-w-0">
                <p className="studio-meta">
                  <time dateTime={post.date}>{dateFormat.format(new Date(post.date))}</time>
                  {compact && ` · ${post.readingTime || post.source}`}
                </p>
                <Heading className="site-h3">
                  {post.type === "internal" ? (
                    <Link href={`/blog/${post.slug}`}>{title}<ArrowUpRight aria-hidden /></Link>
                  ) : (
                    <button type="button" onClick={() => setPending(post)}>
                      {title} <span className="sr-only">Read post (external) on {post.source}</span>
                      <ArrowUpRight aria-hidden />
                    </button>
                  )}
                </Heading>
                {!compact && (
                  <>
                    <p className="fx-prose line-clamp-2 my-3">{post.excerpt}</p>
                    <p className="studio-meta">{[post.readingTime || post.source, ...post.tags.slice(0, 3)].join(" · ")}</p>
                  </>
                )}
              </div>
            </article>
          )
        })}
      </div>
      <Dialog open={!!pending} onOpenChange={open => { if (!open) setPending(null) }}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>You are leaving this website</DialogTitle>
            <DialogDescription>Read “{pending?.title}” on {pending?.source}?</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="quiet" onClick={() => setPending(null)} autoFocus>Cancel</Button>
            <Button asChild><a href={pending?.url}>Continue <ArrowRight aria-hidden /></a></Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
