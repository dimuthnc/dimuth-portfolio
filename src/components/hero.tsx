import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import type { Profile } from "@/lib/content"
import { SocialLinks } from "./social-links"

export function Hero({ profile }: { profile: Profile }) {
  const { name, city, careerStart, links, title } = profile
  const [role, employer] = title.split(" @ ")
  const years = careerStart && new Date().getFullYear() - careerStart
  const shortcuts = [
    { href: "/about", label: "About & CV", caption: years ? `${years}+ years in software` : "My experience", icon: "✷" },
    { href: "/portfolio", label: "Projects", caption: "Apps, tools and APIs", icon: "✿" },
    { href: "/blog", label: "Blog", caption: "Notes and tutorials", icon: "✦" },
  ]

  return (
    <>
      <section className="studio-hero site-pagehead">
        <div>
          {city && <p className="studio-location"><MapPin aria-hidden size={19} /> {city}</p>}
          <h1>Hi, I’m {name.split(" ")[0]}<span>!</span></h1>
          <p className="fx-lead">
            I’m a {role.toLowerCase()}{employer && <> at <strong>{employer}</strong></>}.{" "}
            I spend my days connecting banking systems and write about what I learn along the way.
          </p>
          <div className="studio-actions">
            <Link href="/contact" className="fx-button">Get in touch <ArrowRight aria-hidden /></Link>
            <SocialLinks links={links} />
          </div>
        </div>
        <div className="studio-portrait">
          <Image src="/images/avatar.jpg" alt={name} width={335} height={335}
            sizes="(max-width: 740px) 190px, (max-width: 1300px) 25vw, 335px" preload />
          <svg aria-hidden="true" viewBox="0 0 100 100">
            <path fill="#ffda50" d="M50 0 58 12 69 4 72 18 85 15 82 28 96 31 88 42 100 50 88 58 96 69 82 72 85 85 72 82 69 96 58 88 50 100 42 88 31 96 28 82 15 85 18 72 4 69 12 58 0 50 12 42 4 31 18 28 15 15 28 18 31 4 42 12Z" />
            <path d="M29 54Q50 81 71 54M42 38v8M58 38v8" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="4" />
          </svg>
          <span aria-hidden>✦</span>
        </div>
      </section>
      <nav className="studio-shortcuts" aria-label="Explore">
        {shortcuts.map(({ href, label, caption, icon }) => (
          <Link key={href} href={href}>
            <span aria-hidden>{icon}</span>
            <ArrowUpRight aria-hidden />
            <h2>{label}</h2>
            {caption}
          </Link>
        ))}
      </nav>
    </>
  )
}
