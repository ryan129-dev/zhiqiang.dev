// 静景只绘制一次，播放和拖动都用同一个时间位置重绘船、水纹和飞鸟。
type Context = CanvasRenderingContext2D
const W = 740
const H = 364
const paper = "#faf9f6"
const tau = 2 * Math.PI

function randomSource() {
  let seed = 538
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed / 4294967296
  }
}

function hill(ctx: Context, random: () => number, profile: number[], bottom: number, color: string, mist: number, trees: number) {
  // 在远近不同的山脊上多次细分，保留岩壁边缘的不规则笔触。
  let points = profile
  for (let pass = 0; pass < 7; pass++) {
    const next = [points[0]]
    for (let i = 1; i < points.length; i++)
      next.push((points[i - 1] + points[i]) / 2 + (random() - .5) * 25 * Math.pow(.57, pass), points[i])
    points = next
  }
  const delta = W / (points.length - 1)
  ctx.save()
  ctx.beginPath()
  ctx.moveTo(0, bottom)
  points.forEach((v, i) => ctx.lineTo(i * delta, Math.min(bottom, v)))
  ctx.lineTo(W, bottom)
  ctx.closePath()
  const gradient = ctx.createLinearGradient(0, Math.min(...points), 0, bottom)
  gradient.addColorStop(0, color)
  gradient.addColorStop(.5, color)
  gradient.addColorStop(1, mist ? paper : color)
  ctx.fillStyle = gradient
  ctx.fill()
  if (trees) {
    ctx.fillStyle = color
    for (let i = 0; i < points.length; i += 2) {
      const x = i * delta
      const y = points[i]
      if (y >= bottom - 3) continue
      const size = (1 + random() ** 3 * trees) * Math.min(1, (bottom - y) / 12)
      ctx.globalAlpha = .5 + random() * .5
      ctx.beginPath()
      ctx.moveTo(x, y - size)
      for (let j = 1; j <= 8; j++) ctx.lineTo(x + random() * size * .03 * j, y - size + (size + 1) * j / 8)
      for (let j = 8; j > 0; j--) ctx.lineTo(x - random() * size * .03 * j, y - size + (size + 1) * j / 8)
      ctx.fill()
    }
  }
  ctx.clip()
  // 山谷里层叠的雾气
  for (let i = 0; i < 45; i++) {
    const x = random() * W
    const y = bottom - random() * (mist || 12)
    ctx.save()
    ctx.translate(x, y)
    ctx.scale(1, .17)
    const fog = ctx.createRadialGradient(0, 0, 0, 0, 0, 110)
    fog.addColorStop(0, mist ? "rgba(250,249,246,.22)" : "rgba(250,249,246,.035)")
    fog.addColorStop(1, "rgba(250,249,246,0)")
    ctx.fillStyle = fog
    ctx.fillRect(-110, -110, 220, 220)
    ctx.restore()
  }
  ctx.restore()
}

// 用每条岸线上方的像素生成倒影，按水纹错开并逐渐淡出。
function reflect(ctx: Context, y: number, depth: number, random: () => number) {
  ctx.save()
  for (let i = 0; i < depth; i++) {
    ctx.globalAlpha = (.7 - i * .7 / depth) * (.68 + random() * .32)
    const shift = (random() - .5) * (2 + i * .9)
    ctx.drawImage(ctx.canvas, 0, (y - i - 1) * 2, W * 2, 2, shift, y + i, W, 1)
  }
  ctx.restore()
}

function scenery(ctx: Context) {
  const random = randomSource()
  ctx.fillStyle = paper
  ctx.fillRect(0, 0, W, H)
  const sun = ctx.createLinearGradient(0, 39, 0, 138)
  sun.addColorStop(0, "#e9502c")
  sun.addColorStop(.95, "#f79769")
  ctx.fillStyle = sun
  ctx.beginPath()
  ctx.arc(438, 99, 55, 0, tau)
  ctx.fill()
  for (let i = 0; i < 24; i++) {
    ctx.fillStyle = "rgba(250,249,246,.2)"
    ctx.fillRect(353 + random() * 103, 102 + random() * 53, 80 * random(), random() * 4)
  }
  hill(ctx, random, [180,162,144,107,120,128,94,77,98,106,133,129,104,124,99,110,149,135,156], 210, "#c1c7c2", 90, 0)
  hill(ctx, random, [210,170,156,171,124,157,136,121,153,149,164,148,156,147,91,68,92,80,62], 231, "#929e9b", 92, 0)
  hill(ctx, random, [151,135,98,117,159,148,162,176,192,202,193,179,164,135,150,114,113,87,86], 250, "#677b79", 65, 0)
  hill(ctx, random, [214,176,156,153,187,170,184,197,214,223,245,224,202,180,169,157,135,140,100], 254, "#40565a", 36, 4)
  const water = ctx.createLinearGradient(0, 246, 0, H)
  water.addColorStop(0, "#e3e6df")
  water.addColorStop(.35, "#f5f2e9")
  water.addColorStop(1, paper)
  ctx.fillStyle = water
  ctx.fillRect(0, 248, W, H - 248)
  ctx.fillStyle = "#556764"
  for (let i = 0; i < 960; i++) {
    ctx.globalAlpha = random() * .17
    ctx.fillRect(random() * W, 248 + random() * 98, 1 + random() * 24, random() * .9)
  }
  ctx.globalAlpha = 1
  hill(ctx, random, [161,185,190,183,211,221,227,246,263,285,316,288,249,231,212,210,199,163,157], 265, "#2a4141", 0, 13)
  reflect(ctx, 265, 18, random)
  hill(ctx, random, [206,220,226,248,256,271,283,290,302,326,334,300,288,260,248,234,212,206,192], 281, "#1b3130", 0, 19)
  reflect(ctx, 281, 25, random)
  hill(ctx, random, [254,257,280,276,284,306,333,369,391,395,369,364,339,321,303,294,284,260,257], 334, "#152725", 0, 29)
  reflect(ctx, 334, 22, random)
  // 将细颗粒印在静景上，避免动画时纹理闪烁。
  const image = ctx.getImageData(0, 0, ctx.canvas.width, ctx.canvas.height)
  for (let i = 0; i < image.data.length; i += 4) {
    const grain = (random() - .5) * (image.data[i + 1] > 242 ? 4 : 32)
    for (let k = i; k < i + 3; k++) image.data[k] += grain
  }
  ctx.putImageData(image, 0, 0)
}

function skiff(ctx: Context, x: number, y: number) {
  ctx.save()
  ctx.translate(x, y)
  ctx.fillStyle = "#172522"
  ctx.beginPath()
  ctx.moveTo(-28,-5)
  ctx.quadraticCurveTo(-6,0,29,-6)
  ctx.lineTo(20,0)
  ctx.lineTo(-20,0)
  ctx.fill()
  ctx.beginPath()
  ctx.arc(4,-13,2.3,0,tau)
  ctx.fill()
  ctx.fillStyle = "#dc4925"
  ctx.beginPath()
  ctx.moveTo(3,-12)
  ctx.lineTo(8,-10)
  ctx.lineTo(9,-3)
  ctx.lineTo(-4,-3)
  ctx.fill()
  ctx.strokeStyle = "#253332"
  ctx.lineWidth = 1
  ctx.beginPath()
  ctx.moveTo(2,-9)
  ctx.lineTo(-18,3)
  ctx.moveTo(-7,2)
  ctx.lineTo(-38,2)
  ctx.stroke()
  ctx.restore()
}

export function makeLandscape(canvas: HTMLCanvasElement) {
  const base = document.createElement("canvas")
  base.width = canvas.width = W * 2
  base.height = canvas.height = H * 2
  const still = base.getContext("2d")
  const ctx = canvas.getContext("2d")
  if (!still || !ctx) return
  still.scale(2, 2)
  scenery(still)
  ctx.scale(2, 2)
  return (t: number) => {
    ctx.drawImage(base, 0, 0, W, H)
    const phase = t * tau
    for (let i = 0; i < 84; i++) {
      const y = i * .88
      const x = 430 + (4 + y * .32) * Math.sin(i * 153 + phase) + Math.sin(phase * 2 + i) * 8
      ctx.fillStyle = i % 3 ? "rgba(246,143,75,.34)" : "#fffaf0"
      ctx.fillRect(x, 249 + y, 8 + Math.sin(i * 123 + phase) * 6, 1.1)
    }
    skiff(ctx, 356 + 43 * Math.sin(phase - 1), 288 + .75 * Math.sin(phase * 4))
    ctx.strokeStyle = "#162725"
    ctx.lineCap = "round"
    for (let i = 0; i < 9; i++) {
      const a = i * 543.2
      const x = 90 + ((t + i * .039) % 1) * 586
      const y = 82 + Math.sin(a) * 22 - 28 * Math.sin((x - 90) / 586 * Math.PI) + Math.cos(phase * 3 + a) * 5
      const wing = 3.5 + Math.sin(a) * 1.6
      const lift = (.2 + Math.sin(phase * 15 + a) * .65) * wing
      ctx.lineWidth = .7 + wing * .13
      ctx.globalAlpha = Math.min(1,(x - 90) / 50, (676 - x) / 50)
      ctx.beginPath()
      ctx.moveTo(x - wing,y - lift)
      ctx.quadraticCurveTo(x - wing * .4, y - 1.3, x, y + 1)
      ctx.quadraticCurveTo(x + wing * .3, y - 1.3, x + wing, y - lift - .8)
      ctx.stroke()
    }
    ctx.globalAlpha = 1
  }
}
