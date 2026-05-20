import { client } from './_client'
import type { TeamRanking } from '../types/ranking'

export const getTeamRanking = (): Promise<TeamRanking[]> =>
  client.get('/ranking').then((r) => r.data)
