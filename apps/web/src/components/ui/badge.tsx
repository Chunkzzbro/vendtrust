import type { CSSProperties, ReactNode } from 'react'

export type BadgeTone = 'neutral' | 'brand' | 'success' | 'warning' | 'danger' | 'info'
export type BadgeSize = 'sm' | 'md'

export interface BadgeProps {
  children?: ReactNode
  tone?: BadgeTone
  size?: BadgeSize
  style?: CSSProperties
}

const TONES: Record<BadgeTone, { bg: string; fg: string }> = {
  neutral: { bg: 'var(--status-neutral-bg)', fg: 'var(--status-neutral-fg)' },
  brand:   { bg: 'var(--brand-subtle)',       fg: 'var(--indigo-700)' },
  success: { bg: 'var(--status-success-bg)',  fg: 'var(--status-success-fg)' },
  warning: { bg: 'var(--status-warning-bg)',  fg: 'var(--status-warning-fg)' },
  danger:  { bg: 'var(--status-danger-bg)',   fg: 'var(--status-danger-fg)' },
  info:    { bg: 'var(--status-info-bg)',     fg: 'var(--status-info-fg)' },
}

export function Badge({ children, tone = 'neutral', size = 'md', style }: BadgeProps) {
  const t = TONES[tone]
  const dims = size === 'sm'
    ? { padding: '1px 7px', fontSize: 'var(--text-2xs)' }
    : { padding: '2px 9px', fontSize: 'var(--text-xs)' }

  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center',
      padding: dims.padding, background: t.bg, color: t.fg,
      font: `var(--weight-semibold) ${dims.fontSize}/1.4 var(--font-sans)`,
      letterSpacing: 'var(--tracking-wide)',
      borderRadius: 'var(--radius-pill)',
      whiteSpace: 'nowrap',
      ...style,
    }}>
      {children}
    </span>
  )
}
