import React from 'react'
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from 'remotion'

import { FounderCaption } from './components/Primitives'
import { scriptBeats } from './data/script'
import { ArchitectureScene } from './scenes/ArchitectureScene'
import { DashboardScene } from './scenes/DashboardScene'
import { GameplayScene } from './scenes/GameplayScene'
import { IntroScene } from './scenes/IntroScene'
import { JudgingScene } from './scenes/JudgingScene'
import { ClosingScene } from './scenes/ClosingScene'

export interface PixelRoyaleFounderDemoProps {
  founderName?: string
}

const fps = 30

export const PixelRoyaleFounderDemo: React.FC<PixelRoyaleFounderDemoProps> = ({ founderName = 'Pixel Royale Founder' }) => {
  const frame = useCurrentFrame()
  const currentBeat = [...scriptBeats].reverse().find((beat) => frame >= beat.from)

  return (
    <AbsoluteFill style={{ backgroundColor: '#050508' }}>
      <Audio src={staticFile('pixel-royale-founder-narration.wav')} />

      <Sequence from={0} durationInFrames={240}>
        <IntroScene />
      </Sequence>

      <Sequence from={210} durationInFrames={210}>
        <DashboardScene />
      </Sequence>

      <Sequence from={420} durationInFrames={630}>
        <ArchitectureScene />
      </Sequence>

      <Sequence from={1050} durationInFrames={1200}>
        <GameplayScene />
      </Sequence>

      <Sequence from={2250} durationInFrames={750}>
        <JudgingScene />
      </Sequence>

      <Sequence from={3000} durationInFrames={600}>
        <ClosingScene />
      </Sequence>

      <div style={{ position: 'absolute', right: 42, top: 28, fontFamily: 'Geist Mono, monospace', fontSize: 18, color: 'rgba(255,255,255,0.55)' }}>
        Founder demo: {founderName}
      </div>

      {currentBeat ? <FounderCaption text={currentBeat.voiceover} /> : null}
    </AbsoluteFill>
  )
}

export const demoMeta = {
  fps,
  durationInFrames: 3600,
}
