import type { Metadata } from "next"
import Link from "next/link"
import { siteConfig } from "@/config/site"
import styles from "@/features/site/components/Studio.module.css"
import profile from "@/features/site/components/Profile.module.css"

export const metadata: Metadata = {
  title: "关于林志强",
  description: "在深圳做视频创作工具和 AI 应用的全栈工程师。",
  alternates: { canonical: "/about" },
}

const notes = [
  ["视频", "从一条时间线开始", "在闪剪做编辑器的时候，我最关心的是预览能不能跟上每一次编辑。拖动字幕、裁掉一段素材，再按撤销，画面和时间线都得回到正确的位置。"],
  ["AI", "只改这一句", "做剧本创作助手时，我常用一个小问题测试它。编剧只想改一句台词，旁边那几句能原样保留吗？为此，我让工具在动笔前核对原文和版本，改完后编剧能逐句对比，也能找回旧稿。"],
  ["爱好", "让船模在浏览器里下水", "我也喜欢遥控船和 3D 打印。做晴湾时，我把注意力放在一艘木制游艇上，看它转弯时的姿态，调船尾的浪和水面的倒影。"],
]

export default function AboutPage() {
  return (
    <main className={styles.page}>
      <div className={styles.wrap}>
        <header className={styles.hero}>
          <span className={styles.eyebrow}>LIN ZHIQIANG / 深圳</span>
          <h1>你好，我是林志强。</h1>
          <p>我从前端开发做起，现在做 AI 应用全栈开发，主要关注视频创作和 Agent。</p>
        </header>
        <div className={profile.aboutGrid}>
          <section aria-labelledby="about-topics">
            <h2 id="about-topics">我关心的几件事</h2>
            {notes.map(([topic, title, text]) => (
              <article className={profile.aboutEntry} key={topic}>
                <span>{topic}</span><div><h3>{title}</h3><p>{text}</p></div>
              </article>
            ))}
          </section>
          <aside className={profile.aboutAside}>
            <h2>联系我</h2>
            <a href={"mailto:" + siteConfig.author.email}>{siteConfig.author.email}</a>
            <a href={siteConfig.author.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            <Link href="/projects">体验交互作品 →</Link>
          </aside>
        </div>
      </div>
    </main>
  )
}
