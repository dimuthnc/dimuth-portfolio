import Link from "next/link"
import type { TocItem } from "@/lib/mdx"

export function TableOfContents({ toc }: { toc: TocItem[] }) {
  if (!toc?.length) return null
  return (
    <nav aria-label="Table of contents" className="studio-toc">
      <details open>
        <summary className="font-semibold mb-3 cursor-pointer">On this page</summary>
        <ul className="site-toc__list">
          {toc.map((item) => (
            <li key={item.id} data-level={item.level}>
              <Link href={`#${item.id}`} className="site-toc__link">
                {item.text}
              </Link>
            </li>
          ))}
        </ul>
      </details>
    </nav>
  )
}

export default TableOfContents
