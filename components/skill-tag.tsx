import type React from "react"

interface SkillTagProps {
  children: React.ReactNode
  className?: string
}

export function SkillTag({ children, className = "" }: SkillTagProps) {
  return <span className={`chip ${className}`}>{children}</span>
}
