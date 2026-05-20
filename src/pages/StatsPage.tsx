import { useState, useEffect } from 'react'
import { getBatterStats, getPitcherStats } from '../api/stats'
import { colors } from '../lib/colors'
import type { BatterStat, PitcherStat } from '../types/stats'

type Tab = 'batter' | 'pitcher'

const BATTER_SORTS = [
  { key: 'avg', label: '타율' },
  { key: 'homeRuns', label: '홈런' },
  { key: 'rbi', label: '타점' },
  { key: 'hits', label: '안타' },
]

const PITCHER_SORTS = [
  { key: 'era', label: '평균자책' },
  { key: 'wins', label: '승' },
  { key: 'saves', label: '세이브' },
  { key: 'strikeouts', label: '삼진' },
]

export default function StatsPage() {
  const [tab, setTab] = useState<Tab>('batter')
  const [batterSort, setBatterSort] = useState('avg')
  const [pitcherSort, setPitcherSort] = useState('era')
  const [batters, setBatters] = useState<BatterStat[]>([])
  const [pitchers, setPitchers] = useState<PitcherStat[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    setLoading(true)
    if (tab === 'batter') {
      getBatterStats(batterSort)
        .then(setBatters)
        .finally(() => setLoading(false))
    } else {
      getPitcherStats(pitcherSort)
        .then(setPitchers)
        .finally(() => setLoading(false))
    }
  }, [tab, batterSort, pitcherSort])

  return (
    <div className="pb-4">
      {/* 탭 */}
      <div className="flex mx-4 mt-4 rounded-xl overflow-hidden" style={{ backgroundColor: colors.bg.surface }}>
        {(['batter', 'pitcher'] as Tab[]).map((t) => (
          <button
            key={t}
            className="flex-1 py-2.5 text-sm font-semibold transition-colors"
            style={{
              backgroundColor: tab === t ? colors.brand.DEFAULT : 'transparent',
              color: tab === t ? '#fff' : colors.text.muted,
            }}
            onClick={() => setTab(t)}
          >
            {t === 'batter' ? '타자' : '투수'}
          </button>
        ))}
      </div>

      {/* 정렬 칩 */}
      <div className="flex gap-2 px-4 mt-3 overflow-x-auto no-scrollbar">
        {(tab === 'batter' ? BATTER_SORTS : PITCHER_SORTS).map(({ key, label }) => {
          const active = tab === 'batter' ? batterSort === key : pitcherSort === key
          return (
            <button
              key={key}
              onClick={() => tab === 'batter' ? setBatterSort(key) : setPitcherSort(key)}
              className="shrink-0 px-3 py-1 rounded-full text-xs font-semibold border transition-colors"
              style={{
                backgroundColor: active ? colors.brand.DEFAULT : 'transparent',
                borderColor: active ? colors.brand.DEFAULT : colors.bg.border,
                color: active ? '#fff' : colors.text.muted,
              }}
            >
              {label}
            </button>
          )
        })}
      </div>

      {/* 테이블 */}
      <div className="mx-4 mt-3 rounded-2xl overflow-hidden" style={{ backgroundColor: colors.bg.surface }}>
        {loading ? (
          <div className="py-12 text-center text-sm" style={{ color: colors.text.muted }}>불러오는 중...</div>
        ) : tab === 'batter' ? (
          <>
            <div className="grid grid-cols-[1.5rem_1fr_3.5rem_2rem_2rem_2rem_2rem] gap-x-2 px-3 py-2"
                 style={{ borderBottom: `1px solid ${colors.bg.elevated}` }}>
              {['#', '선수/팀', '타율', 'G', 'H', 'HR', 'RBI'].map((h) => (
                <span key={h} className="text-[10px] font-semibold text-center" style={{ color: colors.text.muted }}>{h}</span>
              ))}
            </div>
            {batters.slice(0, 20).map((b, i) => (
              <div key={b.playerId}
                   className="grid grid-cols-[1.5rem_1fr_3.5rem_2rem_2rem_2rem_2rem] gap-x-2 px-3 py-2.5"
                   style={{ borderBottom: i < 19 ? `1px solid ${colors.bg.elevated}` : 'none' }}>
                <span className="text-xs text-center font-bold" style={{ color: colors.text.muted }}>{i + 1}</span>
                <div className="flex flex-col min-w-0">
                  <span className="text-sm font-semibold truncate" style={{ color: colors.text.primary }}>{b.playerName}</span>
                  <span className="text-[10px]" style={{ color: colors.text.muted }}>{b.team}</span>
                </div>
                <span className="text-sm font-black text-center" style={{ color: colors.brand.light }}>
                  {Number(b.avg).toFixed(3)}
                </span>
                <span className="text-xs text-center" style={{ color: colors.text.secondary }}>{b.games}</span>
                <span className="text-xs text-center" style={{ color: colors.text.secondary }}>{b.hits}</span>
                <span className="text-xs text-center" style={{ color: colors.text.secondary }}>{b.homeRuns}</span>
                <span className="text-xs text-center" style={{ color: colors.text.secondary }}>{b.rbi}</span>
              </div>
            ))}
          </>
        ) : (
          <>
            <div className="grid grid-cols-[1.5rem_1fr_3rem_2rem_2rem_2rem_2rem] gap-x-2 px-3 py-2"
                 style={{ borderBottom: `1px solid ${colors.bg.elevated}` }}>
              {['#', '선수/팀', 'ERA', 'G', 'W', 'SV', 'K'].map((h) => (
                <span key={h} className="text-[10px] font-semibold text-center" style={{ color: colors.text.muted }}>{h}</span>
              ))}
            </div>
            {pitchers.slice(0, 20).map((p, i) => (
              <div key={p.playerId}
                   className="grid grid-cols-[1.5rem_1fr_3rem_2rem_2rem_2rem_2rem] gap-x-2 px-3 py-2.5"
                   style={{ borderBottom: i < 19 ? `1px solid ${colors.bg.elevated}` : 'none' }}>
                <span className="text-xs text-center font-bold" style={{ color: colors.text.muted }}>{i + 1}</span>
                <div className="flex flex-col min-w-0">
                  <span className="text-sm font-semibold truncate" style={{ color: colors.text.primary }}>{p.playerName}</span>
                  <span className="text-[10px]" style={{ color: colors.text.muted }}>{p.team}</span>
                </div>
                <span className="text-sm font-black text-center" style={{ color: colors.brand.light }}>
                  {Number(p.era).toFixed(2)}
                </span>
                <span className="text-xs text-center" style={{ color: colors.text.secondary }}>{p.games}</span>
                <span className="text-xs text-center" style={{ color: colors.text.secondary }}>{p.wins}</span>
                <span className="text-xs text-center" style={{ color: colors.text.secondary }}>{p.saves}</span>
                <span className="text-xs text-center" style={{ color: colors.text.secondary }}>{p.strikeouts}</span>
              </div>
            ))}
          </>
        )}
      </div>
    </div>
  )
}
