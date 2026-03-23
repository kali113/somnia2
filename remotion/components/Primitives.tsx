import React from 'react'
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion'

import { fonts, palette, shadows } from '../theme'

export const FullFrame: React.FC<React.PropsWithChildren<{ background?: string }>> = ({ background = palette.bg, children }) => {
  return (
    <AbsoluteFill
      style={{
        background,
        color: palette.white,
        fontFamily: fonts.mono,
        overflow: 'hidden',
      }}
    >
      {children}
    </AbsoluteFill>
  )
}

export const GridGlow: React.FC = () => {
  const frame = useCurrentFrame()
  const { width, height } = useVideoConfig()
  const drift = Math.sin(frame / 50) * 30

  return (
    <AbsoluteFill>
      <svg width={width} height={height} style={{ position: 'absolute', inset: 0, opacity: 0.22 }}>
        <defs>
          <pattern id="grid" width="64" height="64" patternUnits="userSpaceOnUse">
            <path d="M 64 0 L 0 0 0 64" fill="none" stroke="rgba(58,232,255,0.07)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>
      <div
        style={{
          position: 'absolute',
          inset: '-10%',
          background: `radial-gradient(circle at ${35 + drift / 20}% 20%, rgba(58,232,255,0.18), transparent 35%), radial-gradient(circle at 70% 25%, rgba(123,45,255,0.22), transparent 28%), radial-gradient(circle at 50% 80%, rgba(255,215,0,0.12), transparent 30%)`,
        }}
      />
    </AbsoluteFill>
  )
}

export const PixelStars: React.FC = () => {
  const frame = useCurrentFrame()
  const dots = new Array(44).fill(true).map((_, i) => ({
    left: `${(i * 37) % 100}%`,
    top: `${(i * 19) % 100}%`,
    size: i % 4 === 0 ? 4 : 2,
    opacity: 0.25 + ((Math.sin(frame / 10 + i) + 1) / 2) * 0.7,
    color: i % 6 === 0 ? palette.purple : i % 5 === 0 ? palette.gold : palette.cyan,
  }))

  return (
    <AbsoluteFill>
      {dots.map((dot, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: dot.left,
            top: dot.top,
            width: dot.size,
            height: dot.size,
            background: dot.color,
            opacity: dot.opacity,
            boxShadow: `0 0 10px ${dot.color}`,
          }}
        />
      ))}
    </AbsoluteFill>
  )
}

export const SceneTitle: React.FC<{ eyebrow: string; title: string; body: string; align?: 'left' | 'center' }> = ({ eyebrow, title, body, align = 'left' }) => {
  return (
    <div
      style={{
        width: align === 'center' ? 980 : 620,
        textAlign: align,
        display: 'flex',
        flexDirection: 'column',
        gap: 18,
      }}
    >
      <div style={{ fontSize: 24, textTransform: 'uppercase', color: palette.gold, letterSpacing: 2 }}>{eyebrow}</div>
      <div style={{ fontSize: 78, lineHeight: 0.92, fontWeight: 900 }}>{title}</div>
      <div style={{ fontSize: 28, lineHeight: 1.45, color: palette.muted }}>{body}</div>
    </div>
  )
}

export const DemoCard: React.FC<React.PropsWithChildren<{ width?: number | string; height?: number | string; style?: React.CSSProperties }>> = ({ width = '100%', height = 'auto', style, children }) => {
  return (
    <div
      style={{
        width,
        height,
        borderRadius: 28,
        border: '1px solid rgba(255,255,255,0.08)',
        background: palette.panel,
        backdropFilter: 'blur(18px)',
        boxShadow: shadows.cyan,
        ...style,
      }}
    >
      {children}
    </div>
  )
}

export const FounderCaption: React.FC<{ text: string }> = ({ text }) => {
  return (
    <div
      style={{
        position: 'absolute',
        left: 64,
        bottom: 54,
        width: 1080,
        padding: '18px 24px',
        borderRadius: 18,
        border: '1px solid rgba(58,232,255,0.28)',
        background: 'rgba(4,8,12,0.82)',
        color: palette.white,
        fontSize: 26,
        lineHeight: 1.45,
      }}
    >
      {text}
    </div>
  )
}

export const AnimatedPanel: React.FC<React.PropsWithChildren<{ from?: number; style?: React.CSSProperties }>> = ({ from = 0, style, children }) => {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const p = spring({ frame: Math.max(0, frame - from), fps, config: { damping: 16 } })
  const translateY = interpolate(p, [0, 1], [40, 0])
  const opacity = interpolate(p, [0, 1], [0, 1])

  return (
    <div style={{ transform: `translateY(${translateY}px)`, opacity, ...style }}>
      {children}
    </div>
  )
}

export const ProgressBar: React.FC<{ value: number; from: string; to: string; label?: string }> = ({ value, from, to, label }) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      {label ? <div style={{ fontSize: 18, color: palette.muted }}>{label}</div> : null}
      <div style={{ height: 16, background: 'rgba(0,0,0,0.45)', borderRadius: 999, overflow: 'hidden' }}>
        <div
          style={{
            width: `${Math.max(0, Math.min(100, value))}%`,
            height: '100%',
            background: `linear-gradient(90deg, ${from}, ${to})`,
          }}
        />
      </div>
    </div>
  )
}
