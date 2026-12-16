import type { ReactNode } from "react"
import { GitBranch, Globe, Mail } from "lucide-react"
import { siteConfig } from "@/config/site"
import { projects } from "./projects"
import { ShareLink } from "./Actions"
import { experience, focus, stack, strengths } from "./profile"
import { CopyAction } from "@/features/site/components/CopyAction"
import styles from "./ClassicResume.module.css"

const { author } = siteConfig

function Section({ title, id, children }: { title: string; id: string; children: ReactNode }) {
  return (
    <section className={styles.section} id={id} data-topic="" aria-labelledby={id + "-heading"}>
      <h2 id={id + "-heading"}>{title}</h2>
      <div>{children}</div>
    </section>
  )
}

export function ClassicResume() {
  return (
    <article className={styles.resume} aria-label="个人简历" id="resume">
      <header className={styles.header} id="contact">
        <div>
          <h1>{author.name}</h1>
          <p className={styles.role}>{author.role}<span>深圳</span></p>
          <p className={styles.focus}>7 年研发经验 · {focus}</p>
        </div>
        <address>
          <span><Mail size={15} aria-hidden="true" /><span>{author.email}</span><CopyAction email={author.email} /></span>
          <a href={siteConfig.url}><Globe size={15} aria-hidden="true" />{siteConfig.name}</a>
          <a href={author.github}><GitBranch size={15} aria-hidden="true" />GitHub</a>
        </address>
      </header>

      <Section title="核心优势" id="strengths">
        <ol className={styles.highlights}>
          {strengths.map(({ target, title, text }) => (
            <li key={target} data-topic={target}>
              <h3><a href={"#" + target}>{title}</a></h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="技术栈" id="skills">
        <dl className={styles.strengths}>
          {stack.map(([name, tools]) => <div key={name}><dt>{name}</dt><dd>{tools}</dd></div>)}
        </dl>
      </Section>

      <Section title="工作经历" id="experience">
        {experience.map(([company, role, dates, target]) => (
          <div className={styles.job} key={company}>
            <div className={styles.line}><h3><a href={"#" + target}>{company}</a></h3><span>{dates}</span></div>
            <p className={styles.position}>{role}</p>
          </div>
        ))}
      </Section>

      <Section title="项目经历" id="works">
        {projects.map(({ id, title, origin, rows, proof }) => (
          <article className={styles.project} key={id} id={id} data-topic="">
            <h3 id={id === "studio" ? "video" : undefined}>{title}</h3>
            <ShareLink name={title} id={id} />
            <p className={styles.position}>{origin}</p>
            <ul>
              {rows.map(([name, ...steps]) => (
                <li key={name}><strong>{name}</strong> {steps.join("，")}。</li>
              ))}
              {proof && <li><strong>{proof[0]}</strong> {proof.slice(1).join("，")}。</li>}
            </ul>
          </article>
        ))}
      </Section>

      <Section title="教育经历" id="education">
        <div className={styles.line}><h3>广州华南商贸职业学院</h3><span>2016 — 2019</span></div>
        <p className={styles.position}>计算机及应用 · 大专</p>
      </Section>
    </article>
  )
}
