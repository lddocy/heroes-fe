import { useState, useEffect } from 'react'
import { Icon } from '@iconify/react'
import { getSchedule } from '../api/game'
import { colors } from '../lib/colors'
import { HEROES_TEAM } from '../lib/constants'
import { LoadingState } from '../components/common/LoadingState'
import { GameListItem } from '../components/features/schedule/GameListItem'
import type { Game } from '../types/game'

const DAY_LABELS = ['일', '월', '화', '수', '목', '금', '토']

function getCalendarDays(year: number, month: number): (number | null)[] {
  const firstDay = new Date(year, month - 1, 1).getDay()
  const daysInMonth = new Date(year, month, 0).getDate()
  const days: (number | null)[] = Array(firstDay).fill(null)
  for (let d = 1; d <= daysInMonth; d++) days.push(d)
  return days
}

function toDateStr(year: number, month: number, day: number) {
  return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`
}

export default function SchedulePage() {
  const now = new Date()
  const [year, setYear] = useState(now.getFullYear())
  const [month, setMonth] = useState(now.getMonth() + 1)
  const [selectedDay, setSelectedDay] = useState<number | null>(now.getDate())
  const [games, setGames] = useState<Game[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getSchedule(year, month).then(setGames).finally(() => setLoading(false))
  }, [year, month])

  const prevMonth = () => {
    setLoading(true)
    setSelectedDay(null)
    if (month === 1) { setYear((y) => y - 1); setMonth(12) }
    else setMonth((m) => m - 1)
  }
  const nextMonth = () => {
    setLoading(true)
    setSelectedDay(null)
    if (month === 12) { setYear((y) => y + 1); setMonth(1) }
    else setMonth((m) => m + 1)
  }

  const gamesByDate = games.reduce<Record<string, Game[]>>((acc, g) => {
    (acc[g.date] ??= []).push(g)
    return acc
  }, {})

  const calendarDays = getCalendarDays(year, month)
  const today = now.getFullYear() === year && now.getMonth() + 1 === month ? now.getDate() : null
  const selectedDateStr = selectedDay ? toDateStr(year, month, selectedDay) : null
  const selectedGames = selectedDateStr ? gamesByDate[selectedDateStr] ?? [] : []

  return (
    <div className="pb-4">
      {/* 월 네비게이션 */}
      <div className="flex items-center justify-between px-5 py-4">
        <button
          onClick={prevMonth}
          className="w-8 h-8 flex items-center justify-center rounded-full"
          style={{ backgroundColor: colors.bg.surface }}
        >
          <Icon icon="mdi:chevron-left" className="text-xl" style={{ color: colors.text.secondary }} />
        </button>
        <span className="text-base font-bold" style={{ color: colors.text.primary }}>
          {year}년 {month}월
        </span>
        <button
          onClick={nextMonth}
          className="w-8 h-8 flex items-center justify-center rounded-full"
          style={{ backgroundColor: colors.bg.surface }}
        >
          <Icon icon="mdi:chevron-right" className="text-xl" style={{ color: colors.text.secondary }} />
        </button>
      </div>

      {/* 캘린더 */}
      <div className="mx-4">
        <div className="grid grid-cols-7 px-2 pt-3 pb-1">
          {DAY_LABELS.map((d, i) => (
            <span
              key={d}
              className="text-center text-[11px] font-semibold pb-2"
              style={{
                color: i === 0 ? colors.semantic.cancel
                     : i === 6 ? colors.semantic.info
                     : colors.text.muted,
              }}
            >
              {d}
            </span>
          ))}
        </div>

        <div className="grid grid-cols-7 px-2 pb-3 gap-y-1">
          {calendarDays.map((day, i) => {
            if (!day) return <div key={`empty-${i}`} />

            const dateStr = toDateStr(year, month, day)
            const dayGames = gamesByDate[dateStr] ?? []
            const hasHeroes = dayGames.some(
              (g) => g.home_team === HEROES_TEAM || g.away_team === HEROES_TEAM,
            )
            const hasOther = dayGames.some(
              (g) => g.home_team !== HEROES_TEAM && g.away_team !== HEROES_TEAM,
            )
            const isSelected = selectedDay === day
            const isToday = today === day
            const dayOfWeek = i % 7

            return (
              <button
                key={day}
                onClick={() => setSelectedDay(isSelected ? null : day)}
                className="flex flex-col items-center py-1 rounded-xl transition-colors"
                style={{ backgroundColor: isSelected ? colors.brand.DEFAULT : 'transparent' }}
              >
                <span
                  className="text-xs font-semibold w-7 h-7 flex items-center justify-center rounded-full"
                  style={{
                    color: isSelected      ? '#fff'
                         : isToday        ? colors.brand.DEFAULT
                         : dayOfWeek === 0 ? colors.semantic.cancel
                         : dayOfWeek === 6 ? colors.semantic.info
                         : colors.text.primary,
                    fontWeight:     isToday ? 800 : undefined,
                    textDecoration: isToday && !isSelected ? 'underline' : undefined,
                  }}
                >
                  {day}
                </span>
                <div className="flex gap-0.5 h-1.5 items-center">
                  {hasHeroes && (
                    <span
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ backgroundColor: isSelected ? 'rgba(255,255,255,0.8)' : colors.brand.accent }}
                    />
                  )}
                  {hasOther && (
                    <span
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ backgroundColor: isSelected ? 'rgba(255,255,255,0.4)' : colors.text.muted }}
                    />
                  )}
                </div>
              </button>
            )
          })}
        </div>
      </div>

      {/* 범례 */}
      <div className="flex items-center gap-4 px-5 mt-2">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: colors.brand.accent }} />
          <span className="text-[10px]" style={{ color: colors.text.muted }}>히어로즈</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: colors.text.muted }} />
          <span className="text-[10px]" style={{ color: colors.text.muted }}>다른 경기</span>
        </div>
      </div>

      {/* 선택된 날짜 경기 목록 */}
      {selectedDay && (
        <div className="mx-4 mt-3">
          {loading ? (
            <LoadingState className="py-8" />
          ) : selectedGames.length === 0 ? (
            <LoadingState message="경기가 없는 날입니다." className="py-8" />
          ) : (
            <div className="rounded-2xl overflow-hidden" style={{ backgroundColor: colors.bg.surface }}>
              {selectedGames.map((game, i) => (
                <GameListItem
                  key={game.game_id}
                  game={game}
                  isLast={i === selectedGames.length - 1}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
