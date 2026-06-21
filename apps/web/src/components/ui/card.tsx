'use client'

import { useState, type ReactNode, type CSSProperties } from 'react'

export interface CardProps {
  children?: ReactNode
  title?: ReactNode
  action?: ReactNode
  padding?: number
  interactive?: boolean
  style?: CSSProperties
}

export function Card({ children, title, action, padding = 16, interactive = false, style }: CardProps) {
  const [hover, setHover] = useState(false)
  return (
    <div
      onMouseEnter={() => interactive && setHover(true)}
      onMouseLeave={() => interactive && setHover(false)}
      style={{
        background: 'var(--surface-card)',
        border: `1px solid ${hover ? 'var(--border-default)' : 'var(--border-subtle)'}`,
        borderRadius: 'var(--radius-lg)',
        boxShadow: hover ? 'var(--shadow-sm)' : 'var(--shadow-xs)',
        cursor: interactive ? 'pointer' : 'default',
        transition: `border-color var(--duration-fast) var(--ease-standard), box-shadow var(--duration-fast) var(--ease-standard)`,
        overflow: 'hidden',
        ...style,
      }}
    >
      {title != null && (
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12,
          padding: '12px 16px', borderBottom: '1px solid var(--border-subtle)',
        }}>
          <span style={{ font: 'var(--type-body-strong)', color: 'var(--text-primary)', letterSpacing: 'var(--tracking-tight)' }}>
            {title}
          </span>
          {action}
        </div>
      )}
      <div style={{ padding }}>{children}</div>
    </div>
  )
}
