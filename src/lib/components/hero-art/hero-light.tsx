"use client"

import { useEffect, useRef } from "react"
import type { createHeroLight, LightScene } from "./hero-light-renderer"
import styles from "./hero-art.module.css"

export default function HeroLight({ scene }: { scene: LightScene }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const surface = canvas?.parentElement
    if (!canvas || !surface || !("IntersectionObserver" in window) || !("ResizeObserver" in window)) return

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)")
    let renderer: ReturnType<typeof createHeroLight> = null
    let visible = false
    let requested = false
    let disposed = false

    const sync = () => {
      const active = visible && !motion.matches && !document.hidden
      renderer?.setActive(active)
      if (!active || requested) return

      requested = true
      void import("./hero-light-renderer").then(({ createHeroLight }) => {
        if (disposed || motion.matches) {
          requested = false
          return
        }
        renderer = createHeroLight(canvas, scene)
        sync()
      }).catch(() => {
        // The static artwork stays visible when WebGL or the module is unavailable.
      })
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= 0.13
      sync()
    }, { threshold: 0.13 })

    observer.observe(surface)
    motion.addEventListener("change", sync)
    document.addEventListener("visibilitychange", sync)
    return () => {
      disposed = true
      observer.disconnect()
      motion.removeEventListener("change", sync)
      document.removeEventListener("visibilitychange", sync)
      renderer?.dispose()
    }
  }, [scene])

  return <canvas ref={canvasRef} className={styles.light} aria-hidden="true" />
}
