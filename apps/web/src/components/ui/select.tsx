'use client'

import { useState, type CSSProperties, type SelectHTMLAttributes } from 'react'

export interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'size' | 'style'> {
  size?: 'sm' | 'md' | 'lg'
  invalid?: boolean
  style?: CSSProperties
}

const SIZES = {
  sm: { height: 28, padding: '0 28px 0 8px',  fontSize: 'var(--text-sm)' },
  md: { height: 34, padding: '0 30px 0 10px', fontSize: 'var(--text-base)' },
  lg: { height: 40, padding: '0 32px 0 12px', fontSize: 'var(--text-md)' },
}

export function Select({ size = 'md', invalid = false, disabled = false, style, onFocus, onBlur, children, ...rest }: SelectProps) {
  const s = SIZES[size]
  const [focus, setFocus] = useState(false)
  const borderColor = invalid ? 'var(--danger-500)' : focus ? 'var(--border-focus)' : 'var(--border-default)'

  return (
    <div style={{ position: 'relative', display: 'inline-flex', width: '100%', ...style }}>
      <select
        disabled={disabled}
        onFocus={(e) => { setFocus(true); onFocus?.(e) }}
        onBlur={(e) => { setFocus(false); onBlur?.(e) }}
        style={{
          width: '100%', height: s.height, padding: s.padding,
          appearance: 'none',
          font: `var(--weight-regular) ${s.fontSize}/1 var(--font-sans)`,
          letterSpacing: 'var(--tracking-tight)', color: 'var(--text-primary)',
          background: disabled ? 'var(--surface-sunken)' : 'var(--surface-card)',
          border: `1px solid ${borderColor}`, borderRadius: 'var(--radius-md)',
          boxShadow: focus ? 'var(--focus-ring)' : 'none',
          cursor: disabled ? 'not-allowed' : 'pointer',
          outline: 'none', opacity: disabled ? 0.6 : 1,
          transition: `border-color var(--duration-fast) var(--ease-standard), box-shadow var(--duration-fast) var(--ease-standard)`,
        }}
        {...rest}
      >
        {children}
      </select>
      <span style={{
        position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)',
        pointerEvents: 'none', color: 'var(--text-tertiary)',
      }}>
        <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
          <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </div>
  )
}
