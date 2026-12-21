"use client"

import { useEffect, useRef } from "react"

/**
 * Dot fields drawn on a 2D canvas.
 *
 * Every variant is a set of points in a simple 3D scene, projected and drawn
 * as small squares. Silver dots are the model's behaviour; signal-red dots are
 * the places where it fails. Only the hero animates; card art and the footer
 * are drawn once per resize.
 */

export type FieldVariant = "horizon" | "terrain" | "wave" | "rings" | "grid"

type Props = {
  variant: FieldVariant
  animate?: boolean
  className?: string
}

type RGB = readonly [number, number, number]
const SILVER: RGB = [214, 220, 230]
const SIGNAL: RGB = [242, 56, 46]
const GREY: RGB = [128, 128, 128]
const LEVELS = 12

type Plot = (x: number, y: number, size: number, alpha: number, red?: boolean) => void

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v))
const smooth = (a: number, b: number, v: number) => {
  const t = clamp((v - a) / (b - a), 0, 1)
  return t * t * (3 - 2 * t)
}
const hash = (i: number, j: number) => {
  const s = Math.sin(i * 127.1 + j * 311.7) * 43758.5453
  return s - Math.floor(s)
}

/**
 * A curved plane seen from just above, rolled so its far edge rises to the right.
 * Built in camera space with spacing that grows with depth, so the dots stay
 * evenly dense on screen from the near edge to the horizon.
 */
function horizon(
  plot: Plot,
  w: number,
  h: number,
  t: number,
  withSignal: boolean,
  { lift, bend }: { lift: number; bend: number },
) {
  const f = w * 0.5
  const cx = w * 0.5
  const cy = h * lift
  const roll = -0.1
  const cr = Math.cos(roll)
  const sr = Math.sin(roll)
  const camH = 1
  const zFar = 40

  for (let j = 0, z = 0.8; z < zFar; j++, z += 0.016 + 0.026 * z) {
    const dx = (z < 3 ? 0.05 : 0.022) + 0.0105 * z
    const half = 1.4 * z + 2
    const depth = clamp((z - 0.8) / 30, 0, 1)
    const rowAlpha = (0.07 + 0.93 * smooth(0, 0.45, depth)) * (1 - smooth(0.82, 1, z / zFar))
    const size = clamp(2.2 / Math.sqrt(z), 0.75, 1.9)

    for (let i = Math.ceil(-half / dx); i * dx <= half; i++) {
      const x = i * dx
      let y =
        -camH +
        0.22 * Math.sin(x * 0.3 + t * 0.32) * Math.cos(z * 0.16 - t * 0.21) +
        0.07 * Math.sin((x - z) * 0.55 + t * 0.5)
      y -= ((x + 8) * (x + 8) * 0.3 + z * z) * bend

      const px = (f * x) / z
      const py = (-f * y) / z
      const sx = cx + px * cr - py * sr
      const sy = cy + px * sr + py * cr
      if (sx < -3 || sx > w + 3 || sy < -3 || sy > h + 3) continue

      const a = rowAlpha * smooth(0, w * 0.03, sx) * smooth(0, h * 0.25, h - sy)
      if (a < 0.05) continue

      let red = false
      if (withSignal && (i & 1) === 0) {
        const hot = Math.max(0, Math.sin(x * 0.2 + 1.1 + t * 0.05) * Math.sin(z * 0.16 - 0.6))
        red = hash(i, j) < 0.03 + 0.16 * hot * hot
      }
      plot(sx, sy, red ? size + 0.4 : size, red ? Math.min(1, a * 1.5 + 0.15) : a, red)
    }
  }
}

/** A twisting ribbon of dotted lines. */
function wave(plot: Plot, w: number, h: number) {
  const lines = 36
  const samples = Math.round(w / 3.2)
  const fw = Math.min(w * 0.9, h * 2.6)
  const ox = w * 0.62
  const oy = h * 0.52
  for (let l = 0; l < lines; l++) {
    const s = (l / (lines - 1)) * 2 - 1
    const red = l === 11 || l === 26
    for (let k = 0; k < samples; k++) {
      if (red && k % 3 !== 0) continue
      const u = k / (samples - 1)
      const x = -1.35 + u * 2.9
      const theta = 1.35 * x + 0.5
      const py = 0.3 * Math.sin(2.1 * x + 0.3) + s * 0.3 * Math.cos(theta)
      const pz = 3.1 + s * 0.3 * Math.sin(theta) + 0.25 * Math.cos(1.4 * x)
      const sx = ox + (x / pz) * fw * 1.6
      const sy = oy - (py / pz) * fw * 1.6
      if (sx < 0 || sx > w || sy < 0 || sy > h) continue
      const near = clamp((3.6 - pz) / 1.1, 0, 1)
      const a = (0.25 + 0.75 * near) * smooth(0, 0.12, u) * (1 - smooth(0.9, 1, u))
      plot(sx, sy, 1.3, red ? a * 0.95 : a * 0.8, red)
    }
  }
}

/** Concentric rings on a tilted plane; the innermost are the failure. */
function rings(plot: Plot, w: number, h: number) {
  const cx = w * 0.72
  const cy = h * 0.6
  const tilt = -0.12
  const ct = Math.cos(tilt)
  const st = Math.sin(tilt)
  const step = Math.max(9, h * 0.055)
  for (let r = 1; r <= 34; r++) {
    const R = r * step
    const n = Math.floor((Math.PI * 2 * R) / 5)
    const red = r <= 3 || r === 9
    const a = 0.9 * (1 - smooth(6, 34, r)) + 0.12
    for (let k = 0; k < n; k++) {
      if (red && k % 2 === 1) continue
      const ang = (k / n) * Math.PI * 2
      const ex = Math.cos(ang) * R
      const ey = Math.sin(ang) * R * 0.42
      const sx = cx + ex * ct - ey * st
      const sy = cy + ex * st + ey * ct
      if (sx < 0 || sx > w || sy < 0 || sy > h) continue
      plot(sx, sy, 1.2, red ? 0.95 : a * 0.7, red)
    }
  }
}

/** A dotted floor grid running to a vanishing point. */
function grid(plot: Plot, w: number, h: number) {
  const vx = w * 0.66
  const vy = h * 0.2
  const span = Math.max(w, h) * 0.11
  for (let k = -16; k <= 16; k++) {
    const bx = vx + k * span
    const by = h * 1.08
    const red = k === 3
    const n = 90
    for (let m = 1; m <= n; m++) {
      if (red && m % 2 === 1) continue
      const u = (m / n) ** 1.8
      const sx = vx + (bx - vx) * u
      const sy = vy + (by - vy) * u
      if (sx < 0 || sx > w || sy < 0 || sy > h) continue
      const a = 0.15 + 0.7 * smooth(0, 0.6, u)
      plot(sx, sy, 1.1, red ? 0.9 : a * 0.6, red)
    }
  }
  for (let m = 1; m <= 14; m++) {
    const u = (m / 14) ** 2
    const sy = vy + (h * 1.08 - vy) * u
    if (sy > h) break
    const half = 16 * span * u
    const red = m === 9
    const dots = Math.max(12, Math.floor((2 * half) / 6))
    for (let k = 0; k <= dots; k++) {
      if (red && k % 2 === 1) continue
      const sx = vx - half + (2 * half * k) / dots
      if (sx < 0 || sx > w) continue
      const a = 0.12 + 0.6 * u
      plot(sx, sy, 1.1, red ? 0.9 : a * 0.6, red)
    }
  }
}

export function DotField({ variant, animate = false, className }: Props) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const moving = animate && !reduced
    let w = 0
    let h = 0
    let frame = 0
    let visible = true
    let last = 0
    let t = 0

    const base: RGB = variant === "terrain" ? GREY : SILVER

    const draw = () => {
      if (!w || !h) return
      const buckets: Path2D[][] = [
        Array.from({ length: LEVELS }, () => new Path2D()),
        Array.from({ length: LEVELS }, () => new Path2D()),
      ]
      const plot: Plot = (x, y, size, alpha, red = false) => {
        const level = Math.min(LEVELS - 1, Math.floor(clamp(alpha, 0, 1) * LEVELS))
        if (level <= 0) return
        buckets[red ? 1 : 0][level].rect(x - size / 2, y - size / 2, size, size)
      }

      if (variant === "horizon") horizon(plot, w, h, t, true, { lift: 0.04, bend: 0.0009 })
      else if (variant === "terrain") horizon(plot, w, h, 0.6, false, { lift: 0.1, bend: 0.0012 })
      else if (variant === "wave") wave(plot, w, h)
      else if (variant === "rings") rings(plot, w, h)
      else grid(plot, w, h)

      ctx.clearRect(0, 0, w, h)
      for (let c = 0; c < 2; c++) {
        const [r, g, b] = c === 0 ? base : SIGNAL
        for (let l = 1; l < LEVELS; l++) {
          ctx.fillStyle = `rgba(${r},${g},${b},${((l + 0.5) / LEVELS).toFixed(3)})`
          ctx.fill(buckets[c][l])
        }
      }
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = Math.max(1, Math.round(rect.width))
      h = Math.max(1, Math.round(rect.height))
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      draw()
    }

    const loop = (now: number) => {
      frame = requestAnimationFrame(loop)
      if (!visible || document.hidden) return
      if (now - last < 33) return
      t += last ? Math.min(now - last, 100) / 1000 : 0
      last = now
      draw()
    }

    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    resize()

    let io: IntersectionObserver | undefined
    if (moving) {
      io = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting
        last = 0
      })
      io.observe(canvas)
      frame = requestAnimationFrame(loop)
    }

    return () => {
      cancelAnimationFrame(frame)
      ro.disconnect()
      io?.disconnect()
    }
  }, [variant, animate])

  return <canvas ref={ref} aria-hidden="true" className={className} />
}
