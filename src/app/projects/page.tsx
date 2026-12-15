import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { ProjectGallery } from "@/features/site/components/ProjectGallery"
import styles from "@/features/site/components/Studio.module.css"
import work from "@/features/site/components/Projects.module.css"

export const metadata: Metadata = {
  title: "交互作品",
  description: "晴湾的游艇巡游、水面和光照。附 Three.js 在线体验与 GitHub 源码。",
  alternates: { canonical: "/projects" },
}

export default function ProjectsPage() {
  return (
    <main className={styles.page}>
      <div className={styles.wrap}>
        <header className={styles.hero}>
          <span className={styles.eyebrow}>THREE.JS / WEBGL</span>
          <h1>交互作品</h1>
          <p>我想把玩船模时最喜欢的片刻搬到浏览器里。船驶远了，浪还在走。</p>
        </header>
        <ProjectGallery detailed />
        <section className={work.archive}>
          <div><h2>视频创作工具</h2><p>我在闪剪做过的多轨编辑器、数字人、直播和前端组件库。</p></div>
          <Link href="/projects/archive#sj">查看工程经历 <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </section>
      </div>
    </main>
  )
}
