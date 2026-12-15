import type { Metadata } from "next"
import { siteConfig } from "@/config/site"

const title = `${siteConfig.author.name} · ${siteConfig.author.role}简历`
const description = "7 年研发经验，专注 Agent 工程化、AI 视频创作和全栈产品交付。开发漫剧中台的剧本创作 Agent，主导闪剪多轨视频编辑器架构，独立交付多语言运营后台。"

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
