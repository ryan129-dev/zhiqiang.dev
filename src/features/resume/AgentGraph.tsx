"use client"

import { useState } from "react"
import { CodeXml, GitFork, Images, Layers3, Search, Workflow } from "lucide-react"
import styles from "./Graph.module.css"

const branches = [
  { key: "pm", label: "产品经理", tool: "调研 · 飞书文档", result: "调研文档", Icon: Search },
  { key: "designer", label: "设计师", tool: "提示词 · 文生图", result: "设计图稿", Icon: Images },
  { key: "engineer", label: "开发工程师", tool: "Claude Code CLI", result: "代码差异", Icon: CodeXml },
]

function Wires({ incoming, active }: { incoming?: boolean; active: string }) {
  // 同一组接点，窄屏下旋转连线，节点仍然正向排版。
  return (
    <div aria-hidden="true" className={styles.wires}>
      <svg viewBox="0 0 100 300" preserveAspectRatio="none" data-out={!incoming}>
        {branches.map(({ key }, index) => {
          const y = 50 + index * 100
          const path = `M0 150 C52 150 48 ${y} 100 ${y}`
          return (
            <g key={key} data-lit={active === "all" || active === key}>
              <path d={path} />
              <path d={path} pathLength="100" className={styles.packet} />
            </g>
          )
        })}
      </svg>
    </div>
  )
}

export function AgentGraph() {
  const [active, setActive] = useState("all")
  const result = branches.find(option => option.key === active)?.result ?? "结果汇总"
  return (
    <figure className={styles.panel} aria-label="OpenClaw 按岗位分配 Agent 与汇总结果">
      <figcaption>
        <span><GitFork size={16} aria-hidden="true" />按岗位协作</span>
        <div role="group" aria-label="突出显示岗位">
          {[{ key: "all", label: "全部" }, ...branches].map(option => (
            <button key={option.key} aria-pressed={active === option.key} type="button"
              onClick={() => setActive(option.key)}>{option.label}</button>
          ))}
        </div>
      </figcaption>
      <div className={styles.graph}>
        <div className={styles.end}>
          <Workflow aria-hidden="true" />
          <span>主 Agent<small>Sonnet · 调度</small></span>
        </div>
        <Wires incoming active={active} />
        <div className={styles.branches}>
          {branches.map(({ key, label, tool, Icon }) => (
            <div key={key} data-lit={active === "all" || active === key}>
              <Icon aria-hidden="true" /><span>{label} <em>Agent</em><small>{tool}</small></span>
            </div>
          ))}
        </div>
        <Wires active={active} />
        <div className={styles.end}>
          <Layers3 aria-hidden="true" />
          <span role="status"><span className={styles.live}>{result}</span><span className={styles.printResult}>结果汇总</span><small>主 Agent</small></span>
        </div>
      </div>
    </figure>
  )
}
