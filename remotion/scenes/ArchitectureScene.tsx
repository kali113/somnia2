import React from 'react'
import { useCurrentFrame } from 'remotion'

import { AnimatedPanel, DemoCard, FullFrame, GridGlow, SceneTitle } from '../components/Primitives'
import { palette } from '../theme'

const pipeline = [
  'Pixel Royale contract emits GameStarted / PlayerEliminated / GameEnded',
  'Somnia Reactivity bundles the event with relevant on-chain state',
  'Reactivity SDK subscription receives updates in real time',
  'Server and frontend map the bundled state into queue, leaderboard, and match UI',
  'Players see remaining count, live feed, and results update without polling loops',
]

export const ArchitectureScene: React.FC = () => {
  const frame = useCurrentFrame()
  const latencyValue = Math.max(120, 1500 - frame * 6)
  const pollingWidth = 92
  const reactiveWidth = Math.max(16, 14 + frame / 10)

  return (
    <FullFrame>
      <GridGlow />
      <div style={{ position: 'absolute', inset: 72, display: 'grid', gridTemplateColumns: '1.15fr 0.95fr', gap: 28 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <SceneTitle
            eyebrow="How it works"
            title={'Somnia Reactivity\nin Pixel Royale'}
            body="This is not a static UI demo. Pixel Royale subscribes to live Somnia events, receives bundled state, and maps those updates directly into gameplay and product surfaces."
          />

          <DemoCard style={{ padding: 24, background: 'rgba(8,10,16,0.86)' }}>
            <div style={{ fontSize: 22, color: palette.cyan, marginBottom: 18 }}>Reactive event pipeline</div>
            <div style={{ display: 'grid', gap: 12 }}>
              {pipeline.map((line, i) => (
                <AnimatedPanel key={line} from={i * 10}>
                  <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start', fontSize: 20, color: palette.muted, lineHeight: 1.5 }}>
                    <div style={{ width: 26, height: 26, borderRadius: 999, background: i % 2 === 0 ? palette.cyan : palette.gold, color: palette.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 800 }}>{i + 1}</div>
                    <div>{line}</div>
                  </div>
                </AnimatedPanel>
              ))}
            </div>
          </DemoCard>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <DemoCard style={{ padding: 24, background: 'rgba(8,10,16,0.86)' }}>
            <div style={{ fontSize: 22, color: palette.gold, marginBottom: 14 }}>Push vs polling</div>
            <div style={{ display: 'grid', gap: 18 }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 18, color: palette.muted, marginBottom: 6 }}>
                  <span>Polling-based update path</span>
                  <span>~1.5s+</span>
                </div>
                <div style={{ height: 18, background: 'rgba(255,255,255,0.08)', borderRadius: 999 }}>
                  <div style={{ width: `${pollingWidth}%`, height: '100%', borderRadius: 999, background: `linear-gradient(90deg, ${palette.red}, ${palette.orange})` }} />
                </div>
              </div>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 18, color: palette.muted, marginBottom: 6 }}>
                  <span>Somnia Reactivity update path</span>
                  <span>{latencyValue}ms</span>
                </div>
                <div style={{ height: 18, background: 'rgba(255,255,255,0.08)', borderRadius: 999 }}>
                  <div style={{ width: `${reactiveWidth}%`, height: '100%', borderRadius: 999, background: `linear-gradient(90deg, ${palette.cyan}, ${palette.green})` }} />
                </div>
              </div>
            </div>
          </DemoCard>

          <DemoCard style={{ padding: 24, background: 'rgba(8,10,16,0.86)' }}>
            <div style={{ fontSize: 22, color: palette.purple, marginBottom: 14 }}>What updates immediately</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, fontSize: 19, color: palette.muted }}>
              <div>• queue countdown</div>
              <div>• match assignment</div>
              <div>• remaining players</div>
              <div>• live leaderboard</div>
              <div>• event feed</div>
              <div>• result state</div>
            </div>
          </DemoCard>

          <DemoCard style={{ padding: 24, background: 'rgba(8,10,16,0.86)' }}>
            <div style={{ fontSize: 22, color: palette.cyan, marginBottom: 14 }}>Somnia deployment</div>
            <div style={{ display: 'grid', gap: 10, fontSize: 20, color: palette.muted }}>
              <div>Chain ID: 50312</div>
              <div>Network: Somnia Shannon Testnet</div>
              <div>Explorer: shannon-explorer.somnia.network</div>
              <div>Reactivity SDK: live subscription pipeline enabled</div>
            </div>
          </DemoCard>
        </div>
      </div>
    </FullFrame>
  )
}
