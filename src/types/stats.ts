export interface BatterStat {
  playerId: number
  playerName: string
  team: string
  position: string
  games: number
  atBats: number
  hits: number
  homeRuns: number
  rbi: number
  runs: number
  stolenBases: number
  avg: number
  obp: number
  slg: number
  ops: number
}

export interface PitcherStat {
  playerId: number
  playerName: string
  team: string
  games: number
  wins: number
  losses: number
  saves: number
  holds: number
  era: number
  inningsPitched: number
  strikeouts: number
  walks: number
  whip: number
}
