import { Rss } from "lucide-react"
import { loadProfile } from "@/lib/content"
import { SocialLinks } from "./social-links"

export async function SiteFooter() {
  const profile = await loadProfile()
  return (
    <footer className="fx-shell studio-footer">
      <span>© {new Date().getFullYear()} {profile.name}</span>
      <SocialLinks links={profile.links} />
      <a href="/rss.xml" target="_blank" rel="noopener" className="fx-link">
        <Rss aria-hidden /> RSS
      </a>
    </footer>
  )
}
