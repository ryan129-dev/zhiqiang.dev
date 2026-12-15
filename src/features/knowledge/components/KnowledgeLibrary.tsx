import { ArrowUpRight } from "lucide-react"
import { piBook } from "../lib/catalog"
import styles from "./KnowledgeLibrary.module.css"

export function KnowledgeLibrary() {
  return (
    <article aria-labelledby="pi-title">
      <a className={styles.book} href={piBook.href} target="_blank" rel="noopener noreferrer">
        <span className={styles.cover} aria-hidden="true">
          <span>pi</span>
          的设计艺术
        </span>
        <div className={styles.info}>
          <span>{piBook.author} 著</span>
          <h2 id="pi-title">{piBook.title}</h2>
          <p>{piBook.subtitle}</p>
        </div>
        <span className={styles.action}>阅读原书 <ArrowUpRight size={17} aria-hidden="true" /></span>
      </a>
      <nav className={styles.chapters} aria-labelledby="pi-chapters">
        <h3 id="pi-chapters">选读章节</h3>
        {piBook.chapters.map((chapter) => (
          <a key={chapter.href} href={chapter.href} target="_blank" rel="noopener noreferrer">
            <span className={styles.number}>第 {chapter.number} 章</span>
            <span>{chapter.title}</span>
            <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        ))}
      </nav>
    </article>
  )
}
