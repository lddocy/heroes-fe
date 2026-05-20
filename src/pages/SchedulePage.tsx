import { useState, useEffect } from 'react'
import { getSchedule } from '../api/game'
import { colors } from '../lib/colors'
import type { Game } from '../types/game'

const HEROES_TEAM = '키움'

function groupByDate(games: Game[]): Record<string, Game[]> {
  return games.reduce<Record<string, Game[]>>((acc, g) => {
    ;(acc[g.date] ??= []).push(g)
    return acc
  }, {})
}

function formatDate(dateStr: string): string {
  const d = new Date(dateStr)
  const days = ['일', '월', '화', '수', '목', '금', '토']
  return `${d.getMonth() + 1}/${d.getDate()} (${days[d.getDay()]})`
}

const STATUS_COLOR: Record<string, string> = {
  '진행 중': '#22C55E',
  '종료': '#666678',
  '경기 전': '#F59E0B',
  '취소': '#EF4444',
  '우천취소': '#3B82F6',
}

export default function SchedulePage() {
  const now = new Date()
  const [year, setYear] = useState(now.getFullYear())
  const [month, setMonth] = useState(now.getMonth() + 1)
  const [heroesOnly, setHeroesOnly] = useState(false)
  const [games, setGames] = useState<Game[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    getSchedule(year, month, heroesOnly ? HEROES_TEAM : undefined)
      .then(setGames)
      .finally(() => setLoading(false))
  }, [year, month, heroesOnly])

  const grouped = groupByDate(games)
  const dates = Object.keys(grouped).sort()

  const prevMonth = () => {
    if (month === 1) { setYear(y => y - 1); setMonth(12) }
    else setMonth(m => m - 1)
  }
  const nextMonth = () => {
    if (month === 12) { setYear(y => y + 1); setMonth(1) }
    else setMonth(m => m + 1)
  }

  return (
    <div className="pb-4">
      {/* 월 네비게이션 */}
      <div className="flex items-center justify-between px-4 py-3">
        <button onClick={prevMonth} className="p-1.5 rounded-lg" style={{ color: colors.text.secondary }}>
          ‹
        </button>
        <span className="text-base font-bold" style={{ color: colors.text.primary }}>
          {year}년 {month}월
        </span>
        <button onClick={nextMonth} className="p-1.5 rounded-lg" style={{ color: colors.text.secondary }}>
          ›
        </button>
      </div>

      {/* 히어로즈 경기만 필터 */}
      <div className="flex items-center gap-2 px-4 pb-3">
        <button
          onClick={() => setHeroesOnly(h => !h)}
          className="px-3 py-1 rounded-full text-xs font-semibold border transition-colors"
          style={{
            backgroundColor: heroesOnly ? colors.brand.DEFAULT : 'transparent',
            borderColor: heroesOnly ? colors.brand.DEFAULT : colors.bg.border,
            color: heroesOnly ? '#fff' : colors.text.muted,
          }}
        >
          히어로즈 경기만
        </button>
      </div>

      {loading ? (
        <div className="flex items-center justify-center pt-12 text-sm" style={{ color: colors.text.muted }}>
          불러오는 중...
        </div>
      ) : dates.length === 0 ? (
        <div className="flex items-center justify-center pt-12 text-sm" style={{ color: colors.text.muted }}>
          경기 일정이 없습니다
        </div>
      ) : (
        <div className="px-4 flex flex-col gap-3">
          {dates.map((date) => (
            <div key={date}>
              <p className="text-[11px] font-semibold mb-1.5 px-1" style={{ color: colors.text.muted }}>
                {formatDate(date)}
              </p>
              <div className="rounded-2xl overflow-hidden" style={{ backgroundColor: colors.bg.surface }}>
                {grouped[date].map((game, i) => {
                  const isHeroes =
                    game.home_team === HEROES_TEAM || game.away_team === HEROES_TEAM
                  const hasScore = game.home_score !== null && game.away_score !== null
                  return (
                    <div
                      key={game.game_id}
                      className="flex items-center px-4 py-3"
                      style={{
                        borderBottom:
                          i < grouped[date].length - 1
                            ? `1px solid ${colors.bg.elevated}`
                            : 'none',
                        backgroundColor: isHeroes ? 'rgba(87,5,20,0.15)' : undefined,
                      }}
                    >
                      <span className="w-12 text-right text-sm font-semibold mr-2"
                            style={{ color: isHeroes && game.away_team === HEROES_TEAM ? colors.pink.DEFAULT : colors.text.secondary }}>
                        {game.away_team}
                      </span>
                      <div className="flex items-center gap-1.5 w-16 justify-center">
                        {hasScore ? (
                          <>
                            <span className="text-sm font-black" style={{ color: colors.text.primary }}>{game.away_score}</span>
                            <span className="text-xs" style={{ color: colors.bg.border }}>:</span>
                            <span className="text-sm font-black" style={{ color: colors.text.primary }}>{game.home_score}</span>
                          </>
                        ) : (
                          <span className="text-xs font-medium" style={{ color: colors.text.muted }}>{game.time}</span>
                        )}
                      </div>
                      <span className="w-12 text-left text-sm font-semibold ml-2"
                            style={{ color: isHeroes && game.home_team === HEROES_TEAM ? colors.pink.DEFAULT : colors.text.secondary }}>
                        {game.home_team}
                      </span>
                      <div className="flex flex-col items-end ml-auto shrink-0">
                        <span className="text-[10px] font-bold"
                              style={{ color: STATUS_COLOR[game.status] ?? colors.text.muted }}>
                          {game.status}
                        </span>
                        <span className="text-[10px]" style={{ color: colors.text.muted }}>{game.stadium}</span>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
