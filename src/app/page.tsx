import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, ArrowUp, ArrowUpRight } from "lucide-react"
import { siteConfig } from "@/config/site"
import { piBook } from "@/features/knowledge/lib/catalog"
import { ProjectGallery } from "@/features/site/components/ProjectGallery"
import { WaveStudy } from "@/features/site/components/WaveStudy"
import styles from "@/features/site/components/Fieldnotes.module.css"

export const metadata: Metadata = { alternates: { canonical: "/" } }

export default function HomePage() {
  return (
    <main id="top" className={styles.page}>
      <div className={styles.wrap}>
        <header className={styles.hero}>
          <h1 className="sr-only">{siteConfig.title}</h1>
          <WaveStudy />
        </header>
        <section aria-labelledby="work-heading" id="works">
          <div className={styles.heading}>
            <h2 id="work-heading">交互作品</h2>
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
        <footer className={styles.footer}>
          <a href={siteConfig.author.github} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={15} aria-hidden="true" /></a>
          <a href="#top" aria-label="回到顶部"><ArrowUp size={17} aria-hidden="true" /></a>
        </footer>
      </div>
    </main>
  )
}
