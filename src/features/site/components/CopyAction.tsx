"use client"

import { useEffect, useState } from "react"
import { Check, Copy } from "lucide-react"
import styles from "./CopyAction.module.css"

export function CopyAction({ email }: { email: string }) {
  const [status, setStatus] = useState<"ready" | "copied" | "manual">("ready")
  useEffect(() => {
    if (status === "ready") return
    const id = setTimeout(() => setStatus("ready"), 2200)
    return () => clearTimeout(id)
  }, [status])

  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
      setStatus("copied")
    } catch {
      setStatus("manual")
    }
  }

  const Icon = status === "copied" ? Check : Copy
  return (
    <button type="button" className={styles.copy} onClick={copy} aria-label="复制邮箱" data-state={status}>
      <Icon size={17} aria-hidden="true" />
      <span role="status">{status !== "ready" && (status === "copied" ? "已复制" : "请手动复制")}</span>
    </button>
  )
}
