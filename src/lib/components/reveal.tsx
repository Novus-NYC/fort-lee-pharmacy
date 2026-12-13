"use client"

import { useEffect, useRef, type ElementType, type ReactNode } from "react"

type RevealProps = {
  children: ReactNode
  /** Element to render, e.g. "li" or "article". Defaults to "div". */
  as?: ElementType
  className?: string
  /** Passed through, e.g. so in-page links can target the element. */
  id?: string
  /** Position in a group, for a small stagger (60ms each, capped). */
  index?: number
}

/*
 * Restrained scroll reveal: a short fade from partial opacity and a small rise.
 *
 * - Server HTML has no reveal state, so content is fully visible without JS.
 * - After mount, only elements still below the fold are dimmed ("pending").
 * - The reveal starts slightly before the element enters the screen.
 * - Reduced-motion users see everything immediately (globals.css).
 */
export default function Reveal({
  children,
  as: Component = "div",
  className = "",
  id,
  index = 0,
}: RevealProps) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const element = ref.current
    if (!element || !("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const isAlreadyVisible =
      element.getBoundingClientRect().top < window.innerHeight * 0.9
    if (isAlreadyVisible) return

    // The stagger applies only to the reveal itself, so it never delays
    // other transitions on the element (such as hover effects).
    const clearDelay = () => {
      element.style.transitionDelay = ""
    }

    element.dataset.reveal = "pending"
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.style.transitionDelay = `${Math.min(index, 5) * 60}ms`
          element.addEventListener("transitionend", clearDelay, { once: true })
          element.dataset.reveal = "shown"
          observer.disconnect()
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    )

    observer.observe(element)
    return () => {
      observer.disconnect()
      element.removeEventListener("transitionend", clearDelay)
    }
  }, [index])

  return (
    <Component ref={ref} id={id} className={className}>
      {children}
    </Component>
  )
}
