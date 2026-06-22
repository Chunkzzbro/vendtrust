'use client'

import { useState } from 'react'

function EyeIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  )
}

function EyeOffIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
      <line x1="1" y1="1" x2="23" y2="23" />
    </svg>
  )
}

function CheckIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  )
}

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [emailFocused, setEmailFocused] = useState(false)
  const [passwordFocused, setPasswordFocused] = useState(false)

  return (
    <div style={{ width: '400px' }}>
      {/* Card */}
      <div
        style={{
          backgroundColor: '#F5F4F0',
          border: '1px solid rgba(28, 25, 23, 0.14)',
          borderRadius: '12px',
          boxShadow: '0 8px 24px rgba(0, 0, 0, 0.10)',
          overflow: 'hidden',
        }}
      >
        {/* Padded content area */}
        <div style={{ padding: '32px' }}>
          {/* Logo */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '24px' }}>
            <div
              style={{
                width: '28px',
                height: '28px',
                backgroundColor: '#635BFF',
                borderRadius: '6px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                color: '#FFFFFF',
              }}
            >
              <CheckIcon />
            </div>
            <span style={{ fontSize: '18px', color: '#1C1917', letterSpacing: '-0.01em' }}>
              <span style={{ fontWeight: 400 }}>Vend</span>
              <span style={{ fontWeight: 500 }}>Trust</span>
            </span>
          </div>

          {/* Heading */}
          <div style={{ textAlign: 'center', marginBottom: '24px' }}>
            <h1
              style={{
                fontSize: '22px',
                fontWeight: 500,
                color: '#1C1917',
                margin: '0 0 6px 0',
                lineHeight: '32px',
              }}
            >
              Sign in to VendTrust
            </h1>
            <p
              style={{
                fontSize: '13px',
                color: '#A8A29E',
                margin: 0,
                lineHeight: '20px',
              }}
            >
              Your compliance data. Secured in India.
            </p>
          </div>

          {/* Email field */}
          <div style={{ marginBottom: '12px' }}>
            <label
              htmlFor="email"
              style={{
                display: 'block',
                fontSize: '12px',
                fontWeight: 500,
                color: '#57534E',
                marginBottom: '6px',
              }}
            >
              Work email <span style={{ color: '#A8A29E' }}>*</span>
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onFocus={() => setEmailFocused(true)}
              onBlur={() => setEmailFocused(false)}
              placeholder="name@company.com"
              autoComplete="email"
              style={{
                width: '100%',
                height: '36px',
                padding: '0 12px',
                fontSize: '14px',
                color: '#1C1917',
                backgroundColor: '#FFFFFF',
                border: emailFocused
                  ? '1px solid #635BFF'
                  : '1px solid rgba(28, 25, 23, 0.14)',
                borderRadius: '4px',
                outline: 'none',
                boxShadow: emailFocused
                  ? '0 0 0 3px rgba(99, 91, 255, 0.15)'
                  : 'none',
                transition: 'border-color 0.15s ease, box-shadow 0.15s ease',
                boxSizing: 'border-box',
              }}
            />
          </div>

          {/* Password field */}
          <div style={{ marginBottom: '20px' }}>
            <label
              htmlFor="password"
              style={{
                display: 'block',
                fontSize: '12px',
                fontWeight: 500,
                color: '#57534E',
                marginBottom: '6px',
              }}
            >
              Password <span style={{ color: '#A8A29E' }}>*</span>
            </label>
            <div style={{ position: 'relative' }}>
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onFocus={() => setPasswordFocused(true)}
                onBlur={() => setPasswordFocused(false)}
                placeholder="••••••••"
                autoComplete="current-password"
                style={{
                  width: '100%',
                  height: '36px',
                  padding: '0 40px 0 12px',
                  fontSize: '14px',
                  color: '#1C1917',
                  backgroundColor: '#FFFFFF',
                  border: passwordFocused
                    ? '1px solid #635BFF'
                    : '1px solid rgba(28, 25, 23, 0.14)',
                  borderRadius: '4px',
                  outline: 'none',
                  boxShadow: passwordFocused
                    ? '0 0 0 3px rgba(99, 91, 255, 0.15)'
                    : 'none',
                  transition: 'border-color 0.15s ease, box-shadow 0.15s ease',
                  boxSizing: 'border-box',
                }}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                tabIndex={-1}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                style={{
                  position: 'absolute',
                  right: '10px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'none',
                  border: 'none',
                  padding: '2px',
                  cursor: 'pointer',
                  color: '#A8A29E',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  lineHeight: 1,
                }}
              >
                {showPassword ? <EyeOffIcon /> : <EyeIcon />}
              </button>
            </div>
          </div>

          {/* Sign in button */}
          <button
            type="submit"
            style={{
              width: '100%',
              height: '40px',
              backgroundColor: '#635BFF',
              color: '#FFFFFF',
              fontSize: '14px',
              fontWeight: 500,
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
              marginBottom: '12px',
              transition: 'background-color 0.15s ease, transform 0.1s ease',
              fontFamily: 'inherit',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#4F46E5'
              e.currentTarget.style.transform = 'scale(1.01)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#635BFF'
              e.currentTarget.style.transform = 'scale(1)'
            }}
            onMouseDown={(e) => {
              e.currentTarget.style.transform = 'scale(0.99)'
            }}
            onMouseUp={(e) => {
              e.currentTarget.style.transform = 'scale(1.01)'
            }}
          >
            Sign in
          </button>

          {/* Forgot password */}
          <div style={{ textAlign: 'center' }}>
            <a
              href="/forgot-password"
              style={{
                fontSize: '13px',
                color: '#635BFF',
                textDecoration: 'none',
                lineHeight: '20px',
              }}
            >
              Forgot your password?
            </a>
          </div>
        </div>

        {/* Footer strip — breaks out of padding */}
        <div
          style={{
            borderTop: '1px solid rgba(28, 25, 23, 0.14)',
            backgroundColor: '#EEECEA',
            padding: '16px 32px',
            textAlign: 'center',
          }}
        >
          <p
            style={{
              fontSize: '11px',
              color: '#A8A29E',
              margin: 0,
              lineHeight: '16px',
            }}
          >
            Access by invitation only. Contact your administrator.
          </p>
        </div>
      </div>
    </div>
  )
}
