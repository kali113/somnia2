import React from 'react'
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion'

import { DemoCard, FullFrame } from '../components/Primitives'
import { palette } from '../theme'

const eventItems = [
  { at: 20, text: 'Somnia Reactivity: GameStarted + queue state bundled', color: palette.cyan },
  { at: 70, text: 'PlayerEliminated -> remaining players update instantly', color: palette.red },
  { at: 125, text: 'LeaderboardUpdated -> rankings move in real time', color: palette.gold },
  { at: 180, text: 'StormCircleCommitted -> HUD timer and safe zone react', color: palette.purple },
  { at: 245, text: 'Result recorded off-chain immediately, on-chain tx continues in background', color: palette.green },
]

const killFeedItems = [
  { at: 34, text: '[00:38] ThunderStrike eliminated NeonNinja' },
  { at: 84, text: '[00:41] You eliminated StarDust' },
  { at: 144, text: '[00:46] GoldenEagle eliminated WildCard' },
  { at: 216, text: '[00:52] You eliminated ThunderStrike' },
]

const leaderboardStates = [
  ['1. ThunderStrike — 3 eliminations', '2. You — 2 eliminations', '3. GoldenEagle — 2 eliminations'],
  ['1. You — 4 eliminations', '2. ThunderStrike — 3 eliminations', '3. GoldenEagle — 2 eliminations'],
  ['1. You — 5 eliminations', '2. GoldenEagle — 3 eliminations', '3. ThunderStrike — 3 eliminations'],
]

export const GameplayScene: React.FC = () => {
  const frame = useCurrentFrame()
  const { fps, width, height } = useVideoConfig()
  const remaining = Math.max(1, 6 - Math.floor(frame / 58))
  const hudPop = spring({ frame, fps, config: { damping: 15 } })
  const scale = interpolate(hudPop, [0, 1], [0.96, 1])
  const playerX = interpolate(frame, [0, 70, 130, 200, 280], [width * 0.52, width * 0.6, width * 0.56, width * 0.68, width * 0.72])
  const playerY = interpolate(frame, [0, 70, 130, 200, 280], [height * 0.54, height * 0.48, height * 0.58, height * 0.5, height * 0.44])
  const enemyX = interpolate(frame, [0, 120, 210, 280], [width * 0.77, width * 0.68, width * 0.63, width * 0.61])
  const enemyY = interpolate(frame, [0, 120, 210, 280], [height * 0.34, height * 0.42, height * 0.51, height * 0.56])
  const stormScale = interpolate(frame, [0, 280], [1, 0.66], { extrapolateRight: 'clamp' })
  const crosshairOpacity = interpolate(frame, [45, 75, 76, 120, 121, 210, 211, 280], [0.15, 1, 0.15, 0.15, 1, 1, 0.2, 0.2])
  const showVictory = frame > 270
  const leaderboardIndex = frame < 120 ? 0 : frame < 215 ? 1 : 2
  const healthWidth = interpolate(frame, [0, 130, 220, 320], [76, 68, 54, 46], { extrapolateRight: 'clamp' })
  const shieldWidth = interpolate(frame, [0, 120, 250, 320], [54, 36, 12, 0], { extrapolateRight: 'clamp' })

  return (
    <FullFrame background="#0a0a0a">
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(180deg, rgba(12,18,22,0.98), rgba(4,5,8,0.92))',
        }}
      />
      <div style={{ position: 'absolute', inset: 0, opacity: 0.28 }}>
        {new Array(34).fill(true).map((_, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: `${(i * 11) % 100}%`,
              top: `${(i * 17 + (i % 3) * 7) % 100}%`,
              width: i % 5 === 0 ? 28 : 16,
              height: i % 5 === 0 ? 28 : 16,
              background: i % 4 === 0 ? 'rgba(255,215,0,0.25)' : 'rgba(58,232,255,0.2)',
              border: '1px solid rgba(255,255,255,0.1)',
            }}
          />
        ))}
      </div>

      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          width: 960 * stormScale,
          height: 960 * stormScale,
          transform: 'translate(-50%, -50%)',
          borderRadius: '50%',
          border: '3px solid rgba(123,45,255,0.7)',
          boxShadow: '0 0 60px rgba(123,45,255,0.3)',
          opacity: 0.9,
        }}
      />

      <div
        style={{
          position: 'absolute',
          left: playerX,
          top: playerY,
          width: 24,
          height: 24,
          background: palette.cyan,
          boxShadow: '0 0 18px rgba(58,232,255,0.55)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: enemyX,
          top: enemyY,
          width: 24,
          height: 24,
          background: palette.red,
          boxShadow: '0 0 18px rgba(255,68,68,0.45)',
          opacity: showVictory ? 0.25 : 1,
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: enemyX - 16,
          top: enemyY - 16,
          width: 56,
          height: 56,
          borderRadius: '50%',
          border: `2px solid rgba(255,255,255,${crosshairOpacity})`,
          opacity: crosshairOpacity,
        }}
      />

      <div style={{ position: 'absolute', inset: 42, transform: `scale(${scale})` }}>
        <div style={{ position: 'absolute', left: '50%', transform: 'translateX(-50%)', top: 0, padding: '14px 20px', borderRadius: 18, background: 'rgba(0,0,0,0.72)', border: '1px solid rgba(58,232,255,0.24)' }}>
          <div style={{ fontSize: 16, color: palette.muted, textAlign: 'center' }}>Matchmaking</div>
          <div style={{ fontSize: 20, color: palette.cyan }}>Match #184 • {remaining} human remaining • 19 bots</div>
        </div>

        <DemoCard style={{ position: 'absolute', left: 0, top: 92, width: 430, padding: 18 }}>
          <div style={{ fontSize: 18, color: palette.cyan, marginBottom: 12 }}>Somnia Reactivity Feed</div>
          <div style={{ display: 'grid', gap: 10 }}>
            {eventItems.filter((item) => frame >= item.at).map((item) => (
              <div key={item.text} style={{ borderLeft: `4px solid ${item.color}`, paddingLeft: 12, fontSize: 17, color: palette.white }}>
                {item.text}
              </div>
            ))}
          </div>
        </DemoCard>

        <DemoCard style={{ position: 'absolute', right: 0, top: 110, width: 320, padding: 18 }}>
          <div style={{ fontSize: 18, color: palette.red, marginBottom: 12 }}>Kill Feed</div>
          <div style={{ display: 'grid', gap: 8, fontSize: 18 }}>
            {killFeedItems.filter((item) => frame >= item.at).map((item) => (
              <div key={item.text}>{item.text}</div>
            ))}
          </div>
        </DemoCard>

        <div style={{ position: 'absolute', left: 42, bottom: 42, right: 42, display: 'grid', gridTemplateColumns: '1.2fr 0.9fr 1.2fr', gap: 18 }}>
          <DemoCard style={{ padding: 18 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 18, color: palette.muted }}>
              <span>{remaining} alive</span>
              <span>Storm Phase 3</span>
              <span>{frame < 240 ? '0:18' : '0:06'}</span>
            </div>
            <div style={{ marginTop: 14, display: 'grid', gap: 10 }}>
              <div style={{ height: 14, background: 'rgba(255,255,255,0.08)', borderRadius: 999, overflow: 'hidden' }}><div style={{ width: `${healthWidth}%`, height: '100%', background: palette.green }} /></div>
              <div style={{ height: 14, background: 'rgba(255,255,255,0.08)', borderRadius: 999, overflow: 'hidden' }}><div style={{ width: `${shieldWidth}%`, height: '100%', background: '#4ca6ff' }} /></div>
            </div>
          </DemoCard>
          <DemoCard style={{ padding: 18, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            {['Pickaxe', 'AR', 'Mini', 'Wall', 'Medkit'].map((slot, i) => (
              <div key={slot} style={{ width: 72, height: 72, borderRadius: 16, background: i === 1 ? 'rgba(58,232,255,0.18)' : 'rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, textAlign: 'center' }}>{slot}</div>
            ))}
          </DemoCard>
          <DemoCard style={{ padding: 18 }}>
            <div style={{ fontSize: 18, color: palette.gold, marginBottom: 10 }}>Live Leaderboard</div>
            <div style={{ display: 'grid', gap: 8, fontSize: 17 }}>
              {leaderboardStates[leaderboardIndex].map((line) => (
                <div key={line}>{line}</div>
              ))}
            </div>
          </DemoCard>
        </div>

        {showVictory ? (
          <div style={{ position: 'absolute', inset: 120, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(0,0,0,0.56)', backdropFilter: 'blur(10px)' }}>
            <DemoCard style={{ width: 720, padding: 36, textAlign: 'center', background: 'rgba(20,20,24,0.88)' }}>
              <div style={{ fontSize: 62, fontWeight: 900, color: palette.gold, marginBottom: 10 }}>VICTORY ROYALE</div>
              <div style={{ fontSize: 22, color: palette.muted, marginBottom: 26 }}>Result recorded off-chain instantly • Somnia Reactivity keeps the UI live</div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 24 }}>
                <DemoCard style={{ padding: 18, background: 'rgba(255,255,255,0.06)' }}><div style={{ fontSize: 16, color: palette.muted }}>Placement</div><div style={{ fontSize: 34, fontWeight: 800 }}>#1</div></DemoCard>
                <DemoCard style={{ padding: 18, background: 'rgba(255,255,255,0.06)' }}><div style={{ fontSize: 16, color: palette.muted }}>Eliminations</div><div style={{ fontSize: 34, fontWeight: 800 }}>5</div></DemoCard>
                <DemoCard style={{ padding: 18, background: 'rgba(255,255,255,0.06)' }}><div style={{ fontSize: 16, color: palette.muted }}>Damage</div><div style={{ fontSize: 34, fontWeight: 800 }}>948</div></DemoCard>
              </div>
              <div style={{ fontSize: 18, color: palette.green }}>Leaderboard and remaining-player state update immediately when Somnia events land.</div>
            </DemoCard>
          </div>
        ) : null}
      </div>
    </FullFrame>
  )
}
