/** 首页与书架共用作者发布的原书地址，站内笔记保留独立的阅读路径。 */
export const piBook = {
  title: "pi 的设计艺术",
  subtitle: "构建生产级 Coding Agent 的架构决策",
  author: "张汉东",
  href: "https://zhanghandong.github.io/pi-book/",
  chapters: [
    {
      number: "08",
      title: "agentLoop 如何驱动一次对话？",
      href: "https://zhanghandong.github.io/pi-book/ch08-agent-loop.html",
    },
    {
      number: "11",
      title: "为什么用树来保存会话？",
      href: "https://zhanghandong.github.io/pi-book/ch11-session-tree.html",
    },
    {
      number: "16",
      title: "一份 Markdown 文档怎样变成 Skill？",
      href: "https://zhanghandong.github.io/pi-book/ch16-skills.html",
    },
  ],
} as const

export function piChapterNumber(slug: string) {
  const match = slug.match(/pi-book-ch(\d+)$/)
  return match ? Number(match[1]) : undefined
}

export function piReadingOrder(slug: string) {
  if (slug === "pi-book-index") return -2
  if (slug === "pi-book-preface") return -1
  return piChapterNumber(slug) ?? 100
}

export function shortBookTitle(title: string) {
  return title.replace(/^pi 设计艺术｜/, "").replace(/^第 \d+ 章：/, "")
}
