# Pixel Royale — Somnia Reactivity Mini Hackathon Submission

Pixel Royale is a real-time battle royale dApp built on **Somnia Shannon Testnet** and designed to showcase **Somnia Reactivity** and **Native On-chain Reactivity** in a live game product.

This project focuses on one core idea: when meaningful on-chain events happen, the UI should react immediately and trustlessly, without relying on slow polling loops.

## What Pixel Royale does

Pixel Royale is a multiplayer battle royale experience with:

- wallet-based matchmaking
- session-key based gameplay UX
- live queue and match assignment
- real-time event feed and leaderboard movement
- remaining-player tracking
- off-chain authoritative match state mirrored from reactive on-chain events

The product is intentionally built to feel like a real consumer app, not just a static hackathon prototype.

## Why this is a Somnia Reactivity project

Pixel Royale uses **Somnia Reactivity** as the event-driven backbone of the experience.

At a high level:

1. the game and orchestration contracts emit events such as queue changes, game start, eliminations, and final result state
2. **Somnia Reactivity / Native On-chain Reactivity** pushes those updates through the reactive pipeline instead of requiring constant polling
3. the backend subscription layer and the frontend map those updates into live UI changes
4. players see queue countdowns, live match state, remaining players, leaderboard movement, and result state update in real time

This means Pixel Royale is not just “deployed on Somnia” — it is **structured around Somnia’s reactive event model**.

## Somnia integration

- Network: **Somnia Shannon Testnet**
- Chain ID: `50312`
- Native token: `STT`
- Explorer: `https://shannon-explorer.somnia.network/`
- Faucet: `https://cloud.google.com/application/web3/faucet/somnia/shannon`

Somnia is a high-performance, cost-efficient EVM-compatible Layer 1 designed for **1,000,000+ TPS** with **sub-second finality**, which makes it a strong fit for real-time mass-consumer applications such as games, social apps, metaverses, and reactive AI products.

## How Somnia Reactivity is used in Pixel Royale

### 1. Real-time queue and matchmaking UX

When players join or leave the queue, the queue surface reacts live.

The UI updates:

- queue size
- countdown visibility
- queued player list
- match assignment state

### 2. Reactive gameplay state

During a match, the product responds to emitted events and mirrored state changes such as:

- `GameStarted`
- `PlayerEliminated`
- `GameEnded`
- leaderboard and result updates

These events feed:

- event feed panels
- remaining-player count
- live leaderboard movement
- match lifecycle transitions

### 3. Trustless, live product behavior

The goal is not only to store outcomes on-chain — it is to make the **UI itself behave like a reactive system** powered by on-chain events.

That is the main value of Somnia Reactivity here: **push-based, event-driven user experience instead of polling-driven latency**.

## Technical architecture

### Frontend

- Next.js App Router
- React + TypeScript
- dashboard, game, and status surfaces
- frontend event and matchmaking state wired through reactive data sources

### Backend

- Express + WebSocket server
- authoritative off-chain match state for lifecycle reliability
- Somnia event indexing and reactive event handling
- queue orchestration and match assignment broadcasts

### Contracts / chain layer

- Pixel Royale game contract on Somnia Shannon Testnet
- Reactive orchestrator integration
- Somnia Reactivity event flow as the trigger path for live updates

## Hackathon judging criteria mapping

### Technical Excellence

Pixel Royale is functional, stable, and implemented around real event flows rather than fake local-only state transitions.

Highlights:

- wallet + session key flow
- queue lifecycle and match assignment
- authoritative off-chain match state
- reactive event handling wired into product surfaces
- Remotion founder demo included for walkthrough clarity

### Real-Time UX

The app visibly leverages Somnia’s real-time features.

Reactive UI surfaces include:

- queue countdown
- entering-match transition
- live event feed
- remaining-player count
- leaderboard movement
- match result state

### Somnia Integration

This project is explicitly built for and deployed on **Somnia Shannon Testnet**, and it repeatedly centers **Somnia Reactivity** / **Native On-chain Reactivity** as the technical primitive behind the live experience.

### Potential Impact

Pixel Royale can evolve beyond a hackathon demo into:

- a real-time on-chain multiplayer game loop
- a reusable reactive game infrastructure pattern
- a stronger demonstration of how Somnia supports mass-consumer, fully on-chain apps

## Local development

Install dependencies:

```bash
pnpm install
cd server && pnpm install
```

Run frontend:

```bash
pnpm dev
```

Run backend:

```bash
cd server
pnpm dev
```

## Build and verification

Frontend + scripts:

```bash
pnpm lint
pnpm build
```

Server:

```bash
cd server
pnpm build
```

## Deployment notes

### Contract deployment

Set env values such as:

```env
SOMNIA_DEPLOYER_PRIVATE_KEY=0xYOUR_DEPLOYER_PRIVATE_KEY
SOMNIA_ORCHESTRATOR_ADDRESS=0xYOUR_ORCHESTRATOR_ADDRESS
NEXT_PUBLIC_PIXEL_ROYALE_ADDRESS=0xYOUR_DEPLOYED_PIXEL_ROYALE_CONTRACT
GAME_CONTRACT_ADDRESS=0xYOUR_DEPLOYED_PIXEL_ROYALE_CONTRACT
ORCHESTRATOR_PRIVATE_KEY=0xYOUR_BACKEND_ORCHESTRATOR_PRIVATE_KEY
```

Then deploy:

```bash
pnpm deploy:somnia
```

Deployment metadata is written to:

- `contracts/deployments/somnia-shannon-50312.json`

### GitHub Pages

If using GitHub Pages, provide:

- `NEXT_PUBLIC_PIXEL_ROYALE_ADDRESS`

Repository workflow:

- `.github/workflows/deploy-pages.yml`

## Founder demo video

This repo also includes a Remotion-based founder walkthrough built specifically for judges.

Relevant files:

- `remotion/PixelRoyaleFounderDemo.tsx`
- `remotion/scenes/`
- `remotion/SCRIPT.md`

Render locally:

```bash
pnpm remotion:render
```

## Summary

Pixel Royale is a **Somnia Reactivity Mini Hackathon** submission that demonstrates how **Somnia Reactivity** and **Native On-chain Reactivity** can power a real-time game product with trustless live UI behavior.

The product is built to show one clear thing:

> when the chain changes, the game should change with it — immediately.
