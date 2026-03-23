import React from 'react'
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from 'remotion'

import { FounderCaption } from './components/Primitives'
import { scriptBeats } from './data/script'
import { DashboardScene } from './scenes/DashboardScene'
import { GameplayScene } from './scenes/GameplayScene'
import { IntroScene } from './scenes/IntroScene'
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
      <Sequence from={0} durationInFrames={240}>
        <Audio src={staticFile('pixel-royale-vo-intro.wav')} />
        <IntroScene />
      </Sequence>

      <Sequence from={210} durationInFrames={210}>
        <Audio src={staticFile('pixel-royale-vo-dashboard.wav')} />
        <DashboardScene />
      </Sequence>

      <Sequence from={420} durationInFrames={780}>
        <Audio src={staticFile('pixel-royale-vo-gameplay.wav')} />
        <GameplayScene />
      </Sequence>

      <Sequence from={1200} durationInFrames={240}>
        <Audio src={staticFile('pixel-royale-vo-closing.wav')} />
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
  durationInFrames: 1440,
}
