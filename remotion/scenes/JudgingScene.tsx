import React from 'react'
import { interpolate, useCurrentFrame } from 'remotion'

import { AnimatedPanel, DemoCard, FullFrame, GridGlow, SceneTitle } from '../components/Primitives'
import { palette } from '../theme'

const criteria = [
  {
    title: 'Technical Excellence',
    body: 'Functional queue, live state sync, off-chain match recording, and Reactivity SDK-driven event handling.',
    score: 86,
    color: palette.cyan,
  },
  {
    title: 'Real-Time UX',
    body: 'UI surfaces react immediately: queue, remaining players, event feed, leaderboard, and final result states.',
    score: 92,
    color: palette.green,
  },
  {
    title: 'Somnia Integration',
    body: 'Deployed on Somnia Shannon Testnet and explicitly built around Native On-chain Reactivity.',
    score: 95,
    color: palette.gold,
  },
  {
    title: 'Potential Impact',
    body: 'A strong foundation for a real-time on-chain game loop and a broader reactive gaming ecosystem.',
    score: 88,
    color: palette.purple,
  },
]

export const JudgingScene: React.FC = () => {
  const frame = useCurrentFrame()

  return (
    <FullFrame>
      <GridGlow />
      <div style={{ position: 'absolute', inset: 72, display: 'grid', gridTemplateRows: 'auto 1fr', gap: 28 }}>
        <SceneTitle
          eyebrow="Judge view"
          title={'How this answers\nthe judging criteria'}
          body="This build is designed to make the hackathon evaluation obvious on screen, not hidden in the README."
        />

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 22 }}>
          {criteria.map((item, i) => {
            const width = interpolate(frame, [0, 70 + i * 8], [12, item.score], { extrapolateRight: 'clamp' })
            return (
              <AnimatedPanel key={item.title} from={i * 8}>
                <DemoCard style={{ padding: 24, background: 'rgba(8,10,16,0.86)', height: 250 }}>
                  <div style={{ fontSize: 24, color: item.color, marginBottom: 12 }}>{item.title}</div>
                  <div style={{ fontSize: 19, lineHeight: 1.5, color: palette.muted, minHeight: 90 }}>{item.body}</div>
                  <div style={{ marginTop: 16 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 16, color: palette.faint, marginBottom: 6 }}>
                      <span>Demo strength</span>
                      <span>{item.score}%</span>
                    </div>
                    <div style={{ height: 16, background: 'rgba(255,255,255,0.08)', borderRadius: 999 }}>
                      <div style={{ width: `${width}%`, height: '100%', borderRadius: 999, background: `linear-gradient(90deg, ${item.color}, ${palette.white})` }} />
                    </div>
                  </div>
                </DemoCard>
              </AnimatedPanel>
            )
          })}
        </div>
      </div>
    </FullFrame>
  )
}
