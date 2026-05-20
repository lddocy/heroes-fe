import { useState, useEffect } from 'react'
import { getTodayGames } from '../api/game'
import { HeroesGameCard } from '../components/features/live/HeroesGameCard'
import { OtherGameCard } from '../components/features/live/OtherGameCard'
import { colors } from '../lib/colors'
import type { Game } from '../types/game'

const HEROES_TEAM = '키움'

export default function LivePage() {
  const [games, setGames] = useState<Game[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    getTodayGames()
      .then(setGames)
      .catch(() => setError(true))
      .finally(() => setLoading(false))

    const timer = setInterval(() => {
      getTodayGames().then(setGames).catch(() => {})
    }, 60_000)
    return () => clearInterval(timer)
  }, [])

  const heroesGame = games.find(
    (g) => g.home_team === HEROES_TEAM || g.away_team === HEROES_TEAM,
  )
  const otherGames = games.filter(
    (g) => g.home_team !== HEROES_TEAM && g.away_team !== HEROES_TEAM,
  )

  if (loading) {
    return (
      <div className="flex items-center justify-center pt-20 text-sm" style={{ color: colors.text.muted }}>
        불러오는 중...
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex items-center justify-center pt-20 text-sm" style={{ color: colors.text.muted }}>
        데이터를 불러올 수 없습니다
      </div>
    )
  }

  return (
    <div className="pb-4">
      {heroesGame ? (
        <HeroesGameCard game={heroesGame} />
      ) : (
        <div className="mx-4 mt-4 rounded-2xl p-6 text-center text-sm"
             style={{ backgroundColor: colors.bg.surface, color: colors.text.muted }}>
          오늘 히어로즈 경기가 없습니다
        </div>
      )}

      <div className="mx-4 mt-4">
        <h2 className="text-xs font-semibold uppercase tracking-wider mb-2 px-1"
            style={{ color: colors.text.muted }}>
          오늘의 다른 경기
        </h2>
        <div className="rounded-2xl overflow-hidden" style={{ backgroundColor: colors.bg.surface }}>
          {otherGames.length > 0 ? (
            otherGames.map((game, i) => (
              <OtherGameCard key={game.game_id} game={game} isLast={i === otherGames.length - 1} />
            ))
          ) : (
            <p className="text-center text-sm py-6" style={{ color: colors.text.muted }}>
              다른 경기가 없습니다
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
