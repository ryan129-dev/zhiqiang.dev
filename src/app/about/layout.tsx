import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "关于",
  description: "林志强，AI 应用全栈工程师，专注视频创作工具和 Agent。",
}

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
