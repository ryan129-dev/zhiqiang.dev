import { Fragment } from "react"
import Link from "next/link"
import { ArrowDownToLine, ArrowRight, ArrowUp, ArrowUpRight, GitBranch, Mail, MapPin } from "lucide-react"
import { siteConfig } from "@/config/site"
import { AgentGraph } from "./AgentGraph"
import { ClassicResume } from "./ClassicResume"
import { experience, focus, stack, strengths } from "./profile"
import nav from "@/components/layout/SiteNav.module.css"
import { EditorGraph, ProtocolGraph, ScriptGraph, SubmissionGraph, VideoGraph } from "./Diagrams"
import { ProjectIndex, ShareLink, ViewSwitch } from "./Actions"
import { projects, type Project } from "./projects"
import styles from "./TechnicalResume.module.css"

const { author } = siteConfig

function Profile() {
  return (
    <aside className={styles.profile} id="contact">
      <div className={styles.name}>
        <h1>{author.name}<i /></h1>
        <div>{author.role}</div>
        <p className={styles.focus}>{focus}</p>
      </div>
      <div className={styles.contacts}>
        <span><MapPin size={16} />深圳 <i /> 7 年研发经验</span>
        <a href={"mailto:" + author.email}><Mail size={16} />{author.email}</a>
        <a href={siteConfig.url} className={styles.paperLink}>{siteConfig.name}</a>
        <a href={author.github}><GitBranch size={16} />GitHub <ArrowUpRight size={13} /></a>
      </div>
    </aside>
  )
}

function Stages({ title, steps }: { title: string; steps: string[][] }) {
  return (
    <figure className={styles.stages} aria-label={title}>
      {steps.map(([head, detail], i) => (
        <Fragment key={head}>
          {i !== 0 && <ArrowRight size={18} aria-hidden="true" />}
          <div><b>{head}</b><span>{detail}</span></div>
        </Fragment>
      ))}
    </figure>
  )
}

function Visual({ id }: { id: string }) {
  switch (id) {
    case "openclaw": return <AgentGraph />
    case "script-agent": return <ScriptGraph />
    case "gateway": return <ProtocolGraph />
    case "materials": return <SubmissionGraph />
    case "pipeline": return (
      <Stages title="视频生成" steps={[
        ["187 条参考片", "采集样本"],
        ["Gemini", "视频反推"],
        ["提示词", "批量编排"],
        ["视频生成 API", "批量提交"],
      ]} />
    )
    case "publishing": return (
      <Stages title="多语言页面发布" steps={[
        ["Google Sheets", "多语言文案"],
        ["React 编辑器", "区块组合"],
        ["草稿预览", "权限校验"],
        ["HTML 快照", "按页刷新缓存"],
      ]} />
    )
    case "editor": return <EditorGraph />
    case "studio": return <VideoGraph />
  }
}

function TechnicalProject({ project, index }: { project: Project; index: number }) {
  const { id, title, origin, rows, proof } = project
  // 传统版集中展示六项优势，图解版将同一段文字与对应的架构图放在一起。
  const strength = strengths.find(item => item.target === id)
  const context = strength && strength.title !== title ? origin + " · " + title : origin
  return (
    <article id={id} data-topic="" className={styles.project} aria-labelledby={id + "-title"}>
      <header className={styles.title}>
        <div><span>{String(index + 1).padStart(2, "0")}</span>{context}</div>
        <h2 id={id + "-title"}>{strength?.title ?? title}</h2>
        {strength && <p className={styles.summary}>{strength.text}</p>}
        <ShareLink id={id} name={title} />
      </header>
      <Visual id={id} />
      <dl className={styles.flows}>
        {rows.map(([label, ...path]) => (
          <div key={label} className={["任务调度", "局部改稿", "图像适配", "素材引用"].includes(label) ? styles.boundary : undefined}>
            <dt>{label}</dt>
            <dd>{path.map((part, i) => (
              <span key={part}>{i > 0 && <ArrowRight size={14} aria-hidden="true" />}{part}</span>
            ))}</dd>
          </div>
        ))}
      </dl>
      {proof && (
        <div className={styles.proof}>
          <b>{proof[0]}</b>{proof.slice(1).map(item => <span key={item}>{item}</span>)}
        </div>
      )}
    </article>
  )
}

function GraphicResume() {
  return (
    <div className={styles.layout} id="resume">
      <Profile />
      <section data-topic="" className={styles.skills} id="skills">
        <h2>技术栈</h2>
        <dl className={styles.stack}>
          {stack.map(([label, tools]) => <div key={label}><dt>{label}</dt><dd>{tools}</dd></div>)}
        </dl>
      </section>
      <ProjectIndex links={projects.map(({ id, label }) => ({ id, label }))} />
      <div className={styles.main}>
        <div id="works">
          {projects.map((project, index) => <TechnicalProject key={project.id} project={project} index={index} />)}
        </div>
        <section data-topic="" className={styles.section} id="experience">
          <h2>工作经历</h2>
          {experience.map(([company, role, dates, target]) => (
            <a className={styles.company} href={"#" + target} key={company}>
              <b>{company}</b><span>{role}</span><span>{dates}</span><ArrowUpRight size={15} aria-hidden="true" />
            </a>
          ))}
        </section>
        <section data-topic="" className={styles.section} id="education">
          <h2>教育经历</h2>
          <div className={styles.company}><b>广州华南商贸职业学院</b><span>计算机及应用 · 大专</span><span>2016 — 2019</span></div>
        </section>
      </div>
    </div>
  )
}

export function TechnicalResume({ classic = false }: { classic?: boolean }) {
  return (
    <main className={styles.page} id="top" data-view={classic ? "classic" : "graphic"}>
      <header className={styles.bar}>
        <div className={styles.inner}>
          <div className={styles.leading}>
            <Link className={nav.brand} href="/" aria-label="返回博客首页">
              <span className={nav.mark} aria-hidden="true">z.</span>
              <span>zhiqiang<b>.</b></span>
            </Link>
            <nav className={styles.quick} aria-label="简历导航">
              {classic && <a href="#strengths">核心优势</a>}
              <a href="#skills">技术栈</a>
              {!classic && <a href="#works">项目</a>}
              <a href="#experience">经历</a>
              {classic && <a href="#works">项目</a>}
            </nav>
          </div>
          <ViewSwitch classic={classic} />
          <div className={styles.actions}>
            <form action="/resume/download" method="post">
              <button className={styles.pdf} type="submit" aria-label="下载简历 PDF">
                <ArrowDownToLine size={16} aria-hidden="true" /><span>下载 PDF</span>
              </button>
            </form>
            <ShareLink />
          </div>
        </div>
      </header>
      {classic ? <ClassicResume /> : <GraphicResume />}
      <footer className={styles.footer}>
        <a href={"mailto:" + author.email}>{author.email}</a>
        <a href="#skills">技术栈</a>
        <Link href="/knowledge">书架</Link>
        <Link href="/projects">作品</Link>
        <a href="#top">顶部 <ArrowUp size={14} /></a>
      </footer>
    </main>
  )
}
