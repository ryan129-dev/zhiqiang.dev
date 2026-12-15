import type { Metadata } from "next"
import { siteConfig } from "@/config/site"

const title = `${siteConfig.author.name} · ${siteConfig.author.role}简历`
const description = "多轨视频编辑器、AI 视频生成与漫剧中台的全栈开发经历。以剧本创作 Agent 为例，介绍对话改稿、工具调用和长篇剧本的断点续写。"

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
