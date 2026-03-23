export interface ScriptBeat {
  from: number
  title: string
  caption: string
  voiceover: string
}

export const scriptBeats: ScriptBeat[] = [
  {
    from: 0,
    title: 'Intro',
    caption: 'Somnia Reactivity Mini Hackathon submission',
    voiceover: 'Hey, I am the founder of Pixel Royale. This is our submission for the Somnia Reactivity Mini Hackathon. Pixel Royale is a real-time battle royale dApp deployed on Somnia Shannon Testnet, where live game state reacts to on-chain events.',
  },
  {
    from: 110,
    title: 'Why Somnia',
    caption: 'Native On-chain Reactivity = push, not polling',
    voiceover: 'What makes this different is Somnia Native On-chain Reactivity. Somnia pushes event updates and bundled state directly into the app, so we do not sit there polling the chain. That gives us a much stronger real-time user experience for a live game.',
  },
  {
    from: 210,
    title: 'Queue + Session',
    caption: 'Queue, session key, countdown',
    voiceover: 'Here I connect, approve a session key once, and join the battle queue. The queue, countdown, and match state all update live as Somnia events come in through the Reactivity SDK.',
  },
  {
    from: 420,
    title: 'Architecture',
    caption: 'Events + bundled state -> Reactivity SDK -> live UI',
    voiceover: 'At a high level, Pixel Royale listens to Somnia events through the Reactivity SDK. The contract emits events like game start, eliminations, and end state. Somnia Reactivity delivers the event and the relevant state together, and we map that into live queue, match, leaderboard, and event-feed updates.',
  },
  {
    from: 1050,
    title: 'Reactive Match Start',
    caption: 'Event fires -> UI transitions instantly',
    voiceover: 'As soon as the start event lands, Pixel Royale reacts immediately. The player gets assigned into the match, the UI changes in real time, and everyone sees the same state. This is functional, stable, and implemented directly around the Reactivity SDK event flow.',
  },
  {
    from: 1380,
    title: 'Gameplay Reactivity',
    caption: 'Leaderboard, kill feed, storm, rewards',
    voiceover: 'During the match, Somnia Reactivity powers the live event feed, remaining player count, leaderboard movement, and trustless reactions in the UI. A new event arrives from Somnia, and you can see the screen update instantly. When a player gets eliminated, the remaining-player count and leaderboard react right away. For judges looking at real-time UX, this is the core point: the interface stays live because events are pushed in directly instead of polled.',
  },
  {
    from: 2250,
    title: 'Judging Criteria',
    caption: 'Technical Excellence, Real-Time UX, Somnia Integration, Potential Impact',
    voiceover: 'For Technical Excellence, the product is functional, stable, and built around the Reactivity SDK rather than a fake demo loop. For Real-Time UX, queue state, remaining players, leaderboard changes, and result states all react visibly. For Somnia Integration, the project is deployed on Somnia Shannon Testnet and explicitly uses Native On-chain Reactivity. For Potential Impact, this can evolve into a real product and a broader reactive gaming ecosystem contribution.',
  },
  {
    from: 3000,
    title: 'Result + Closing',
    caption: 'Trustless live updates for games',
    voiceover: 'When the match ends, the result is recorded, the leaderboard updates, and the player can see the final state immediately. Pixel Royale is deployed on Somnia, an EVM-compatible Layer 1 designed for over one million transactions per second with sub-second finality, so this has real potential to grow into a larger real-time gaming ecosystem. That is the value: real-time, trustless, decentralized reactions powered by Somnia Reactivity.',
  },
]
