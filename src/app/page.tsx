import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, ArrowUpRight, Mail } from "lucide-react"
import { siteConfig } from "@/config/site"
import { piBook } from "@/features/knowledge/lib/catalog"
import { ProjectGallery } from "@/features/site/components/ProjectGallery"
import { WaveStudy } from "@/features/site/components/WaveStudy"
import styles from "@/features/site/components/Fieldnotes.module.css"

export const metadata: Metadata = { alternates: { canonical: "/" } }

const practice = [
  { href: "/resume#video", title: "AI 视频生成", text: "从一条参考视频里提取提示词，再批量生成不同版本。", label: "Falcocut" },
  { href: "/resume#editor", title: "多轨视频编辑器", text: "让字幕、裁剪和特效在预览与撤销后保持一致。", label: "闪剪" },
  { href: "/resume#script-agent", title: "对话式剧本创作 Agent", text: "按编剧要求修改一句台词，也能沿着大纲从上次停下的那一集继续写。", label: "漫剧中台" },
  { href: "/resume#studio", title: "AI 漫剧创作台", text: "逐镜核对角色和场景，按时间轴对照参考片、生成版和后期版。", label: "个人项目" },
  { href: "/resume#agent", title: "Agent 与多轮对话", text: "限定工具调用次数，追踪引用来源，比较多轮回答。", label: "个人项目" },
]

export default function HomePage() {
  return (
    <main className={styles.page}>
      <div className={styles.wrap}>
        <header className={styles.hero}>
          <div>
            <p className={styles.kicker}>LIN ZHIQIANG <span>/</span> 深圳</p>
            <h1>{siteConfig.author.name}</h1>
            <p className={styles.role}>{siteConfig.author.role}</p>
            <p className={styles.intro}>我在闪剪做过多轨编辑器，后来独立开发 AI 视频生成工具。现在关注 Agent 如何帮创作者从一条参考视频开始，试出不同的拍法。</p>
            <div className={styles.actions}>
              <Link href="/resume">查看简历 <ArrowRight size={17} aria-hidden="true" /></Link>
              <Link href="/resume#contact"><Mail size={17} aria-hidden="true" />联系我</Link>
            </div>
          </div>
          <WaveStudy />
        </header>
        <section aria-labelledby="work-heading" id="works">
          <div className={styles.heading}>
            <h2 id="work-heading">交互作品</h2>
            <Link href="/projects/archive">工程档案 <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
          <ProjectGallery />
        </section>
        <section aria-labelledby="practice-heading" className={styles.practice}>
          <div className={styles.heading}><h2 id="practice-heading">工程实践</h2></div>
          {practice.map(item => (
            <Link className={styles.entry} href={item.href} key={item.href}>
              <h3>{item.title}</h3><p>{item.text}</p><span>{item.label}</span><ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          ))}
        </section>
        <section aria-labelledby="reading-heading">
          <div className={styles.heading}>
            <h2 id="reading-heading">最近在读</h2>
            <Link href="/knowledge">书架 <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
          <a className={styles.entry} href={piBook.href} target="_blank" rel="noopener noreferrer">
            <h3>{piBook.title}</h3><p>{piBook.subtitle}</p><span>{piBook.author} 著</span><ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </section>
        <footer className={styles.footer}>
          <Link href="/resume#contact">联系林志强 →</Link>
          <a href={siteConfig.author.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
        </footer>
      </div>
    </main>
  )
}
