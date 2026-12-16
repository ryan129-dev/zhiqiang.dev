import type { Metadata } from "next"
import { ProjectGallery } from "@/features/site/components/ProjectGallery"
import styles from "@/features/site/components/Studio.module.css"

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
          <p>我想把玩船模时最喜欢的片刻<span>搬到浏览器里。</span><span>船驶远了，浪还在走。</span></p>
        </header>
        <ProjectGallery detailed />
      </div>
    </main>
  )
}
