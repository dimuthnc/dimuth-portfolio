// @vitest-environment node
import { articleHeadings } from "@/lib/mdx"
import { unified } from "unified"
import remarkParse from "remark-parse"

it("shifts legacy section headings without changing code or already structured articles", () => {
  const parser = unified().use(remarkParse)
  const legacy = parser.parse("# Overview\n\n## Details\n\n~~~sh\n# comment\n~~~")
  articleHeadings()(legacy)
  expect(legacy.children[0]).toMatchObject({ depth: 2 })
  expect(legacy.children[1]).toMatchObject({ depth: 3 })
  expect(legacy.children[2]).toMatchObject({ value: "# comment" })

  const current = parser.parse("## Overview")
  articleHeadings()(current)
  expect(current.children[0]).toMatchObject({ depth: 2 })
})
