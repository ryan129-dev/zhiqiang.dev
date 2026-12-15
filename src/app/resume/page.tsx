import { Globe, Mail, Phone } from "lucide-react"
import { siteConfig } from "@/config/site"
import styles from "./Resume.module.css"

const { author } = siteConfig

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return <section className={styles.section}><h2>{title}</h2><div>{children}</div></section>
}

function Job({ company, role, period, children }: {
  company: string
  role: string
  period: string
  children: React.ReactNode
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
            <span><Mail size={15} aria-hidden="true" />sz976291321@gmail.com</span>
            <span><Phone size={15} aria-hidden="true" />135 4404 2869</span>
            <a href={siteConfig.url}><Globe size={15} aria-hidden="true" />个人博客 · {siteConfig.name}</a>
          </address>
          <p className={styles.summary}>
            2019 年开始做前端开发，主导过多轨视频编辑器架构，独立负责 AI 视频生成工具和多语言运营后台的设计、开发与上线。在漫剧中台开发剧本创作 Agent，让编剧通过对话修改台词、查阅前文、续写多集剧本。
          </p>
        </header>

        <Section title="工作经历">
          <Job company="OneVertical.ai" role="全栈 Agent 开发工程师" period="2025.12 加入">
            <ul>
              <li id="video"><strong>AI 视频生成</strong>　在 Falcocut 中接入 Gemini，分析参考视频并提取生成提示词，再批量提交视频生成任务。创作者可以用同一条参考片比较不同版本。</li>
              <li><strong>内容生产</strong>　编写 Claude Code Skill，自动整理同类产品网页的标题、正文结构和页面描述。用 NestJS 搭建内容生成服务，部署到 Cloud Run，把一批文章拆成多个后台任务排队处理。</li>
              <li><strong>多语言运营后台</strong>　为 ov-admin 开发可视化编辑器，把落地页拆成 26 种可组合的区块模板。运营人员在 Google Sheets 更新文案后就能同步发布，覆盖 7 种语言、10 多个页面。</li>
            </ul>
            <p className={styles.stack}>Next.js · NestJS · Prisma · Supabase · Google Cloud Run</p>
          </Job>
          <Job company="深圳市闪剪智能科技有限公司" role="前端开发工程师 · 技术委员会成员" period="2022.03 — 2025.12">
            <ul>
              <li id="editor"><strong>多轨编辑器</strong>　主导 Web 视频编辑器架构，负责裁剪、拼接和画面位置计算。用户拖动字幕或调整片段时，时间线和预览画面根据同一份编辑数据更新，撤销和重做时也能同步还原。</li>
              <li><strong>数字人视频</strong>　原先浏览器要定时询问视频是否生成完成。改用 WebSocket 后，服务端在进度变化时主动通知页面，口播视频的状态反馈从约 3 秒缩短到 500 毫秒。</li>
              <li><strong>团队协作</strong>　把编辑器和工作台共用的界面组件、工具函数和动画封装成内部库，制定前端编码规范并主导代码评审。</li>
            </ul>
            <p className={styles.stack}>React · TypeScript · MobX · WebSocket · GSAP</p>
          </Job>
        </Section>

        <Section title="AI 应用实践">
          <article id="script-agent">
            <h3>漫剧中台 · 对话式剧本创作 Agent</h3>
            <p>编剧问“她这样拒绝他，是不是太生硬了？”时，Agent 只给建议。等编剧说“只改第 2 集最后一句，语气委婉些”，Agent 才修改正文。编剧可以逐句对比改动，继续改稿或恢复旧版。</p>
            <ul>
              <li><strong>Agent Harness（运行环境）</strong>　把查原文、读人物小传和局部改稿封装成工具，按需加载对白、悬念等创作 Skill。每次请求绑定编剧当时查看的稿件版本，服务端核对集数和原句，避免切换页面后改错稿。</li>
              <li><strong>Agent Loop（执行循环）</strong>　基于 pi-agent-core 让模型根据工具返回的结果决定下一步。比如原句在同一集出现多次，工具会拒绝替换，模型需补充上下文重新定位。重复读取同一段不算进展，连续 3 轮无进展时提醒模型，达到 5 轮就暂停。</li>
              <li><strong>断点续写</strong>　把确认过的大纲拆成分集任务，用 BullMQ 调度。逐集保存草稿，约定内容全部完成后才更新工作稿。测试中从第 74 集续写到第 100 集，前 73 集原稿保持不变。</li>
            </ul>
          </article>
          <article id="studio">
            <h3>AI 漫剧创作台</h3>
            <ul>
              <li><strong>分镜与选角</strong>　把剧本和分镜放在同一页，按镜头查看关键帧、时长、运镜和声音。为角色绑定正面、侧面和背面三视图，同一场景沿用一张环境参考图，方便逐镜检查人物外观和空间位置是否连贯。</li>
              <li><strong>生成任务</strong>　把参考片段、图片顺序、提示词和模型参数保存为一版方案。改动素材后，旧方案不能再提交。付费请求超时、无法确认是否成功时，只查询原任务，降低重复扣费风险。</li>
              <li><strong>审片与返工</strong>　让参考片、模型生成版和后期版共用一条时间轴。发现角色动作对不上时，可以停在同一秒切换版本，判断偏差出在生成还是剪辑，再从对应版本找回提示词和参考图。</li>
            </ul>
          </article>
          <article id="agent">
            <h3>资料问答 Agent 与多轮评测</h3>
            <ul>
              <li><strong>资料查阅</strong>　让模型先搜索摘要，再按需分段读取原文。回答下方只展示模型实际读过的资料，避免把仅仅搜到的文章列为依据。</li>
              <li><strong>异常处理</strong>　为每个问题设置 3 轮、总计 8 次工具调用的上限。用自动化测试模拟重复搜索、回答只返回一半和用户取消请求，分别检查系统能否停止查询、识别失败和及时中止生成。</li>
              <li><strong>多轮评测</strong>　设计 10 组对话，每组连续问 3 轮，保留上一轮真实回答，检查模型能否理解追问。比较两个版本时，隐藏版本名并随机安排左右顺序，再由人判断回答是否自然、前后连贯、符合事实。</li>
            </ul>
          </article>
          <article>
            <h3>OpenClaw 多任务协作</h3>
            <p>在本地接入飞书、搜索和浏览器工具。由主 Agent 拆分需求，把调研、素材生成和编码交给不同的子 Agent。互不依赖的任务同时执行，结果汇总后由我检查。</p>
          </article>
        </Section>

        <Section title="技术与教育">
          <p>TypeScript、React、Next.js、Node.js、NestJS、Python、PostgreSQL、Docker</p>
          <p>广州华南商贸职业学院 · 计算机及应用 · 大专 · 2016 — 2019</p>
        </Section>
      </div>
    </main>
  )
}
