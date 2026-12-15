import { ArrowUpRight } from "lucide-react"
import type { Profile } from "@/lib/content"

export function SocialLinks({ links }: Pick<Profile, "links">) {
  return (
    <>
      {links.github && (
        <a href={links.github} className="fx-link" target="_blank" rel="noopener">
          GitHub <ArrowUpRight aria-hidden />
        </a>
      )}
      {links.linkedin && (
        <a href={links.linkedin} className="fx-link" target="_blank" rel="noopener">
          LinkedIn <ArrowUpRight aria-hidden />
        </a>
      )}
    </>
  )
}
