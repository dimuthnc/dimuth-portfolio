"use client"

const sections = [
  ["experience", "Work experience"],
  ["skills", "Key skills"],
  ["education", "Education"],
  ["certifications", "Certifications"],
  ["achievements", "Achievements"],
  ["leadership", "Mentoring & leadership"],
  ["publications", "Publications"],
]

export function CvNav() {
  return (
    <nav aria-label="CV sections" className="mb-6 grid gap-3">
      {sections.map(([id, title]) => (
        <a key={id} href={`#${id}`} onClick={() => {
          const section = document.getElementById(id)
          if (section instanceof HTMLDetailsElement) section.open = true
        }}>{title}</a>
      ))}
    </nav>
  )
}
