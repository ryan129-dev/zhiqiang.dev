"use client"

import { useEffect, useRef, useState } from "react"
import { Pause, Play } from "lucide-react"
import { makeLandscape } from "./InkLake"
import styles from "./WaveStudy.module.css"

const fps = 24
const frames = 24 * fps

function timecode(frame: number) {
  return [0, Math.floor(frame / fps), frame % fps].map(n => String(n).padStart(2, "0")).join(":")
}

export function WaveStudy() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const tracker = useRef<HTMLInputElement>(null)
  const clock = useRef<HTMLSpanElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const surface = canvas.current
    const range = tracker.current
    const label = clock.current
    const button = toggle.current
    if (!surface || !range || !label || !button) return
    const draw = makeLandscape(surface)
    if (!draw) return
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
    let active = !reduced.matches
    let raf = 0
    let visible = false
    let start = 0
    let position = 0
    const paint = (frame: number) => {
      position = frame
      draw((frame / frames + .16) % 1)
      range.value = String(frame)
      range.setAttribute("aria-valuetext", `第 ${frame + 1} 帧`)
      label.textContent = timecode(frame)
    }
    function tick(now: number) {
      const frame = Math.max(0, Math.floor((now - start) * fps / 1000)) % frames
      if (frame !== position) paint(frame)
      raf = requestAnimationFrame(tick)
    }
    function sync() {
      setPlaying(active)
      cancelAnimationFrame(raf)
      if (visible && !document.hidden && active) {
        start = performance.now() - position * 1000 / fps
        raf = requestAnimationFrame(tick)
      }
    }
    const observer = new IntersectionObserver(entries => {
      visible = entries[0].isIntersecting
      sync()
    })
    const seek = () => {
      active = false
      paint(Number(range.value))
      sync()
    }
    const play = () => { active = !active; sync() }
    const onPreference = () => { active = !reduced.matches; sync() }
    paint(position)
    observer.observe(surface)
    button.addEventListener("click", play)
    range.addEventListener("input", seek)
    reduced.addEventListener("change", onPreference)
    document.addEventListener("visibilitychange", sync)
    return () => {
      cancelAnimationFrame(raf)
      observer.disconnect()
      button.removeEventListener("click", play)
      range.removeEventListener("input", seek)
      reduced.removeEventListener("change", onPreference)
      document.removeEventListener("visibilitychange", sync)
    }
  }, [])

  return (
    <figure className={styles.study} aria-label="山水动画，24 帧每秒，可拖动预览">
      <canvas width="1480" height="728" ref={canvas} aria-hidden="true" />
      <figcaption>
        <button ref={toggle} type="button" aria-label={playing ? "暂停动画" : "播放动画"}>
          {playing ? <Pause size={14} fill="currentColor" /> : <Play size={14} fill="currentColor" />}
        </button>
        <span ref={clock} aria-hidden="true">{timecode(0)}</span>
        <input ref={tracker} type="range" min={0} max={frames - 1} defaultValue="0" aria-label="拖动时间轴预览动画" />
        <span aria-hidden="true">24 FPS</span>
      </figcaption>
    </figure>
  )
}
