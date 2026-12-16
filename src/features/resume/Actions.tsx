"use client"

import { useEffect, useRef, useState } from "react"
import { AlignLeft, Check, Copy, Link2, Workflow } from "lucide-react"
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
        <Workflow size={16} aria-hidden="true" />维新派<small>图解</small>
      </a>
      <a href={classicPath} aria-current={classic ? "page" : undefined} onClick={switchView}>
        <AlignLeft size={16} aria-hidden="true" />传统派<small>纯文字</small>
      </a>
    </nav>
  )
}

export function ShareLink({ id, name }: { id?: string; name?: string }) {
  const [message, setMessage] = useState("")
  const [manual, setManual] = useState("")
  const field = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!message) return
    const timer = window.setTimeout(() => setMessage(""), 2400)
    return () => window.clearTimeout(timer)
  }, [message])

  useEffect(() => {
    if (manual) field.current?.select()
  }, [manual])

  async function copy() {
    const url = new URL(new URLSearchParams(location.search).get("view") === "classic" ? classicPath : graphicPath, location.origin)
    if (id) url.hash = id
    try {
      await navigator.clipboard.writeText(url.href)
      setMessage("已复制")
    } catch {
      setManual(url.href)
    }
  }

  const Icon = message ? Check : id ? Link2 : Copy
  const label = name ? "复制" + name + "链接" : "复制简历链接"

  return (
    <span className={id ? styles.permalink : styles.share}>
      {manual ? (
        <input ref={field} readOnly value={manual} aria-label="手动复制链接" onFocus={e => e.target.select()}
          onBlur={() => setManual("")} onKeyDown={e => { if (e.key === "Escape") setManual("") }} />
      ) : (
        <button type="button" onClick={copy} aria-label={label} title={label}>
          <Icon size={16} aria-hidden="true" />
          <span role="status">{message || (!id && "复制链接")}</span>
        </button>
      )}
    </span>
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
