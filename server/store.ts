/**
 * In-memory data store for the game server.
 * For a production app, replace with a database (Postgres, SQLite, etc.)
 */

export interface StoredGameResult {
  gameId: number
  timestamp: number
  winner: string
  placements: string[]
  kills: number[]
  prizePool: string // wei as string
  playerCount: number
}

export interface PlayerRecord {
  address: string
  gamesPlayed: number
  wins: number
  kills: number
  deaths: number
  totalEarned: string // wei as string
  matchHistory: number[] // gameIds
}

export interface QueueState {
  players: string[]
  size: number
  maxSize: number
  minPlayers: number
  timeoutSec: number
  openedAt: number | null // unix seconds
  updatedAt: number // unix seconds
  source: 'chain'
}

export type MatchStatus = 'active' | 'ended'

export interface MatchRecord {
  matchId: number
  gameId: number
  status: MatchStatus
  players: string[]
  remainingPlayers: string[]
  remainingCount: number
  botSlots: number
  totalSlots: number
  prizePool: string
  createdAt: number // unix seconds
  startedAt: number // unix seconds
  endedAt: number | null // unix seconds
  winner: string | null
  txHash: string | null
}

export class GameStore {
  private games: Map<number, StoredGameResult> = new Map()
  private players: Map<string, PlayerRecord> = new Map()

  private queuePlayers: string[] = []
  private queueOpenedAt: number | null = null
  private queueUpdatedAt: number = Math.floor(Date.now() / 1000)
  private queueMaxSize: number = 20
  private queueMinPlayers: number = 2
  private queueTimeoutSec: number = 120

  private matches: Map<number, MatchRecord> = new Map()
  private playerToMatch: Map<string, number> = new Map()

  // ── Queue (on-chain mirrored) ───────────────────────────────────────────

  setQueueConfig(config: { maxSize: number; minPlayers: number; timeoutSec: number }): void {
    this.queueMaxSize = config.maxSize
    this.queueMinPlayers = Math.max(2, config.minPlayers)
    this.queueTimeoutSec = config.timeoutSec
  }

  syncQueueFromChain(players: string[], openedAt: number | null): void {
    this.queuePlayers = players.map((p) => p.toLowerCase())
    this.queueOpenedAt = openedAt
    this.queueUpdatedAt = Math.floor(Date.now() / 1000)
  }

  recordQueueJoin(player: string): void {
    const normalizedPlayer = player.toLowerCase()
    if (!this.queuePlayers.includes(normalizedPlayer)) {
      if (this.queuePlayers.length === 0) {
        this.queueOpenedAt = Math.floor(Date.now() / 1000)
      }
      this.queuePlayers.push(normalizedPlayer)
    }
    this.queueUpdatedAt = Math.floor(Date.now() / 1000)
  }

  recordQueueLeave(player: string): void {
    const normalizedPlayer = player.toLowerCase()
    this.queuePlayers = this.queuePlayers.filter((queuedPlayer) => queuedPlayer !== normalizedPlayer)
    if (this.queuePlayers.length === 0) {
      this.queueOpenedAt = null
    }
    this.queueUpdatedAt = Math.floor(Date.now() / 1000)
  }

  recordQueueGameStarted(players: string[]): void {
    const startedPlayers = new Set(players.map((player) => player.toLowerCase()))
    this.queuePlayers = this.queuePlayers.filter((player) => !startedPlayers.has(player))
    if (this.queuePlayers.length === 0) {
      this.queueOpenedAt = null
    }
    this.queueUpdatedAt = Math.floor(Date.now() / 1000)
  }

  getQueueState(): QueueState {
    return {
      players: [...this.queuePlayers],
      size: this.queuePlayers.length,
      maxSize: this.queueMaxSize,
      minPlayers: Math.max(2, this.queueMinPlayers),
      timeoutSec: this.queueTimeoutSec,
      openedAt: this.queueOpenedAt,
      updatedAt: this.queueUpdatedAt,
      source: 'chain',
    }
  }

  isInQueue(address: string): boolean {
    return this.queuePlayers.includes(address.toLowerCase())
  }

  getQueueAgeSec(nowSec: number = Math.floor(Date.now() / 1000)): number {
    if (!this.queueOpenedAt) {return 0}
    return Math.max(0, nowSec - this.queueOpenedAt)
  }

  canForceStart(nowSec: number = Math.floor(Date.now() / 1000)): boolean {
    const requiredPlayers = Math.max(2, this.queueMinPlayers)
    if (this.queuePlayers.length < requiredPlayers) {return false}
    if (!this.queueOpenedAt) {return false}
    return nowSec >= this.queueOpenedAt + this.queueTimeoutSec
  }

  // ── Matchmaking lifecycle ────────────────────────────────────────────────

  recordMatchStarted(input: {
    gameId: number
    players: string[]
    prizePool: string
    startedAt: number
    txHash: string | null
  }): MatchRecord {
    const playerAddresses = input.players.map((p) => p.toLowerCase())
    const existing = this.matches.get(input.gameId)

    const match: MatchRecord = {
      matchId: input.gameId,
      gameId: input.gameId,
      status: 'active',
      players: playerAddresses,
      remainingPlayers: playerAddresses,
      remainingCount: playerAddresses.length,
      botSlots: Math.max(0, this.queueMaxSize - playerAddresses.length),
      totalSlots: this.queueMaxSize,
      prizePool: input.prizePool,
      createdAt: existing?.createdAt ?? input.startedAt,
      startedAt: input.startedAt,
      endedAt: null,
      winner: null,
      txHash: input.txHash,
    }

    this.matches.set(match.matchId, match)
    for (const player of playerAddresses) {
      this.playerToMatch.set(player, match.matchId)
    }

    return match
  }

  recordMatchEnded(input: {
    gameId: number
    winner: string
    placements: string[]
    prizePool: string
    endedAt: number
    txHash: string | null
  }): MatchRecord {
    const playerAddresses = input.placements.map((p) => p.toLowerCase())
    const existing = this.matches.get(input.gameId)

    const match: MatchRecord = {
      matchId: input.gameId,
      gameId: input.gameId,
      status: 'ended',
      players: existing?.players ?? playerAddresses,
      remainingPlayers: input.winner ? [input.winner.toLowerCase()] : [],
      remainingCount: input.winner ? 1 : 0,
      botSlots: existing?.botSlots ?? Math.max(0, this.queueMaxSize - playerAddresses.length),
      totalSlots: existing?.totalSlots ?? this.queueMaxSize,
      prizePool: input.prizePool,
      createdAt: existing?.createdAt ?? input.endedAt,
      startedAt: existing?.startedAt ?? input.endedAt,
      endedAt: input.endedAt,
      winner: input.winner.toLowerCase(),
      txHash: input.txHash,
    }

    this.matches.set(match.matchId, match)

    for (const player of playerAddresses) {
      const assignedMatchId = this.playerToMatch.get(player)
      if (assignedMatchId === input.gameId) {
        this.playerToMatch.delete(player)
      }
    }

    return match
  }

  recordPlayerEliminated(input: {
    gameId: number
    player: string
  }): MatchRecord | null {
    const existing = this.matches.get(input.gameId)
    if (!existing || existing.status !== 'active') {
      return null
    }

    const normalizedPlayer = input.player.toLowerCase()
    const remainingPlayers = existing.remainingPlayers.filter((player) => player !== normalizedPlayer)
    const match: MatchRecord = {
      ...existing,
      remainingPlayers,
      remainingCount: remainingPlayers.length,
    }

    this.matches.set(match.matchId, match)

    const assignedMatchId = this.playerToMatch.get(normalizedPlayer)
    if (assignedMatchId === input.gameId) {
      this.playerToMatch.delete(normalizedPlayer)
    }

    return match
  }

  getMatch(matchId: number): MatchRecord | undefined {
    return this.matches.get(matchId)
  }

  getMatchForPlayer(address: string): MatchRecord | undefined {
    const matchId = this.playerToMatch.get(address.toLowerCase())
    if (matchId === undefined) {return undefined}
    return this.matches.get(matchId)
  }

  removePlayerFromMatch(address: string): boolean {
    const normalized = address.toLowerCase()
    const matchId = this.playerToMatch.get(normalized)
    if (matchId === undefined) {return false}
    this.playerToMatch.delete(normalized)
    return true
  }

  // ── Games ───────────────────────────────────────────────────────────────

  recordGame(result: StoredGameResult): boolean {
    if (this.games.has(result.gameId)) {
      return false
    }

    this.games.set(result.gameId, result)

    // Update player records
    for (let i = 0; i < result.placements.length; i++) {
      const addr = result.placements[i].toLowerCase()
      const player = this.getOrCreatePlayer(addr)
      player.gamesPlayed++
      player.kills += result.kills[i] || 0
      player.matchHistory.push(result.gameId)
      if (i === 0) {player.wins++}
      if (i > 0) {player.deaths++}
    }

    return true
  }

  getGame(gameId: number): StoredGameResult | undefined {
    return this.games.get(gameId)
  }

  getRecentGames(count: number): StoredGameResult[] {
    const all = Array.from(this.games.values())
    return all.sort((a, b) => b.timestamp - a.timestamp).slice(0, count)
  }

  // ── Players ─────────────────────────────────────────────────────────────

  getOrCreatePlayer(address: string): PlayerRecord {
    const addr = address.toLowerCase()
    let player = this.players.get(addr)
    if (!player) {
      player = {
        address: addr,
        gamesPlayed: 0,
        wins: 0,
        kills: 0,
        deaths: 0,
        totalEarned: '0',
        matchHistory: [],
      }
      this.players.set(addr, player)
    }
    return player
  }

  getPlayer(address: string): PlayerRecord | undefined {
    return this.players.get(address.toLowerCase())
  }

  // ── Leaderboard ─────────────────────────────────────────────────────────

  getLeaderboard(sortBy: 'wins' | 'kills' | 'earned' = 'wins', limit: number = 20): PlayerRecord[] {
    const all = Array.from(this.players.values())

    switch (sortBy) {
      case 'wins':
        all.sort((a, b) => b.wins - a.wins || b.gamesPlayed - a.gamesPlayed)
        break
      case 'kills':
        all.sort((a, b) => b.kills - a.kills)
        break
      case 'earned':
        all.sort((a, b) => Number(BigInt(b.totalEarned) - BigInt(a.totalEarned)))
        break
    }

    return all.slice(0, limit)
  }
}
