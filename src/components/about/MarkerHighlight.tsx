import React from 'react'

export interface MarkerHighlightProps {
  children: React.ReactNode
  tone?: 'sky' | 'soft'
  className?: string
}

/** Translucent brushed highlighter-marker accent behind key editorial phrases */
export function MarkerHighlight({
  children,
  tone = 'sky',
  className = '',
}: MarkerHighlightProps) {
  return (
    <span
      className={`marker-highlight marker-highlight--${tone}${className ? ` ${className}` : ''}`}
    >
      {children}
    </span>
  )
}
