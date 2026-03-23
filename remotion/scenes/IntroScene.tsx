import React from 'react'
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion'

import { DemoCard, FullFrame, GridGlow, PixelStars, SceneTitle } from '../components/Primitives'
import { palette, shadows } from '../theme'

export const IntroScene: React.FC = () => {
  const frame = useCurrentFrame()
  const { width } = useVideoConfig()
  const titleY = interpolate(frame, [0, 30], [24, 0], { extrapolateRight: 'clamp' })

  return (
    <FullFrame>
      <GridGlow />
      <PixelStars />
      <div style={{ position: 'absolute', inset: 64, display: 'flex', justifyContent: 'space-between' }}>
        <div style={{ transform: `translateY(${titleY}px)` }}>
          <SceneTitle
            eyebrow="Founder demo"
            title={'PIXEL\nROYALE'}
            body="A real-time battle royale dApp built for the Somnia Reactivity Mini Hackathon. This walkthrough shows exactly how the product reacts to on-chain events in the live UI."
          />
        </div>

        <DemoCard width={width * 0.38} style={{ padding: 28, alignSelf: 'center', background: 'rgba(6,10,16,0.74)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 26 }}>
            <div style={{ fontSize: 22, color: palette.cyan, fontWeight: 700 }}>PIXEL ROYALE</div>
            <div style={{ color: palette.green, fontSize: 18 }}>7 players queued</div>
          </div>
          <div style={{ fontSize: 94, lineHeight: 0.9, fontWeight: 900 }}>
            <span style={{ color: palette.cyan, textShadow: shadows.cyan }}>PIXEL</span><br />
            <span>ROYALE</span>
          </div>
          <div style={{ marginTop: 22, fontSize: 24, lineHeight: 1.5, color: palette.muted }}>
            Built on <span style={{ color: palette.cyan }}>Somnia Reactivity</span> for trustless, real-time gameplay and live event-driven UI.
          </div>
          <div style={{ marginTop: 30, display: 'inline-flex', padding: '16px 24px', borderRadius: 18, background: palette.cyan, color: palette.bg, fontWeight: 800, fontSize: 24 }}>
            PLAY NOW
          </div>
        </DemoCard>
      </div>
    </FullFrame>
  )
}
