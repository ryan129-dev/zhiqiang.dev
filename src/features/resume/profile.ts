export const experience = [
  ["创量广告", "AI 应用全栈研发", "2026.04 入职", "script-agent"],
  ["OneVertical.ai", "全栈 Agent 开发工程师", "2024.12 — 2026.03", "openclaw"],
  ["深圳市闪剪智能科技有限公司", "前端开发工程师 · 技术委员会成员", "2022.03 — 2024.12", "editor"],
]

export const stack = [
  ["Agent", "pi-agent-core · pi-ai · TypeBox · MCP · Claude Code · OpenClaw"],
  ["前端", "TypeScript · React · Next.js · Vite · MobX · TanStack Query · GSAP"],
  ["服务端", "Node.js · NestJS · Fastify · Python · FastAPI · BullMQ · SSE · WebSocket"],
  ["数据与部署", "MySQL · PostgreSQL · SQLite · Redis · Prisma · Docker · Google Cloud Run"],
  ["音视频", "FFmpeg · ffprobe · WebAssembly · VideoToolbox · Metal"],
]

export const focus = "Agent Engineering · Multimodal AI · Creative Tools"

export const strengths = [
  {
    target: "script-agent",
    title: "Agent Harness 与运行时架构设计",
    text: "负责长篇剧本 Agent 的全栈研发。基于 pi-agent-core 将模型推理与稿件写入分离，用选区、版本和内容哈希约束每次修改。百集续写测试从第 74 集恢复至第 100 集，前 73 集原稿保持不变。",
  },
  {
    target: "openclaw",
    title: "Multi-Agent 协作与 AI 原生研发",
    text: "基于 OpenClaw 搭建按岗位分工的多智能体系统。主 Agent 拆解任务，产品、设计、研发 Agent 各自调用专属工具。研发 Agent 调度 Claude Code CLI，按 Spec 核验代码变更。",
  },
  {
    target: "gateway",
    title: "异构模型接入与 AI 服务可靠性设计",
    text: "对接自研多模态网关，适配 OpenAI 工具调用和 SSE 事件。内部投递超时，确认队列中缺少任务后按原 ID 重投。外部计费请求受理不明且无法去重时，暂停重发。",
  },
  {
    target: "pipeline",
    title: "多模态视频理解与自动化 Pipeline",
    text: "在 OneVertical.ai 用 Gemini 分析 187 条参考视频，将提示词反推与批量生成串成自动化流程。个人项目中独立开发视频复刻工具，按镜头替换模特与场景，支持补帧、超分和同步对比。",
  },
  {
    target: "editor",
    title: "Web 多轨视频编辑器架构与自研基建",
    text: "主导闪剪编辑器架构设计，用 MobX 统一时间线与播放器的场景状态。将一次拖动的连续更新合并为一步撤销。自研组件库被 9 个应用直接引用。",
  },
  {
    target: "publishing",
    title: "全栈产品独立交付",
    text: "独立完成多语言运营后台的产品设计、数据建模、前后端开发与部署。用区块模板驱动页面渲染，以 HTML 快照隔离草稿与线上版本，支撑 26 种模板、7 种语言和 10 多个落地页。",
  },
]
