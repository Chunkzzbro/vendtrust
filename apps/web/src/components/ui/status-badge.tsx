import type { CSSProperties, ReactNode } from 'react'

export type StatusBadgeStatus = 'compliant' | 'review' | 'due' | 'breach' | 'inactive'

export interface StatusBadgeProps {
  status?: StatusBadgeStatus
  children?: ReactNode
  style?: CSSProperties
}

const TONES: Record<StatusBadgeStatus, { bg: string; fg: string; dot: string }> = {
  compliant: { bg: 'var(--status-success-bg)', fg: 'var(--status-success-fg)', dot: 'var(--status-success-dot)' },
  review:    { bg: 'var(--status-info-bg)',    fg: 'var(--status-info-fg)',    dot: 'var(--status-info-dot)' },
  due:       { bg: 'var(--status-warning-bg)', fg: 'var(--status-warning-fg)', dot: 'var(--status-warning-dot)' },
  breach:    { bg: 'var(--status-danger-bg)',  fg: 'var(--status-danger-fg)',  dot: 'var(--status-danger-dot)' },
  inactive:  { bg: 'var(--status-neutral-bg)', fg: 'var(--status-neutral-fg)', dot: 'var(--status-neutral-dot)' },
}

export function StatusBadge({ status = 'inactive', children, style }: StatusBadgeProps) {
  const t = TONES[status]
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 6,
      padding: '2px 9px 2px 7px', background: t.bg, color: t.fg,
      font: 'var(--weight-semibold) var(--text-xs)/1.4 var(--font-sans)',
      letterSpacing: 'var(--tracking-wide)',
      borderRadius: 'var(--radius-pill)',
      whiteSpace: 'nowrap',
      ...style,
    }}>
      <span style={{ width: 6, height: 6, borderRadius: '50%', background: t.dot, flexShrink: 0 }} />
      {children}
    </span>
  )
}
