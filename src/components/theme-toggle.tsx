"use client"

import { useEffect, useRef, useState } from "react"
import { useTheme } from "next-themes"
import { Moon, Sun, Laptop } from "lucide-react"

const options = [
  { value: "light", label: "Set light theme", Icon: Sun },
  { value: "dark", label: "Set dark theme", Icon: Moon },
  { value: "system", label: "Use system theme", Icon: Laptop },
] as const

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const menu = useRef<HTMLDetailsElement>(null)
  useEffect(() => setMounted(true), [])
  const Current = mounted ? options.find(o => o.value === theme)?.Icon ?? Sun : Sun

  function close() {
    if (!menu.current) return
    menu.current.open = false
    menu.current.querySelector("summary")?.focus()
  }

  return (
    <details className="studio-theme" ref={menu}
      onBlur={e => {
        if (!e.currentTarget.contains(e.relatedTarget)) e.currentTarget.open = false
      }}
      onKeyDown={e => {
        if (e.key === "Escape") close()
      }}>
      <summary className="site-iconbtn" aria-label="Colour theme"><Current aria-hidden /></summary>
      <div role="group" aria-label="Choose colour theme">
        {options.map(({ value, label, Icon }) => (
          <button key={value} type="button" aria-label={label} aria-pressed={mounted && theme === value}
            onClick={() => { setTheme(value); close() }}>
            <Icon aria-hidden size={18} /> {value}
          </button>
        ))}
      </div>
    </details>
  )
}
