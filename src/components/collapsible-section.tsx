import { Plus } from "lucide-react"

export default function CollapsibleSection({
  title, children, id, defaultOpen = false,
}: {
  title: string
  id: string
  children: React.ReactNode
  defaultOpen?: boolean
}) {
  return (
    <details id={id} className="site-section" open={defaultOpen}>
      <summary>
        <h2 className="site-section__title">{title}</h2>
        <Plus aria-hidden />
      </summary>
      <div className="pt-6">{children}</div>
    </details>
  )
}
