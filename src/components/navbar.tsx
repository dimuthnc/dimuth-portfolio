"use client"

import { useRef, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ThemeToggle } from "@/components/theme-toggle"
import { Menu, X } from "lucide-react"

const navItems = [
  { name: "Home", href: "/" },
  { name: "Blog", href: "/blog" },
  { name: "Projects", href: "/portfolio" },
  { name: "About & CV", href: "/about" },
  { name: "Contact", href: "/contact" },
]

export function Navbar() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const menuButton = useRef<HTMLButtonElement>(null)

  return (
    <header className="site-header">
      <a href="#content" className="site-skiplink">Skip to content</a>
      <nav aria-label="Main navigation" className="fx-shell studio-nav"
        onBlur={event => {
          if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
        }}
        onKeyDown={event => {
          if (open && event.key === "Escape") {
            setOpen(false)
            menuButton.current?.focus()
          }
        }}>
        <Link href="/" className="site-wordmark" onClick={() => setOpen(false)}>
          <span aria-hidden>✷</span> Dimuth
        </Link>
        <ThemeToggle />
        <button type="button" className="site-iconbtn studio-menu" ref={menuButton}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-controls="site-links" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X aria-hidden /> : <Menu aria-hidden />}
        </button>
        <ul id="site-links" data-open={open}>
          {navItems.map(({ href, name }) => (
            <li key={href}>
              <Link href={href} className="site-nav__link" onClick={() => setOpen(false)}
                aria-current={pathname === href || pathname?.startsWith(href + "/") ? "page" : undefined}>
                {name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
