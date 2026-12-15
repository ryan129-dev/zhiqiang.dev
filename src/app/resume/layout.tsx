import type { Metadata } from "next"
import { siteConfig } from "@/config/site"

export const metadata: Metadata = {
  title: `林志强 · ${siteConfig.author.role}简历`,
  description: "视频编辑器、AI 视频生成和 Agent 应用开发经历。附可体验的项目、源码及测试。",
  alternates: { canonical: "/resume" },
  robots: { index: false, follow: false },
}

export default function ResumeLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
