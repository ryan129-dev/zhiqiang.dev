import Link from "next/link"
import { ArrowLeft, ArrowUpRight } from "lucide-react"
import styles from "@/features/site/components/Profile.module.css"
import { selectedProjects } from "@/features/site/data/projects"
import type { Metadata } from "next"

export const metadata: Metadata = { title: "项目档案", alternates: { canonical: "/projects/archive" } }

const SJ_PROJECT_GROUPS = [
  {
    title: "视频创作工作台与微前端应用群",
    desc: "围绕工作台基座、业务后台、口播/图文视频、链接成片、模板市场、定制数字人、商城和公共登录导航，覆盖内容生产主流程。",
    tags: ["React", "TypeScript", "MobX", "Vite", "Micro App"],
    modules: ["工作台基座", "业务后台", "图文/口播", "链接成片", "模板市场", "定制数字人"],
  },
  {
    title: "视频编辑器与内容生产核心",
    desc: "沉淀编辑器架构、几何算法、素材状态、实时预览、多轨道协同、Undo/Redo、任务状态推送和上传链路优化。",
    tags: ["Editor", "WebSocket", "Upload", "State Design"],
    modules: ["编辑器架构", "字幕轨道", "特效叠加", "实时预览", "分片上传", "任务反馈"],
  },
  {
    title: "数字人、直播与桌面端",
    desc: "覆盖 AI 直播/智播、定制数字人、官网和 Electron 桌面端，处理音视频、快捷键、Socket、国际化和桌面打包等场景。",
    tags: ["Electron", "Audio", "Socket", "i18n"],
    modules: ["AI 直播", "数字人", "BocaLive", "桌面端", "官网落地页", "错误监控"],
  },
  {
    title: "前端基建与内部工具链",
    desc: "从业务中抽象组件库、动画库、工具库、公共类型、登录导航和团队规范，支撑多个业务应用复用。",
    tags: ["UI Library", "GSAP", "Utils", "Types"],
    modules: ["Lithe UI", "动画库", "工具库", "公共类型", "导航登录", "私有 npm"],
  },
]

export default function ProjectsPage() {
  return (
    <main className={styles.page}>
      <div className={styles.archiveWrap}>
        <Link href="/projects" className={styles.backLink}><ArrowLeft size={14} aria-hidden="true" />作品展示</Link>
        <header className={styles.archiveHeader}>
          <p className={styles.eyebrow}>PROJECT ARCHIVE</p>
          <h1>项目档案</h1>
          <p>晴湾和在闪剪做过的视频产品。</p>
          <nav className={styles.sectionNav} aria-label="项目档案分区"><a href="#personal">交互作品<span>{String(selectedProjects.length).padStart(2, "0")}</span></a><a href="#sj">视频产品与工程<span>04</span></a></nav>
        </header>

        <section id="personal" className={styles.archiveSection}>
          <div className={styles.archiveSectionHead}><h2>交互作品</h2><span>可访问的产品与项目</span></div>
          <div className={styles.projectList}>
            {selectedProjects.map((project, index) => (
              <a key={project.name} href={project.href} target="_blank" rel="noopener noreferrer" className={styles.projectRow}>
                <span className={styles.rowNumber}>{String(index + 1).padStart(2, "0")}</span>
                <div className={styles.projectInfo}><h3>{project.name}</h3><p>{project.description}</p><div className={styles.projectTags}>{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div></div>
                <span className={styles.projectAction}>{project.action}<ArrowUpRight size={14} aria-hidden="true" /></span>
              </a>
            ))}
          </div>
        </section>

        <section id="sj" className={styles.archiveSection}>
          <div className={styles.archiveSectionHead}><h2>视频产品与工程</h2><span>SJ Project Archive</span></div>
          <div className={styles.engineeringIntro}>
            <p>我在闪剪主要负责 Web 视频编辑器。随着业务扩展到数字人和直播，我也参与了桌面端开发，并把通用的界面和动画能力整理成团队共享的库。</p>
            <dl className={styles.metrics}>{[["20+", "前端项目"], ["4", "能力域"], ["6+", "技术栈"]].map(([value, label]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
          </div>
          <div className={styles.engineeringList}>
            {SJ_PROJECT_GROUPS.map((group, index) => (
              <article key={group.title} className={styles.engineeringRow}>
                <div className={styles.domainLabel}><span>{String(index + 1).padStart(2, "0")}</span><span>工程领域</span></div>
                <div><h3>{group.title}</h3><p>{group.desc}</p><ul className={styles.moduleList}>{group.modules.map((module) => <li key={module}>{module}</li>)}</ul><div className={styles.projectTags}>{group.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></div>
              </article>
            ))}
          </div>
        </section>
        <footer className={styles.pageFooter}><span>zhiqiang.chat</span><Link href="/projects">返回作品<ArrowUpRight size={13} aria-hidden="true" /></Link></footer>
      </div>
    </main>
  )
}
