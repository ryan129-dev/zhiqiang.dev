import Image from "next/image"
import { ArrowUpRight, CodeXml } from "lucide-react"
import { selectedProjects } from "../data/projects"
import styles from "./Projects.module.css"

export function ProjectGallery({ detailed = false }: { detailed?: boolean }) {
  const Title = detailed ? "h2" : "h3"
  return (
    <div className={styles.grid}>
      {selectedProjects.map((project, index) => (
        <article key={project.id} id={project.id} className={styles.project}>
          <a className={styles.experience} href={project.href} target="_blank" rel="noopener noreferrer" aria-label={project.action}>
            <div className={styles.visual}>
              <Image src={project.image} alt={project.alt} width={1600} height={900}
                sizes="(max-width: 760px) 100vw, (max-width: 1184px) 58vw, 650px" preload={index === 0} />
            </div>
            <div>
              <div className={styles.caption}>
                <Title>{project.name} <span>{project.subtitle}</span></Title>
              </div>
              <p>{project.description}</p>
              <span className={styles.action}>{project.action}<ArrowUpRight aria-hidden="true" size={17} /></span>
            </div>
          </a>
          {detailed && (
            <div className={styles.tech}>
              <span>{project.stack.join(" · ")}</span>
              <a href={project.source} target="_blank" rel="noopener noreferrer"><CodeXml size={15} aria-hidden="true" />源代码</a>
            </div>
          )}
        </article>
      ))}
    </div>
  )
}
