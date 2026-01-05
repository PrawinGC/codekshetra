"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"
import { cn } from "@/lib/utils"

interface ScrollAnimateProps {
  children: ReactNode
  className?: string
  animation?: "fade" | "slide-left" | "slide-right" | "slide-up" | "scale" | "none"
  delay?: number
  threshold?: number
}

export function ScrollAnimate({
  children,
  className,
  animation = "fade",
  delay = 0,
  threshold = 0.1,
}: ScrollAnimateProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), delay)
          observer.unobserve(element)
        }
      },
      { threshold },
    )

    observer.observe(element)

    return () => {
      observer.unobserve(element)
    }
  }, [delay, threshold])

  const animationClasses = {
    fade: "opacity-0 transition-opacity duration-1000",
    "slide-left": "opacity-0 -translate-x-12 transition-all duration-1000",
    "slide-right": "opacity-0 translate-x-12 transition-all duration-1000",
    "slide-up": "opacity-0 translate-y-12 transition-all duration-1000",
    scale: "opacity-0 scale-95 transition-all duration-1000",
    none: "",
  }

  const visibleClasses = {
    fade: "opacity-100",
    "slide-left": "opacity-100 translate-x-0",
    "slide-right": "opacity-100 translate-x-0",
    "slide-up": "opacity-100 translate-y-0",
    scale: "opacity-100 scale-100",
    none: "",
  }

  return (
    <div ref={ref} className={cn(animationClasses[animation], isVisible && visibleClasses[animation], className)}>
      {children}
    </div>
  )
}
