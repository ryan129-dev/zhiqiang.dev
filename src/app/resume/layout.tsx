import type { Metadata } from "next"
import { siteConfig } from "@/config/site"

const title = `${siteConfig.author.name} · ${siteConfig.author.role}简历`
const description = "视频编辑器、AI 视频生成与多语言运营后台开发经历，以及漫剧创作、Agent 多轮评测和对话记忆实践。"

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
