import type { Metadata } from "next"
import Link from "next/link"
import { ArrowDown, ArrowRight, ArrowUp, ArrowUpRight, Mail } from "lucide-react"
import { siteConfig } from "@/config/site"
import { piBook } from "@/features/knowledge/lib/catalog"
import { CopyAction } from "@/features/site/components/CopyAction"
import { ProjectGallery } from "@/features/site/components/ProjectGallery"
import { WaveStudy } from "@/features/site/components/WaveStudy"
import styles from "@/features/site/components/Fieldnotes.module.css"

export const metadata: Metadata = { alternates: { canonical: "/" } }

const { author } = siteConfig

export default function HomePage() {
  return (
    <main id="top" className={styles.page}>
      <div className={styles.wrap}>
        <header className={styles.hero}>
          <div className={styles.bio}>
            <p className={styles.kicker}>LIN ZHIQIANG <span /> 深圳</p>
            <h1>{author.name}<b aria-hidden="true" /></h1>
            <p className={styles.intro}>我做视频创作工具和 AI 应用。闲下来喜欢玩遥控船、折腾 3D 打印，有时也把喜欢的风景搬进浏览器。</p>
            <div className={styles.actions}>
              <a href="#works">看看作品 <ArrowDown size={16} aria-hidden="true" /></a>
              <span className={styles.email}><Mail size={16} aria-hidden="true" /><span>{author.email}</span><CopyAction email={author.email} /></span>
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
        <section aria-labelledby="reading-heading">
          <div className={styles.heading}>
            <h2 id="reading-heading">最近在读</h2>
            <Link href="/knowledge">书架 <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
          <a className={styles.book} href={piBook.href} target="_blank" rel="noopener noreferrer">
            <h3>{piBook.title}</h3><p>{piBook.subtitle}</p><span>{piBook.author} 著</span><ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </section>
        <footer className={styles.footer} id="contact">
          <a href={"mailto:" + author.email} className={styles.email}><Mail size={16} aria-hidden="true" />{author.email}</a>
          <a href={author.github} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={15} aria-hidden="true" /></a>
          <Link href="/about">关于我</Link>
          <a href="#top" aria-label="回到顶部"><ArrowUp size={17} aria-hidden="true" /></a>
        </footer>
      </div>
    </main>
  )
}
