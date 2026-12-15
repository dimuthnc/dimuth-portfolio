"use client"

import { useState } from "react"
import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CoverArt } from "./cover-art"
import type { Project } from "@/lib/content"

export function PortfolioGrid({ projects }: { projects: Project[] }) {
  const [tag, setTag] = useState("All")
  const tags = ["All", ...new Set(projects.flatMap(project => project.tags))]
  const filtered = projects.filter(project => tag === "All" || project.tags.includes(tag))

  return (
    <>
      <div className="fx-cluster mb-8" role="group" aria-label="Filter projects by tag">
        {tags.map(t => (
          <Button key={t} size="sm" variant={t === tag ? "default" : "quiet"}
            aria-pressed={t === tag} onClick={() => setTag(t)}>{t}</Button>
        ))}
      </div>
      <div className="studio-grid">
        {filtered.map(project => (
          <article key={project.url} className="studio-project">
            <div className="relative aspect-video">
              {project.thumbnail ? (
                <Image src={project.thumbnail} alt={`${project.title} screenshot`}
                  fill className="object-cover" sizes="(max-width: 740px) 89vw, (max-width: 1024px) 45vw, 380px" />
              ) : <CoverArt index={0} />}
            </div>
            <div className="flex flex-1 flex-col p-6">
              <p className="studio-meta">{project.tags.join(" · ")}</p>
              <h2 className="site-h3 mt-3">{project.title}</h2>
              <p className="fx-prose mt-2 mb-6">{project.description}</p>
              <div className="mt-auto flex flex-wrap gap-5">
                <a href={project.url} target="_blank" rel="noopener noreferrer" className="fx-link">
                  {project.kind === "repo" ? "Repository" : "View site"} <ArrowUpRight aria-hidden />
                </a>
                {project.kind === "site" && project.secondaryUrl && (
                  <a href={project.secondaryUrl} target="_blank" rel="noopener noreferrer" className="fx-link">
                    Source <ArrowUpRight aria-hidden />
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
      {!filtered.length && <p role="status">No projects found for this filter.</p>}
    </>
  )
}
