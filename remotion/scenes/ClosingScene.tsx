import React from 'react'

import { AnimatedPanel, DemoCard, FullFrame, GridGlow, SceneTitle } from '../components/Primitives'
import { palette } from '../theme'

export const ClosingScene: React.FC = () => {
  return (
    <FullFrame>
      <GridGlow />
      <div style={{ position: 'absolute', inset: 72, display: 'flex', flexDirection: 'column', gap: 28 }}>
        <SceneTitle
          eyebrow="Judge walkthrough"
          title={'Why Pixel Royale\nmeets the brief'}
          body="Pixel Royale is deployed on Somnia Shannon Testnet and built around Somnia Reactivity as the core event system, not as a cosmetic add-on."
        />

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 20 }}>
          <AnimatedPanel from={0}>
            <DemoCard style={{ padding: 24, background: 'rgba(8,10,16,0.82)' }}>
              <div style={{ fontSize: 20, color: palette.gold, marginBottom: 14 }}>Technical Excellence</div>
              <div style={{ fontSize: 22, lineHeight: 1.5, color: palette.muted }}>
                Functional queue, live match state, off-chain recording, and Somnia Reactivity SDK subscriptions feeding the interface in real time.
              </div>
            </DemoCard>
          </AnimatedPanel>
          <AnimatedPanel from={8}>
            <DemoCard style={{ padding: 24, background: 'rgba(8,10,16,0.82)' }}>
              <div style={{ fontSize: 20, color: palette.gold, marginBottom: 14 }}>Real-Time UX</div>
              <div style={{ fontSize: 22, lineHeight: 1.5, color: palette.muted }}>
                Remaining players, event feed, leaderboard, queue countdown, and match transitions all react as Somnia events arrive.
              </div>
            </DemoCard>
          </AnimatedPanel>
          <AnimatedPanel from={16}>
            <DemoCard style={{ padding: 24, background: 'rgba(8,10,16,0.82)' }}>
              <div style={{ fontSize: 20, color: palette.gold, marginBottom: 14 }}>Somnia Integration</div>
              <div style={{ fontSize: 22, lineHeight: 1.5, color: palette.muted }}>
                Deployed on Somnia Shannon Testnet, chain ID 50312, using Somnia Reactivity and Native On-chain Reactivity for event-driven state changes.
              </div>
            </DemoCard>
          </AnimatedPanel>
          <AnimatedPanel from={24}>
            <DemoCard style={{ padding: 24, background: 'rgba(8,10,16,0.82)' }}>
              <div style={{ fontSize: 20, color: palette.gold, marginBottom: 14 }}>Potential Impact</div>
              <div style={{ fontSize: 22, lineHeight: 1.5, color: palette.muted }}>
                Pixel Royale can evolve into a real on-chain game loop, reactive leaderboard ecosystem, and a template for mass-consumer real-time apps on Somnia.
              </div>
            </DemoCard>
          </AnimatedPanel>
        </div>

        <DemoCard style={{ padding: 24, background: 'rgba(8,10,16,0.82)' }}>
          <div style={{ fontSize: 20, color: palette.cyan, marginBottom: 12 }}>Why Somnia specifically</div>
          <div style={{ fontSize: 22, lineHeight: 1.55, color: palette.muted }}>
            Somnia is a high-performance EVM-compatible Layer 1 built for over 1,000,000 transactions per second with sub-second finality. That makes it a strong foundation for real-time, fully on-chain consumer apps like games, social systems, and reactive AI products.
          </div>
        </DemoCard>
      </div>
    </FullFrame>
  )
}
