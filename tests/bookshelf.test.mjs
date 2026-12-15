import assert from "node:assert/strict"
import { register } from "node:module"
import { test } from "node:test"

register(new URL("./chat-agent.test-loader.mjs", import.meta.url))
const { piBook } = await import("../src/features/knowledge/lib/catalog.ts")
const { getKnowledgeLibrary } = await import("../src/features/knowledge/lib/library.ts")
const { getMdxBySlug } = await import("../src/lib/mdx.ts")

test("书架选读链接与对应章节的原文来源一致，站内笔记保留原地址", () => {
  const preface = getMdxBySlug("knowledge", "pi-book-preface")
  assert.equal(piBook.href, new URL(".", preface.frontmatter.sourceUrl).href)

  const notes = new Map(getKnowledgeLibrary().map(({ slug, href }) => [slug, href]))
  assert.equal(notes.get("pi-book-index"), "/knowledge/pi-book-index")
  assert.ok(piBook.chapters.length > 0)
  for (const chapter of piBook.chapters) {
    const slug = `pi-book-ch${chapter.number}`
    assert.equal(chapter.href, getMdxBySlug("knowledge", slug).frontmatter.sourceUrl)
    assert.ok(chapter.href.startsWith(piBook.href))
    assert.equal(notes.get(slug), `/knowledge/${slug}`)
  }
})
