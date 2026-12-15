import Link from "next/link"
import { ArrowUpRight, Mail, Phone } from "lucide-react"
import { siteConfig } from "@/config/site"
import { selectedProjects } from "@/features/site/data/projects"
import styles from "./Resume.module.css"

const { author, links } = siteConfig
const code = links.github + "/blob/main/"
const cove = selectedProjects.find(project => project.id === "rc-boat-arena")!
const email = "sz976291321@gmail.com"

function External({ href, children }: { href: string; children: React.ReactNode }) {
  return <a href={href} target="_blank" rel="noopener noreferrer">{children}<ArrowUpRight size={14} aria-hidden="true" /></a>
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return <section className={styles.section}><h2>{title}</h2><div>{children}</div></section>
}

function Job({ company, role, period, children }: {
  company: string
  role: string
  period: string
  children?: React.ReactNode
}) {
  return (
    <article>
      <div className={styles.line}><h3>{company}</h3><span>{period}</span></div>
      <p className={styles.position}>{role}</p>
      {children}
    </article>
  )
}

export default function ResumePage() {
  return (
    <main className={styles.page}>
      <div className={styles.paper}>
        <header className={styles.header} id="contact">
          <div>
            <h1>{author.name}</h1>
            <p className={styles.role}>{author.role}<span>深圳</span></p>
          </div>
          <address>
            <a href={`mailto:${email}`}><Mail size={15} aria-hidden="true" />{email}</a>
            <a href="tel:+8613544042869"><Phone size={15} aria-hidden="true" />135 4404 2869</a>
          </address>
          <p className={styles.summary}>
            2019 年开始做前端开发，主导过多轨视频编辑器架构，独立交付过 AI 视频生成工具和多语言运营后台。
            个人项目聚焦视频生成任务管理、Agent 工具调用和多轮对话评测。
          </p>
        </header>

        <Section title="工作经历">
          <Job company="OneVertical.ai" role="全栈 Agent 开发工程师" period="2025.12 加入">
            <p>独立负责 AI 视频营销工具 Falcocut 和运营后台 ov-admin 的产品设计、全栈研发与部署。</p>
            <ul>
              <li id="video"><strong>视频生成</strong>　接入 Gemini 分析参考视频，反推生成提示词，再批量提交视频生成任务。创作者可以从同一份参考素材出发，比较多个版本。</li>
              <li><strong>内容生产</strong>　用 NestJS 和 Cloud Run 搭建 SEO 内容生成服务，把批量请求拆成异步队列任务。用 Claude Code Skill 提取竞品页面的内容结构和元数据，供选题与页面设计参考。</li>
              <li><strong>运营后台</strong>　将落地页拆成 26 种可组合的区块模板，接入 Google Sheets 和可视化发布。运营可直接更新覆盖 7 种语言的 10 多个页面，无需研发逐页改代码。</li>
            </ul>
            <p className={styles.stack}>Next.js · NestJS · Prisma · Supabase · Google Cloud Run</p>
          </Job>
          <Job company="深圳市闪剪智能科技有限公司" role="前端开发工程师 · 技术委员会成员" period="2022.03 — 2025.12">
            <ul>
              <li id="editor"><strong>多轨编辑器</strong>　主导 Web 视频编辑器架构，负责素材裁剪、拼接与几何计算。用事件驱动的状态管理同步字幕、特效和预览，让多轨编辑支持撤销与重做。</li>
              <li><strong>数字人视频</strong>　用 WebSocket 推送生成进度，替代定时轮询。口播视频的状态反馈从约 3 秒缩短到 500 毫秒。优化大文件分片上传流程。</li>
              <li><strong>团队协作</strong>　把编辑器和工作台共用的组件、工具函数与 GSAP 动画封装成内部库，制定前端编码规范并主导代码评审。</li>
            </ul>
            <div className={styles.links}><Link href="/projects/archive#sj">查看视频产品与工程档案 →</Link></div>
          </Job>
          <Job company="中科软科技股份有限公司" role="前端开发工程师" period="2021.05 — 2022.01" />
          <Job company="深圳数联天下智能科技有限公司" role="前端开发工程师" period="2019.12 — 2021.05" />
        </Section>

        <Section title="AI 应用实践">
          <article id="studio">
            <h3>个人视频创作工作台 · 生成与审片</h3>
            <p>把选角、参考片段和提示词保存为同一版生成方案。提交付费任务前校验版本和文件摘要，修改方案后需重新确认。网络中断、提交结果不明时，只追踪原任务，避免重复计费。</p>
            <p>审片时让参考片、模型输出和后期版本按同一时间轴播放。可以定位到具体画面，记录哪次调整改善了角色动作，再把经验带到下一版。</p>
          </article>
          <article id="agent">
            <h3>资料问答 Agent 与多轮评测</h3>
            <p>在个人站的内部问答服务中，把检索、分页阅读和流式回答拆开。模型只能引用实际读过的资料，每次回答最多执行 3 轮、8 次工具调用，避免反复检索。</p>
            <p>设计 10 组连续三轮的对话场景，让追问带上前一轮真实回答。对不同版本做匿名对照，前一轮失败时跳过后续轮次，避免用不完整的上下文比较结果。</p>
            <div className={styles.links}>
              <External href={code + "src/lib/chat/agent.ts"}>调度源码</External>
              <External href={code + "tests/chat-agent.test.mjs"}>边界测试</External>
              <External href={code + "tools/chat-eval/evaluation.mjs"}>评测实现</External>
            </div>
          </article>
          <article>
            <h3>Mori · 跨会话记忆</h3>
            <p>为本站的公开 AI 对话开发流式回答和记忆管理。仅在登录用户的一轮对话完整结束后异步抽取记忆，按用户去重存储。后续对话最多带入最近 12 条，用户可以查看、删除和导出。</p>
            <div className={styles.links}>
              <Link href="/chat">体验 Mori →</Link>
              <External href={code + "src/lib/companion/memory-store.ts"}>记忆存储源码</External>
            </div>
          </article>
          <article>
            <h3>基于 OpenClaw 的研发工作流</h3>
            <p>在本地配置主 Agent，将调研、素材生成和编码任务分给不同的子 Agent。接入飞书文档、搜索和浏览器工具，让独立任务并行执行，再汇总结果供人工检查。</p>
          </article>
        </Section>

        <Section title="交互作品">
          <article>
            <h3>晴湾 · Three.js 游艇巡游</h3>
            <p>用着色器处理水面倒影、船尾浪与光照，设计自动运镜和手动环看。根据设备限制渲染像素数，让手机也能在浏览器里观赏船模。</p>
            <div className={styles.links}><External href={cove.href}>{cove.action}</External><External href={cove.source}>项目源码</External></div>
          </article>
        </Section>
        <Section title="技术与教育">
          <p>TypeScript、React、Next.js、MobX、Three.js、Node.js、NestJS、Python、PostgreSQL、Docker</p>
          <p>广州华南商贸职业学院 · 计算机及应用 · 大专 · 2016 — 2019</p>
        </Section>
        <footer className={styles.links}>
          <a href={`mailto:${email}`}>{email}</a>
          <External href={author.github}>GitHub</External>
        </footer>
      </div>
    </main>
  )
}
