"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { siteConfig } from "@/config/site"
import { navItems } from "@/config/navigation"
import styles from "./SiteNav.module.css"

export function GlassNav() {
  const pathname = usePathname()
  if (pathname === "/resume" || pathname === "/chat" || pathname.startsWith("/knowledge/") || pathname.startsWith("/admin")) return null
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link href="/" className={styles.brand} aria-label="zhiqiang 首页">
          <span className={styles.mark} aria-hidden="true">z.</span>
          <span>zhiqiang<b>.</b></span>
        </Link>
        <nav aria-label="主导航">
          {navItems.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`)
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>
        <a href={siteConfig.author.github} className={styles.github}
          aria-label="GitHub（新窗口）"
          target="_blank" rel="noopener noreferrer">
          GitHub <span aria-hidden="true">↗</span>
        </a>
      </div>
    </header>
  )
}
