import type { Metadata } from "next"
import { siteConfig } from "@/config/site"

const title = siteConfig.author.name + " · " + siteConfig.author.role
const description = "7 年研发经验｜Agent Harness 与运行时架构设计、OpenClaw 多智能体协作、多模态模型中转与协议适配、视频生成 Pipeline、Web 多轨视频编辑器。"
const images = [{ url: "/resume/preview.png", width: 1200, height: 630, alt: title + " · OpenClaw × Claude Code" }]

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/resume" },
  openGraph: {
    title, description, url: "/resume", type: "profile", locale: "zh_CN", siteName: siteConfig.name, images,
  },
  twitter: { card: "summary_large_image", title, description, images },
  robots: { index: false, follow: false, noarchive: true },
}

export default function ResumeLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
