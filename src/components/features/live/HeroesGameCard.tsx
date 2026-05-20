import { Icon } from '@iconify/react'
import type { Game } from '../../../types/game'

interface HeroesGameCardProps {
  game: Game
}

const STATUS_COLOR: Record<string, string> = {
  '진행 중': '#22c55e',
  '종료': '#6b7280',
  '경기 전': '#f59e0b',
  '취소': '#ef4444',
  '우천취소': '#3b82f6',
}

export function HeroesGameCard({ game }: HeroesGameCardProps) {
  const isHome = game.home_team === '키움'
  const heroesScore = isHome ? game.home_score : game.away_score
  const oppScore = isHome ? game.away_score : game.home_score
  const oppTeam = isHome ? game.away_team : game.home_team
  const hasScore = heroesScore !== null && oppScore !== null

  return (
    <div className="mx-4 mt-4 rounded-2xl overflow-hidden shadow-lg" style={{ backgroundColor: '#570514' }}>
      {/* 상태 배지 */}
      <div className="flex items-center justify-between px-4 pt-4 pb-2">
        <div className="flex items-center gap-1.5">
          {game.status === '진행 중' && (
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          )}
          <span className="text-xs font-semibold" style={{ color: STATUS_COLOR[game.status] ?? '#fff' }}>
            {game.status === '진행 중' ? `${game.inning} · LIVE` : game.status}
          </span>
        </div>
        <div className="flex items-center gap-1 text-white/60 text-xs">
          <Icon icon="mdi:map-marker-outline" className="text-sm" />
          {game.stadium}
        </div>
      </div>

      {/* 스코어 */}
      <div className="px-4 pb-4">
        <div className="flex items-center justify-between">
          {/* 원정팀 */}
          <div className="flex-1 flex flex-col items-center gap-1">
            <span className="text-white/70 text-sm font-medium">{isHome ? oppTeam : '키움'}</span>
            <span className="text-white text-5xl font-black">
              {hasScore ? (isHome ? oppScore : heroesScore) : '-'}
            </span>
          </div>

          {/* 구분 */}
          <div className="flex flex-col items-center px-3">
            <span className="text-white/40 text-xl font-light">:</span>
            {!hasScore && (
              <span className="text-white/60 text-sm font-semibold mt-1">{game.time}</span>
            )}
          </div>

          {/* 홈팀 */}
          <div className="flex-1 flex flex-col items-center gap-1">
            <span className="text-white/70 text-sm font-medium">{isHome ? '키움' : oppTeam}</span>
            <span className="text-white text-5xl font-black">
              {hasScore ? (isHome ? heroesScore : oppScore) : '-'}
            </span>
          </div>
        </div>

        {/* 선발 투수 */}
        <div className="mt-3 flex items-center justify-center gap-2 text-white/50 text-xs">
          <Icon icon="mdi:baseball" className="text-sm" />
          <span>선발 {game.away_pitcher} vs {game.home_pitcher}</span>
        </div>
      </div>
    </div>
  )
}
