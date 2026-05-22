import { Icon } from '@iconify/react'
import type { Game } from '../../../types/game'
import { getTeamLogo } from '../../../lib/teamLogo'
import { HEROES_TEAM } from '../../../lib/constants'

interface HeroesGameCardProps {
  game: Game
}

// 어두운 그라디언트 배경 전용 상태 색상 (흰색 계열)
const STATUS_COLOR_ON_DARK: Record<string, string> = {
  '진행 중':  '#22c55e',
  '종료':     '#ffffff80',
  '경기 전':  '#f59e0b',
  '취소':     '#ef4444',
  '우천취소': '#3b82f6',
}

function TeamCol({ name, score, hasScore }: { name: string; score: number | null; hasScore: boolean }) {
  const logo = getTeamLogo(name)
  return (
    <div className="flex-1 flex flex-col items-center gap-1.5">
      {logo
        ? <img src={logo} alt={name} className="w-12 h-12 object-contain" />
        : <span className="w-12 h-12" />
      }
      <span className="text-white/70 text-xs font-medium">{name}</span>
      <span className="text-white text-5xl font-black leading-none">
        {hasScore ? score : '-'}
      </span>
    </div>
  )
}

export function HeroesGameCard({ game }: HeroesGameCardProps) {
  const isHome    = game.home_team === HEROES_TEAM
  const heroesScore = isHome ? game.home_score : game.away_score
  const oppScore    = isHome ? game.away_score  : game.home_score
  const oppTeam     = isHome ? game.away_team   : game.home_team
  const hasScore    = heroesScore !== null && oppScore !== null

  const leftTeam   = isHome ? oppTeam      : HEROES_TEAM
  const rightTeam  = isHome ? HEROES_TEAM  : oppTeam
  const leftScore  = isHome ? oppScore     : heroesScore
  const rightScore = isHome ? heroesScore  : oppScore

  return (
    <div
      className="mx-4 mt-4 rounded-2xl overflow-hidden shadow-lg"
      style={{ background: 'linear-gradient(135deg, #730623 0%, #A6055D 100%)' }}
    >
      <div className="flex items-center justify-between px-4 pt-4 pb-2">
        <div>
          {game.status === '진행 중' ? (
            <span
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold"
              style={{ backgroundColor: '#F2059F', color: '#fff' }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
              {game.inning} LIVE
            </span>
          ) : (
            <span
              className="px-2.5 py-1 rounded-full text-xs font-bold"
              style={{
                backgroundColor: `${STATUS_COLOR_ON_DARK[game.status] ?? '#fff'}25`,
                color: STATUS_COLOR_ON_DARK[game.status] ?? '#fff',
              }}
            >
              {game.status}
            </span>
          )}
        </div>
        <div className="flex items-center gap-1 text-white/50 text-xs">
          <Icon icon="mdi:map-marker-outline" className="text-sm" />
          {game.stadium}
        </div>
      </div>

      <div className="px-4 pb-4">
        <div className="flex items-center justify-between">
          <TeamCol name={leftTeam} score={leftScore} hasScore={hasScore} />
          <div className="flex flex-col items-center px-3">
            <span className="text-white/40 text-2xl font-light">vs</span>
            {!hasScore && (
              <span className="text-white/60 text-sm font-semibold mt-1">{game.time}</span>
            )}
          </div>
          <TeamCol name={rightTeam} score={rightScore} hasScore={hasScore} />
        </div>

        <div className="mt-3 flex items-center justify-center gap-2 text-white/50 text-xs">
          <Icon icon="mdi:baseball" className="text-sm" />
          <span>선발 {game.away_pitcher} vs {game.home_pitcher}</span>
        </div>
      </div>
    </div>
  )
}
