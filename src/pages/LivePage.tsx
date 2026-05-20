import { mockGames, HEROES_TEAM } from '../lib/mockData'
import { HeroesGameCard } from '../components/features/live/HeroesGameCard'
import { OtherGameCard } from '../components/features/live/OtherGameCard'

export default function LivePage() {
  const heroesGame = mockGames.find(
    (g) => g.home_team === HEROES_TEAM || g.away_team === HEROES_TEAM,
  )
  const otherGames = mockGames.filter(
    (g) => g.home_team !== HEROES_TEAM && g.away_team !== HEROES_TEAM,
  )

  return (
    <div className="pb-4">
      {/* 히어로즈 경기 */}
      {heroesGame ? (
        <HeroesGameCard game={heroesGame} />
      ) : (
        <div className="mx-4 mt-4 rounded-2xl p-6 text-center text-white/70 text-sm"
             style={{ backgroundColor: '#570514' }}>
          오늘 히어로즈 경기가 없습니다
        </div>
      )}

      {/* 오늘의 다른 경기 */}
      <div className="mx-4 mt-4">
        <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 px-1">
          오늘의 다른 경기
        </h2>
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          {otherGames.length > 0 ? (
            otherGames.map((game) => <OtherGameCard key={game.game_id} game={game} />)
          ) : (
            <p className="text-center text-gray-400 text-sm py-6">다른 경기가 없습니다</p>
          )}
        </div>
      </div>
    </div>
  )
}
