"use client"

import { useEffect, useState } from "react"
import { AlignLeft, Workflow } from "lucide-react"
import viewStyles from "./ViewSwitch.module.css"
import styles from "./TechnicalResume.module.css"

const graphicPath = "/resume"
const classicPath = graphicPath + "?view=classic"

export function ViewSwitch({ classic }: { classic: boolean }) {
  // 在项目内切换时保留当前阅读位置，直接打开链接也能独立预览。
  function switchView(event: React.MouseEvent<HTMLAnchorElement>) {
    const anchor = event.currentTarget
    const readingTop = (anchor.closest("header")?.getBoundingClientRect().bottom ?? 76) + 24
    const current = Array.from(document.querySelectorAll("[data-topic]"))
      .findLast(el => el.getBoundingClientRect().top <= readingTop)
    const topic = current?.getAttribute("data-topic") || current?.id
    anchor.hash = window.scrollY > 80 && topic && topic !== "strengths" ? topic : ""
  }

  return (
    <nav className={viewStyles.views} aria-label="简历预览方式">
      <a href={graphicPath} aria-current={!classic ? "page" : undefined} onClick={switchView}>
        <Workflow size={16} aria-hidden="true" />图解版
      </a>
      <a href={classicPath} aria-current={classic ? "page" : undefined} onClick={switchView}>
        <AlignLeft size={16} aria-hidden="true" />文字版
      </a>
    </nav>
  )
}

export function ProjectIndex({ links }: { links: { id: string; label: string }[] }) {
  const [active, setActive] = useState(links[0].id)
  useEffect(() => {
    const elements = links.map(({ id }) => document.getElementById(id))
    function update() {
      const current = elements.findLast(el => el && el.getBoundingClientRect().top <= 155)
      setActive(current?.id ?? links[0].id)
    }
    update()
    window.addEventListener("scroll", update, { passive: true })
    window.addEventListener("resize", update)
    return () => {
      window.removeEventListener("scroll", update)
      window.removeEventListener("resize", update)
    }
  }, [links])

  return (
    <nav className={styles.index} aria-label="技术索引">
      {links.map(({ id, label }, i) => (
        <a key={id} href={"#" + id} aria-current={active === id ? "location" : undefined}>
          <span>{String(i + 1).padStart(2, "0")}</span>{label}
        </a>
      ))}
    </nav>
  )
}
