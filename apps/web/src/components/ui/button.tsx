'use client'

import { useState, type ButtonHTMLAttributes, type ReactNode, type CSSProperties } from 'react'

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger'
export type ButtonSize = 'sm' | 'md' | 'lg'

export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'style'> {
  variant?: ButtonVariant
  size?: ButtonSize
  iconLeft?: ReactNode
  iconRight?: ReactNode
  style?: CSSProperties
}

const SIZES = {
  sm: { height: 28, padding: '0 10px', fontSize: 'var(--text-sm)', gap: 6 },
  md: { height: 34, padding: '0 14px', fontSize: 'var(--text-base)', gap: 8 },
  lg: { height: 40, padding: '0 18px', fontSize: 'var(--text-md)', gap: 8 },
} as const

const VARIANTS = {
  primary: {
    bg: 'var(--brand)', fg: 'var(--brand-on)', border: 'var(--brand)',
    hoverBg: 'var(--brand-strong)', hoverBorder: 'var(--brand-strong)',
  },
  secondary: {
    bg: 'var(--surface-card)', fg: 'var(--text-primary)', border: 'var(--border-default)',
    hoverBg: 'var(--surface-hover)', hoverBorder: 'var(--border-strong)',
  },
  ghost: {
    bg: 'transparent', fg: 'var(--text-secondary)', border: 'transparent',
    hoverBg: 'var(--surface-hover)', hoverBorder: 'transparent',
  },
  danger: {
    bg: 'var(--danger-600)', fg: '#fff', border: 'var(--danger-600)',
    hoverBg: 'var(--danger-700)', hoverBorder: 'var(--danger-700)',
  },
} as const

export function Button({
  children, variant = 'secondary', size = 'md', disabled = false,
  iconLeft, iconRight, type = 'button', style, ...rest
}: ButtonProps) {
  const s = SIZES[size]
  const v = VARIANTS[variant]
  const [hover, setHover] = useState(false)
  const [active, setActive] = useState(false)

  const isHovered = hover && !disabled
  return (
    <button
      type={type}
      disabled={disabled}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => { setHover(false); setActive(false) }}
      onMouseDown={() => setActive(true)}
      onMouseUp={() => setActive(false)}
      style={{
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        gap: s.gap, height: s.height, padding: s.padding,
        font: `var(--weight-medium) ${s.fontSize}/1 var(--font-sans)`,
        letterSpacing: 'var(--tracking-tight)',
        borderRadius: 'var(--radius-md)',
        cursor: disabled ? 'not-allowed' : 'pointer',
        whiteSpace: 'nowrap', userSelect: 'none',
        transition: [
          `background var(--duration-fast) var(--ease-standard)`,
          `border-color var(--duration-fast) var(--ease-standard)`,
          `transform var(--duration-fast) var(--ease-standard)`,
        ].join(', '),
        background: isHovered ? v.hoverBg : v.bg,
        border: `1px solid ${isHovered ? v.hoverBorder : v.border}`,
        color: v.fg,
        transform: active && !disabled ? 'translateY(0.5px)' : 'none',
        opacity: disabled ? 0.45 : 1,
        boxShadow: isHovered && variant !== 'ghost' ? 'var(--shadow-xs)' : 'none',
        ...style,
      }}
      {...rest}
    >
      {iconLeft && <span style={{ display: 'inline-flex', flexShrink: 0 }}>{iconLeft}</span>}
      {children}
      {iconRight && <span style={{ display: 'inline-flex', flexShrink: 0 }}>{iconRight}</span>}
    </button>
  )
}
