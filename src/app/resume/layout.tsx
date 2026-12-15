import type { Metadata } from "next"
import { siteConfig } from "@/config/site"

const title = `${siteConfig.author.name} · ${siteConfig.author.role}简历`
const description = "专注视频创作工具和 AI Agent。以漫剧中台的剧本创作 Agent 为例，介绍局部改稿、后台任务恢复和生成质量评测，以及多轨视频编辑器的架构实践。"

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/resume" },
  openGraph: { title, description, url: "/resume", type: "profile", locale: "zh_CN" },
  robots: { index: false, follow: false },
}

export default function ResumeLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
