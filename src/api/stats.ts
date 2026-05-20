import { client } from './_client'
import type { BatterStat, PitcherStat } from '../types/stats'

export const getBatterStats = (sort = 'avg', team?: string): Promise<BatterStat[]> =>
  client.get('/stats/batter', { params: { sort, team: team || undefined } }).then((r) => r.data)

export const getPitcherStats = (sort = 'era', team?: string): Promise<PitcherStat[]> =>
  client.get('/stats/pitcher', { params: { sort, team: team || undefined } }).then((r) => r.data)
