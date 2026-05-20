import { client } from './_client'
import type { Game } from '../types/game'

export const getTodayGames = (): Promise<Game[]> =>
  client.get('/games/today').then((r) => r.data)

export const getSchedule = (
  year: number,
  month: number,
  team?: string,
): Promise<Game[]> =>
  client
    .get('/schedule', { params: { year, month, team: team || undefined } })
    .then((r) => r.data)
