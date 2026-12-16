import { Fragment, type ReactNode } from "react"
import { ArrowDown, ArrowDownUp, ArrowLeftRight, ArrowRight, Blocks, Braces, Clapperboard, Film, Layers3, Repeat2, Workflow } from "lucide-react"
import styles from "./Diagrams.module.css"

function Node({ name, detail, tone }: { name: string; detail: string; tone?: "ink" | "rust" | "sage" }) {
  return <div className={styles.node} data-tone={tone}><b>{name}</b><span>{detail}</span></div>
}

function Connector({ children, both }: { children: ReactNode; both?: boolean }) {
  const Icon = both ? ArrowDownUp : ArrowDown
  return <div className={styles.connector}><Icon size={16} aria-hidden="true" />{children}</div>
}

function Lane({ children }: { children: ReactNode }) {
  return <div className={styles.lane}>{children}</div>
}

function Path({ steps }: { steps: string[] }) {
  return (
    <div className={styles.path}>
      {steps.map((step, index) => (
        <Fragment key={step}>
          {index > 0 && <ArrowRight aria-hidden="true" size={15} />}
          <span>{step}</span>
        </Fragment>
      ))}
    </div>
  )
}

export function ScriptGraph() {
  return (
    <figure className={styles.board}>
      <figcaption><Workflow size={17} />剧本工作台<span>Agent Harness</span></figcaption>
      <Lane>
        <Node name="阅读感知" detail="当前分集 / 人物 · 版本" />
        <Node name="文本资产" detail="材料 ID · 原文哈希" />
        <Node name="对话记忆" detail="消息预览 · 大纲 · 事实索引" />
      </Lane>
      <Connector>组装上下文 · 按需预读正文</Connector>
      <div className={styles.runtime}>
        <Node name="模型适配器" detail="streamFn · AbortSignal" tone="sage" />
        <ArrowLeftRight size={21} aria-hidden="true" />
        <Node name="Agent Loop" detail="pi-agent-core" tone="ink" />
        <ArrowLeftRight size={21} aria-hidden="true" />
        <Node name="工具适配器" detail="校验 · 执行 · 结果回填" tone="sage" />
      </div>
      <Connector>原句定位 · 版本校验</Connector>
      <Lane>
        <Node name="多处命中" detail="补读前后文 · 重新定位" tone="rust" />
        <Node name="唯一命中" detail="区间 Patch · 提交新版本" tone="sage" />
        <Node name="版本冲突" detail="拒绝覆盖 · 重读新版本" tone="rust" />
      </Lane>
      <div className={styles.note}><Repeat2 size={16} />工具结果回到下一轮推理<span>无进展　3 轮提醒 / 5 轮停止</span></div>
    </figure>
  )
}

const mappings = [
  ["工具调用", "函数定义", "tools · tool_choice", "call_id"],
  ["图像", "count · 参考图", "n · image_url", "url / b64_json"],
  ["视频", "提示词 · 素材", "提交 · 轮询 task_id", "MP4"],
]

export function ProtocolGraph() {
  return (
    <figure className={styles.board}>
      <figcaption><Braces size={17} />OpenAI 兼容协议<span>自研模型中转</span></figcaption>
      <Path steps={["统一模型 ID", "通道筛选", "上游模型 ID", "协议适配"]} />
      <Connector>按通道能力选择 Responses 的转发方式</Connector>
      <div className={styles.routes}>
        <Node name="原生 Responses" detail="直接转发请求与事件" />
        <Node name="Chat Completions" detail="按调用索引重组参数分片" />
      </div>
      <Connector>统一返回 Responses 事件流</Connector>
      <Node name="应用侧消费" detail="核对 item_id 后拼接工具参数" tone="sage" />
      <div className={styles.mappings}>
        <div aria-hidden="true"><b>接口</b><span>请求字段</span><span>上游适配</span><span>响应</span></div>
        {mappings.map(([name, ...fields]) => (
          <div key={name}>
            <b>{name}</b>
            {fields.map((field, i) => <span key={field}>{i > 0 && <ArrowRight aria-hidden="true" size={15} />}{field}</span>)}
          </div>
        ))}
      </div>
      <div className={styles.note}><Repeat2 size={16} />原生流缺少结束事件<span>输出完整且可回查时，凭响应 ID 核验终态</span></div>
    </figure>
  )
}

export function SubmissionGraph() {
  return (
    <figure className={styles.board}>
      <figcaption><Layers3 size={17} />飞书工作台<span>PostgreSQL · Worker</span></figcaption>
      <Path steps={["企业身份", "请求去重", "额度预扣", "并发派发"]} />
      <Connector>重启后逐项核对上游受理状态</Connector>
      <Lane>
        <Node name="未提交" detail="继续派发待执行项" />
        <Node name="已受理" detail="按原任务编号续查" tone="sage" />
        <Node name="受理不明" detail="无法去重时禁止重发" tone="rust" />
      </Lane>
      <div className={styles.note}><Repeat2 size={16} />按用户加事务锁<span>已用额度 + 在途预扣 + 本次预估 ≤ 模型周额度</span></div>
    </figure>
  )
}

export function EditorGraph() {
  return (
    <figure className={styles.board}>
      <figcaption><Clapperboard size={17} />编辑器架构<span>React · TypeScript</span></figcaption>
      <Path steps={["文档与资源", "图层解析", "组件工厂", "场景与图层"]} />
      <Connector>按素材类型实例化</Connector>
      <div className={styles.store}>
        <Layers3 size={21} /><b>MobX 场景模型</b><span>片段起止时间 · 图层位置 · 字幕 · 音轨</span>
      </div>
      <div className={styles.bus} aria-hidden="true">
        <span>↓ 订阅</span><span>↕ 更新</span><span>↕ 回放</span>
      </div>
      <div className={styles.columns}>
        <div>
          <h3>视图渲染</h3>
          <p>React observer</p>
          <p>文本 / 贴图 / 背景策略</p>
          <p>DOM 画布</p>
          <b>时间线与播放器联动</b>
        </div>
        <div>
          <h3>交互控制</h3>
          <p>拖动 / 旋转 / 缩放</p>
          <p>坐标换算 Δ / zoom</p>
          <p>锚点计算 · 对齐辅助线</p>
          <b>更新图层属性</b>
        </div>
        <div>
          <h3>操作历史</h3>
          <p>图层 ID · 初始快照</p>
          <p>装饰器合并连续操作</p>
          <p>正逆命令 · 双向链表</p>
          <b>撤销 / 重做 · 100 步</b>
        </div>
      </div>
      <Connector both>场景序列化 · WebSocket 回执</Connector>
      <Lane>
        <Node name="文档同步" detail="500 ms 防抖 · 场景与主题" />
        <Node name="视频预览" detail="任务 ID → URL → 播放器" />
        <Node name="服务端合成" detail="素材校验 → 分辨率 → 导出" />
      </Lane>
      <div className={styles.note}><Blocks size={16} />私有 npm 包<span>UI 组件 · 媒体工具 · GSAP 动画 · 类型定义</span></div>
    </figure>
  )
}

export function VideoGraph() {
  return (
    <figure className={styles.board}>
      <figcaption><Film size={17} />参考视频复刻<span>ffprobe · FFmpeg</span></figcaption>
      <Lane>
        <Node name="保留原片" detail="运镜 · 动作节奏 · 特效" tone="sage" />
        <Node name="替换模特" detail="目标模特三视图" tone="rust" />
        <Node name="替换场景" detail="目标环境参考图" tone="rust" />
      </Lane>
      <Connector>按镜头绑定参考片段与图片</Connector>
      <Path steps={["批量生成", "补帧", "超分辨率", "混音压制"]} />
    </figure>
  )
}
