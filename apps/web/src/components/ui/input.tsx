'use client'

import { useState, type ReactNode, type CSSProperties, type InputHTMLAttributes } from 'react'

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'prefix' | 'style'> {
  size?: 'sm' | 'md' | 'lg'
  invalid?: boolean
  mono?: boolean
  prefix?: ReactNode
  style?: CSSProperties
}

const SIZES = {
  sm: { height: 28, padding: '0 8px',  fontSize: 'var(--text-sm)' },
  md: { height: 34, padding: '0 10px', fontSize: 'var(--text-base)' },
  lg: { height: 40, padding: '0 12px', fontSize: 'var(--text-md)' },
}

export function Input({
  size = 'md', invalid = false, disabled = false, mono = false,
  prefix, style, onFocus, onBlur, ...rest
}: InputProps) {
  const s = SIZES[size]
  const [focus, setFocus] = useState(false)

  const borderColor = invalid
    ? 'var(--danger-500)'
    : focus ? 'var(--border-focus)' : 'var(--border-default)'

  return (
    <div style={{
      display: 'inline-flex', alignItems: 'center', width: '100%',
      height: s.height, padding: s.padding, gap: 6,
      background: disabled ? 'var(--surface-sunken)' : 'var(--surface-card)',
      border: `1px solid ${borderColor}`,
      borderRadius: 'var(--radius-md)',
      boxShadow: focus
        ? (invalid ? '0 0 0 3px rgba(192,54,44,0.18)' : 'var(--focus-ring)')
        : 'none',
      transition: `border-color var(--duration-fast) var(--ease-standard), box-shadow var(--duration-fast) var(--ease-standard)`,
      opacity: disabled ? 0.6 : 1,
      ...style,
    }}>
      {prefix && (
        <span style={{ color: 'var(--text-tertiary)', font: 'var(--type-caption)', whiteSpace: 'nowrap', flexShrink: 0 }}>
          {prefix}
        </span>
      )}
      <input
        disabled={disabled}
        onFocus={(e) => { setFocus(true); onFocus?.(e) }}
        onBlur={(e) => { setFocus(false); onBlur?.(e) }}
        style={{
          flex: 1, minWidth: 0, border: 'none', outline: 'none', background: 'transparent',
          font: mono
            ? `var(--weight-medium) ${s.fontSize}/1.2 var(--font-mono)`
            : `var(--weight-regular) ${s.fontSize}/1.2 var(--font-sans)`,
          letterSpacing: mono ? '0' : 'var(--tracking-tight)',
          color: 'var(--text-primary)',
          fontFeatureSettings: mono ? '"tnum" 1' : 'normal',
        }}
        {...rest}
      />
    </div>
  )
}
