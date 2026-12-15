import type { Metadata } from "next"
import { KnowledgeLibrary } from "@/features/knowledge/components/KnowledgeLibrary"
import styles from "@/features/knowledge/components/KnowledgeLibrary.module.css"

export const metadata: Metadata = {
  title: "书架",
  description: "从书架直达张汉东的《pi 的设计艺术》，选读 Agent 循环、会话树和 Skill 机制的原文。",
  alternates: { canonical: "/knowledge" },
}

export default function KnowledgePage() {
  return (
    <main className={styles.page}>
      <div className={styles.wrap}>
        <header className={styles.header}>
          <h1>书架</h1>
          <span>在新标签页打开原文</span>
        </header>
        <KnowledgeLibrary />
      </div>
    </main>
  )
}
