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
            <p className={styles.focus}>
              <span>7 年研发经验 · Agent 工程化</span>
              <span className={styles.separator}> · </span>
              <span>AI 视频创作 · 全栈独立交付</span>
            </p>
          </div>
          <address>
            <span><Mail size={15} aria-hidden="true" />sz976291321@gmail.com</span>
            <span><Phone size={15} aria-hidden="true" />135 4404 2869</span>
            <a href={siteConfig.url}><Globe size={15} aria-hidden="true" />个人博客 · {siteConfig.name}</a>
          </address>
        </header>

        <Section title="核心优势">
          <dl className={styles.strengths}>
            <dt>Agent 工程化实践者</dt>
            <dd>为漫剧中台开发剧本创作 Agent，设计长文本上下文管理与工具调用机制。用固定样本评测剧情一致性，完成百集剧本断点续写测试。</dd>
            <dt>AI 原生研发工作流</dt>
            <dd>用 Claude Code、Codex 和 OpenClaw 协作开发，按验收标准拆分任务。通过 MCP 接入工具，把常用流程写成 Skill，用 Hooks 在提交前检查代码。</dd>
            <dt>全栈产品独立交付</dt>
            <dd>独立完成多语言运营后台的产品设计、前后端开发、数据建模和部署上线，支持运营团队管理 7 种语言、10 多个落地页。</dd>
            <dt>多轨视频编辑器架构设计</dt>
            <dd>主导闪剪 Web 多轨视频编辑器架构，负责裁剪、拼接和画面位置计算，让字幕、特效和视频片段在编辑、预览和撤销时保持一致。</dd>
            <dt>AIGC 创作工具研发</dt>
            <dd>开发 AI 漫剧创作台，覆盖选角、分镜、视频生成和审片。创作者可以从成片中的某个镜头找回当时的提示词和参考图。</dd>
          </dl>
        </Section>

        <Section title="重点项目">
          <article id="script-agent">
            <h3>漫剧中台 · 对话式剧本创作 Agent</h3>
            <p>编剧讨论“这句台词是不是太生硬了”时，Agent 只给建议。收到“只改第 2 集最后一句，语气委婉些”后才改稿。编剧可以逐句查看差异，继续修改或恢复旧版。</p>
            <ul>
              <li><strong>Agent Harness（运行环境）</strong>　前端记录编剧起草需求时的集数和稿件版本。服务端提供查原文、读人物小传和局部改稿工具，按需加载对白、悬念等创作 Skill，写入前核对版本和原句。</li>
              <li><strong>Agent Loop（执行循环）</strong>　基于 pi-agent-core 接入模型和工具。遇到重复台词，工具拒绝替换并返回原因，模型补充上下文后重新定位。反复读取同一段不算进展，连续 3 轮无进展时提醒模型，5 轮时暂停。</li>
              <li><strong>避免重复执行</strong>　投递任务后没收到回执，先查 Redis 队列。任务还在就继续等待，确认缺失才用原编号重投。Worker 领取任务时，在 MySQL 事务中核对投递编号和状态，拒绝过期任务。</li>
              <li><strong>断点续写</strong>　用 BullMQ 调度分集任务，逐集保存草稿。全部分集和关联修改完成后才更新工作稿。测试中从第 74 集续写到第 100 集，前 73 集原稿保持不变。</li>
              <li><strong>生成质量排查</strong>　对照模型读到的原文、分集初稿和保存稿，追查跨集时间错误。本地复现确认，原文中的月份正确，模型在起草时把它用到了另一件事上，保存前后正文一致。</li>
            </ul>
          </article>
        </Section>

        <Section title="工作经历">
          <Job company="OneVertical.ai" role="全栈 Agent 开发工程师" period="2025.12 加入">
            <ul>
              <li><strong>运营后台</strong>　用 React 开发可视化编辑器，将落地页拆成 26 种可组合的区块模板。用 NestJS 和 Prisma 实现页面管理，按角色控制操作权限。</li>
              <li><strong>多语言发布</strong>　支持从 Google Sheets 批量导入文案。运营人员编辑和预览时，线上页面保持原样。确认发布后，服务端生成新的 HTML 快照并通知站点刷新缓存。</li>
              <li><strong>内容整理</strong>　将同类产品网页的分析步骤写成 Claude Code Skill，批量提取标题、正文结构和页面描述，便于逐页对照。</li>
            </ul>
          </Job>
          <Job company="深圳市闪剪智能科技有限公司" role="前端开发工程师 · 技术委员会成员" period="2022.03 — 2025.12">
            <ul>
              <li id="editor"><strong>多轨视频编辑器</strong>　用发布订阅机制协调素材、时间线和预览模块。通过 MobX 共享编辑状态，裁剪片段、拖动字幕、撤销或重做时，时间线和预览画面同步更新。</li>
              <li><strong>数字人视频</strong>　优化定制数字人的大文件分片上传。将口播视频的进度查询改为服务端通过 WebSocket 主动推送，状态反馈时间从约 3 秒缩短到 500 毫秒。</li>
              <li><strong>前端工程化</strong>　通过私有 npm 包在多个应用间复用组件、GSAP 动画和 TypeScript 类型定义。制定前端编码规范并主导代码评审。</li>
            </ul>
          </Job>
        </Section>

        <Section title="AI 应用实践">
          <article id="studio">
            <h3>AI 漫剧创作台</h3>
            <ul>
              <li><strong>分镜与选角</strong>　按镜头管理关键帧、运镜和声音。角色绑定三视图，同一场景复用环境参考图，方便逐镜核对人物和场景是否连贯。</li>
              <li id="video"><strong>视频生成</strong>　将参考片段、图片顺序、提示词和模型参数保存为一版方案。修改素材后旧方案失效。付费请求超时且结果不明时，只查询原任务，降低重复扣费风险。</li>
              <li><strong>审片与返工</strong>　让参考片、模型生成版和后期版共用一条时间轴。发现动作偏差时，可以停在同一秒切换版本，找回对应的提示词和参考图。</li>
            </ul>
          </article>
          <article id="agent">
            <h3>资料问答 Agent 与多轮评测</h3>
            <ul>
              <li><strong>资料查阅</strong>　先检索摘要，再分段读取原文，回答只列出实际读过的资料。用自动化测试覆盖重复搜索、回答中断和用户取消等情况。</li>
              <li><strong>多轮盲评</strong>　设计 10 组对话，每组连续追问 3 轮，保留各版本上一轮的真实回答。隐藏版本名并随机安排左右顺序，由评审对照整段对话，判断回答能否承接追问、符合事实。</li>
            </ul>
          </article>
          <article>
            <h3>OpenClaw 多任务协作</h3>
            <p>在本地接入飞书、搜索和浏览器工具，让子 Agent 并行处理互不依赖的调研和编码任务，由我核对汇总结果。</p>
          </article>
        </Section>

        <Section title="技术与教育">
          <p>TypeScript、React、Next.js、Node.js、NestJS、Python、PostgreSQL、MySQL、Redis、Docker、Google Cloud Run</p>
          <p>广州华南商贸职业学院 · 计算机及应用 · 大专 · 2016 — 2019</p>
        </Section>
      </div>
    </main>
  )
}
