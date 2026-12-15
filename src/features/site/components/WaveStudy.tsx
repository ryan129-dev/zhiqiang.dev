"use client"

import { useEffect, useRef, useState } from "react"
import { Pause, Play } from "lucide-react"
import styles from "./WaveStudy.module.css"

const fps = 24
const frames = fps * 12
const tau = 2 * Math.PI

function timecode(frame: number) {
  return [0, 0, Math.floor(frame / fps), frame % fps].map(n => String(n).padStart(2, "0")).join(":")
}

// A stack of contour lines, sampled at the selected frame so scrubbing is reversible.
function draw(ctx: CanvasRenderingContext2D, frame: number) {
  const t = tau * frame / frames
  const scale = ctx.canvas.width / 560
  ctx.setTransform(scale, 0, 0, scale, 0, 0)
  ctx.clearRect(0, 0, 560, 252)
  ctx.lineWidth = 1
  ctx.strokeStyle = "#b2bcae"
  for (const x of [9, 551]) {
    for (const y of [13, 239]) {
      ctx.beginPath()
      ctx.moveTo(x - 4, y)
      ctx.lineTo(x + 4, y)
      ctx.moveTo(x, y - 4)
      ctx.lineTo(x, y + 4)
      ctx.stroke()
    }
  }
  ctx.beginPath()
  ctx.arc(405 + 36 * Math.sin(t), 59 + 15 * Math.cos(t), 29, 0, tau)
  ctx.fillStyle = "#d87b50"
  ctx.fill()

  for (let row = 0; row <= 38; row++) {
    const z = row / 38
    const line = new Path2D()
    for (let i = 0; i <= 170; i++) {
      const u = i / 170
      const x = 27 + 506 * u
      const wave = 0.52 + 0.35 * Math.sin(10 * u - 3.8 * z + t) + 0.16 * Math.sin(17 * u + 3.8 * z - t)
      const peak = 0.5 + 0.5 * Math.sin(4.6 * z + 2.2 * u + Math.cos(t))
      const y = 128 + 98 * z + 5 * Math.cos(6 * u + 3 * z) -
        Math.sin(Math.PI * u) * (wave * (30 + 92 * peak) + 11 * Math.sin(6 * u - 7 * z + t))
      line.lineTo(x, y)
    }
    const mask = new Path2D()
    mask.addPath(line)
    mask.lineTo(533, 250)
    mask.lineTo(27, 250)
    ctx.fillStyle = "#f7f6f2"
    ctx.fill(mask)
    ctx.strokeStyle = `rgba(31,78,55,${.43 + .46 * z})`
    ctx.stroke(line)
  }
}

export function WaveStudy() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const tracker = useRef<HTMLInputElement>(null)
  const clock = useRef<HTMLSpanElement>(null)
  const position = useRef(0)
  const [playing, setPlaying] = useState<boolean | null>(null)

  useEffect(() => {
    const surface = canvas.current
    const range = tracker.current
    const label = clock.current
    const ctx = surface?.getContext("2d")
    if (!surface || !ctx || !range || !label) return

    let raf = 0
    let visible = false
    let start = performance.now() - position.current * 1000 / fps
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
    const paint = (frame: number) => {
      position.current = frame
      draw(ctx, frame)
      range.value = String(frame)
      range.setAttribute("aria-valuetext", `第 ${frame + 1} 帧`)
      label.textContent = timecode(frame)
    }
    function tick(now: number) {
      const frame = Math.max(0, Math.floor((now - start) * fps / 1000)) % frames
      if (frame !== position.current) paint(frame)
      raf = requestAnimationFrame(tick)
    }
    function sync() {
      cancelAnimationFrame(raf)
      if (visible && !document.hidden && (playing ?? !reduced.matches)) {
        start = performance.now() - position.current * 1000 / fps
        raf = requestAnimationFrame(tick)
      }
    }
    const observer = new IntersectionObserver(entries => {
      visible = entries[0].isIntersecting
      sync()
    })
    const seek = () => {
      cancelAnimationFrame(raf)
      setPlaying(false)
      paint(Number(range.value))
    }
    const onPreference = () => setPlaying(!reduced.matches)
    if (playing === null) onPreference()
    paint(position.current)
    observer.observe(surface)
    range.addEventListener("input", seek)
    reduced.addEventListener("change", onPreference)
    document.addEventListener("visibilitychange", sync)
    return () => {
      cancelAnimationFrame(raf)
      range.removeEventListener("input", seek)
      reduced.removeEventListener("change", onPreference)
      document.removeEventListener("visibilitychange", sync)
      observer.disconnect()
    }
  }, [playing])

  return (
    <figure className={styles.study} aria-label="可逐帧拖动的波浪动画">
      <canvas width="1120" height="504" ref={canvas} aria-hidden="true" />
      <figcaption>
        <button type="button" onClick={() => setPlaying(!playing)} aria-label={playing ? "暂停动画" : "播放动画"}>
          {playing ? <Pause size={15} fill="currentColor" /> : <Play size={15} fill="currentColor" />}
        </button>
        <input ref={tracker} type="range" min={0} max={frames - 1} defaultValue="0" aria-label="拖动时间轴预览动画" />
        <span ref={clock} aria-hidden="true">{timecode(0)}</span>
      </figcaption>
    </figure>
  )
}
