"use client"

import { useEffect, useRef, useState, type ComponentProps } from "react"
import { Copy } from "lucide-react"

export function CodeBlock(props: ComponentProps<"pre">) {
  const block = useRef<HTMLPreElement>(null)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const [label, setLabel] = useState("Copy")
  useEffect(() => () => clearTimeout(timer.current), [])

  async function copy() {
    if (!block.current) return
    try {
      await navigator.clipboard.writeText(block.current.textContent)
      setLabel("Copied")
    } catch {
      window.getSelection()?.selectAllChildren(block.current)
      setLabel("Selected. Copy manually")
    }
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setLabel("Copy"), 2500)
  }

  return (
    <div className="studio-code">
      <button type="button" className="fx-link" onClick={copy} aria-live="polite">
        <Copy aria-hidden /> {label}
      </button>
      <pre {...props} ref={block} tabIndex={0} />
    </div>
  )
}
