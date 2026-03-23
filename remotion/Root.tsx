import React from 'react'
import { Composition } from 'remotion'

import { PixelRoyaleFounderDemo, demoMeta } from './PixelRoyaleFounderDemo'

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="PixelRoyaleFounderDemo"
        component={PixelRoyaleFounderDemo}
        width={1920}
        height={1080}
        fps={demoMeta.fps}
        durationInFrames={demoMeta.durationInFrames}
        defaultProps={{ founderName: 'Pixel Royale Founder' }}
      />
    </>
  )
}
