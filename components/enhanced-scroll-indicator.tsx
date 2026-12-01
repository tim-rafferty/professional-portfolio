"use client"

import { useState, useEffect } from "react"
import { ChevronUp } from "lucide-react"

export function EnhancedScrollIndicator() {
  const [scrollProgress, setScrollProgress] = useState(0)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const updateScrollProgress = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      setScrollProgress(docHeight > 0 ? Math.min(scrollTop / docHeight, 1) : 0)
      setIsVisible(scrollTop > 400)
    }

    window.addEventListener("scroll", updateScrollProgress, { passive: true })
    updateScrollProgress()
    return () => window.removeEventListener("scroll", updateScrollProgress)
  }, [])

  const scrollToTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" })
  }

  return (
    <>
      {/* Reading progress: a red rule that grows under the header */}
      <div className="pointer-events-none fixed left-0 top-14 z-40 h-1 w-full" aria-hidden="true">
        <div className="h-full origin-left bg-signal" style={{ transform: `scaleX(${scrollProgress})` }} />
      </div>

      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Back to top"
        tabIndex={isVisible ? 0 : -1}
        className={`fixed bottom-5 right-5 z-50 grid h-12 w-12 place-items-center border-4 border-ink bg-sun text-ink transition-opacity hover:bg-ink hover:text-sun ${
          isVisible ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <ChevronUp className="h-6 w-6" strokeWidth={3} aria-hidden="true" />
      </button>
    </>
  )
}
