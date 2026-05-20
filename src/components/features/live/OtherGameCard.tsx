import type { Game } from '../../../types/game'

interface OtherGameCardProps {
  game: Game
}

const STATUS_COLOR: Record<string, string> = {
  '진행 중': '#22c55e',
  '종료': '#9ca3af',
  '경기 전': '#f59e0b',
  '취소': '#ef4444',
  '우천취소': '#3b82f6',
}

export function OtherGameCard({ game }: OtherGameCardProps) {
  const hasScore = game.home_score !== null && game.away_score !== null

  return (
    <div className="flex items-center px-4 py-3 border-b border-gray-100 last:border-0">
      {/* 팀명 + 스코어 */}
      <div className="flex-1 flex items-center gap-3">
        <div className="w-14 text-right text-sm font-semibold text-gray-800">{game.away_team}</div>
        <div className="flex items-center gap-1.5 text-base font-black text-gray-900">
          <span>{hasScore ? game.away_score : '-'}</span>
          <span className="text-gray-300 font-light text-sm">:</span>
          <span>{hasScore ? game.home_score : '-'}</span>
        </div>
        <div className="w-14 text-left text-sm font-semibold text-gray-800">{game.home_team}</div>
      </div>

      {/* 우측 정보 */}
      <div className="flex flex-col items-end gap-0.5 shrink-0">
        <span className="text-[10px] font-semibold" style={{ color: STATUS_COLOR[game.status] ?? '#6b7280' }}>
          {game.status === '진행 중' ? `LIVE · ${game.inning}` : game.status === '경기 전' ? game.time : game.status}
        </span>
        <span className="text-[10px] text-gray-400">{game.stadium}</span>
      </div>
    </div>
  )
}
