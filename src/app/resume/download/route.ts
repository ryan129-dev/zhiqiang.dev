import { readFile } from "node:fs/promises"
import { join } from "node:path"

// 两种视图共用同一份附件，避免在 public 下再暴露一份可直接打开的简历。
export async function POST() {
  const file = await readFile(join(process.cwd(), "src/features/resume/resume.pdf"))
  const filename = encodeURIComponent("林志强-AI应用全栈工程师-简历.pdf")
  return new Response(new Uint8Array(file), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="resume.pdf"; filename*=UTF-8''${filename}`,
      "Cache-Control": "private, no-store",
      "X-Robots-Tag": "noindex, nofollow, noarchive",
    },
  })
}
