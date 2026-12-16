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
    title: "剧本创作 Agent",
    text: "负责剧本工作台和 Agent 运行时的全栈开发，将 AI 改写与稿件保存分开。编剧可以逐句对比改动、恢复旧稿。长篇剧本按集保存，中断后从未完成的那一集续写。",
  },
  {
    target: "openclaw",
    title: "Multi-Agent 协作与 AI 原生研发",
    text: "基于 OpenClaw 搭建按岗位分工的多智能体系统。主 Agent 拆解任务，产品、设计、研发 Agent 各自调用专属工具。研发 Agent 调度 Claude Code CLI，按 Spec 核验代码变更。",
  },
  {
    target: "gateway",
    title: "多模态模型网关",
    text: "对接自研网关，让应用通过一套接口调用不同厂商的文本、图像和视频模型。负责转换请求格式、还原流式结果，并处理连接中断，降低重复提交带来的计费风险。",
  },
  {
    target: "materials",
    title: "企业 AIGC 素材平台",
    text: "用 React 和 FastAPI 开发素材工作台，支持文字、图片和视频生成。设计师能把成品关联到业务需求，复用原参数继续创作。后端按员工和模型管理额度，拦截重复请求，支持任务中断后恢复。",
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
]
