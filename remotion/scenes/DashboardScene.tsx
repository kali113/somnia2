import React from 'react'
import { interpolate, useCurrentFrame } from 'remotion'

import { AnimatedPanel, DemoCard, FullFrame, GridGlow, ProgressBar } from '../components/Primitives'
import { palette } from '../theme'

export const DashboardScene: React.FC = () => {
  const frame = useCurrentFrame()
  const queueSize = Math.min(1 + Math.floor(frame / 18), 8)
  const countdown = Math.max(0, 10 - Math.floor(frame / 24))
  const progress = interpolate(frame, [0, 150], [8, 100], { extrapolateRight: 'clamp' })

  return (
    <FullFrame>
      <GridGlow />
      <div style={{ position: 'absolute', inset: 48, display: 'grid', gridTemplateColumns: '1.05fr 1.35fr 1fr', gap: 28 }}>
        <AnimatedPanel from={0}>
          <DemoCard style={{ padding: 24, height: 310 }}>
            <div style={{ fontSize: 18, color: palette.muted, marginBottom: 16 }}>Connect Wallet</div>
            <div style={{ fontSize: 30, fontWeight: 700, marginBottom: 10 }}>0x9b0A...1248B</div>
            <div style={{ color: palette.green, fontSize: 18, marginBottom: 24 }}>Connected on Somnia Testnet</div>
            <div style={{ display: 'grid', gap: 12 }}>
              <div style={{ padding: 16, borderRadius: 16, background: 'rgba(58,232,255,0.1)', color: palette.cyan }}>Session key approved</div>
              <div style={{ padding: 16, borderRadius: 16, background: 'rgba(255,215,0,0.1)', color: palette.gold }}>Balance: 0.24 STT</div>
            </div>
          </DemoCard>
        </AnimatedPanel>

        <AnimatedPanel from={10}>
          <DemoCard style={{ padding: 26, height: 430 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 18 }}>
              <div>
                <div style={{ fontSize: 28, fontWeight: 800 }}>Battle Queue</div>
                <div style={{ fontSize: 18, color: palette.muted }}>Somnia Reactivity updates the queue in real time</div>
              </div>
              <div style={{ color: palette.gold, fontSize: 20 }}>{queueSize}/20</div>
            </div>
            <ProgressBar value={progress} from={palette.gold} to={palette.orange} label="Players in Queue" />
            <div style={{ marginTop: 24, padding: 22, borderRadius: 20, background: 'rgba(58,232,255,0.08)', border: '1px solid rgba(58,232,255,0.24)' }}>
              <div style={{ color: palette.cyan, fontSize: 18, textTransform: 'uppercase', marginBottom: 8 }}>Game starts in</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <div style={{ fontSize: 64, fontWeight: 900 }}>{`0:${String(countdown).padStart(2, '0')}`}</div>
                <div style={{ fontSize: 18, color: palette.muted }}>{queueSize} player ready</div>
              </div>
            </div>
            <div style={{ marginTop: 24, display: 'grid', gap: 10 }}>
              {['0x9b0A...1248B', '0x91f3...02Aa', '0x44bc...7Cd1'].slice(0, Math.max(1, Math.min(queueSize, 3))).map((player) => (
                <div key={player} style={{ display: 'flex', alignItems: 'center', gap: 10, color: palette.muted, fontSize: 18 }}>
                  <div style={{ width: 8, height: 8, borderRadius: 999, background: palette.green }} />
                  {player}
                </div>
              ))}
            </div>
          </DemoCard>
        </AnimatedPanel>

        <AnimatedPanel from={20}>
          <DemoCard style={{ padding: 24, height: 430 }}>
            <div style={{ fontSize: 28, fontWeight: 800, marginBottom: 18 }}>Why it matters</div>
            <div style={{ display: 'grid', gap: 14, fontSize: 19, color: palette.muted, lineHeight: 1.5 }}>
              <div><span style={{ color: palette.cyan }}>Push over pull:</span> no constant polling loops.</div>
              <div><span style={{ color: palette.cyan }}>Bundled state:</span> events arrive with relevant chain state.</div>
              <div><span style={{ color: palette.cyan }}>Real-time UI:</span> queue, countdown, match assignment, and live dashboards update immediately.</div>
            </div>
          </DemoCard>
        </AnimatedPanel>
      </div>
    </FullFrame>
  )
}
