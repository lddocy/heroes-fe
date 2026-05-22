import { useState, useEffect } from 'react'
import { getBatterStats, getPitcherStats } from '../api/stats'
import { LoadingState } from '../components/common/LoadingState'
import { BatterTable } from '../components/features/stats/BatterTable'
import { PitcherTable } from '../components/features/stats/PitcherTable'
import { colors } from '../lib/colors'
import type { BatterStat, PitcherStat } from '../types/stats'

type Tab = 'batter' | 'pitcher'

const BATTER_SORTS = [
  { key: 'avg',      label: '타율'     },
  { key: 'homeRuns', label: '홈런'     },
  { key: 'rbi',      label: '타점'     },
  { key: 'hits',     label: '안타'     },
]

const PITCHER_SORTS = [
  { key: 'era',         label: '평균자책' },
  { key: 'wins',        label: '승'       },
  { key: 'saves',       label: '세이브'   },
  { key: 'strikeouts',  label: '삼진'     },
]

export default function StatsPage() {
  const [tab, setTab] = useState<Tab>('batter')
  const [batterSort, setBatterSort] = useState('avg')
  const [pitcherSort, setPitcherSort] = useState('era')
  const [batters, setBatters] = useState<BatterStat[]>([])
  const [pitchers, setPitchers] = useState<PitcherStat[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (tab === 'batter') {
      getBatterStats(batterSort).then(setBatters).finally(() => setLoading(false))
    } else {
      getPitcherStats(pitcherSort).then(setPitchers).finally(() => setLoading(false))
    }
  }, [tab, batterSort, pitcherSort])

  const switchTab = (t: Tab) => { setTab(t); setLoading(true) }
  const switchBatterSort = (key: string) => { setBatterSort(key); setLoading(true) }
  const switchPitcherSort = (key: string) => { setPitcherSort(key); setLoading(true) }

  return (
    <div className="pb-4">
      <div className="flex mx-4 mt-4 rounded-xl overflow-hidden">
        {(['batter', 'pitcher'] as Tab[]).map((t) => (
          <button
            key={t}
            className="flex-1 py-2.5 text-sm font-semibold transition-colors"
            style={{
              background: tab === t
                ? 'linear-gradient(135deg, #570514 0%, #8B1535 100%)'
                : 'transparent',
              color: tab === t ? '#fff' : colors.text.muted,
            }}
            onClick={() => switchTab(t)}
          >
            {t === 'batter' ? '타자' : '투수'}
          </button>
        ))}
      </div>

      <div className="flex gap-2 px-4 mt-3 overflow-x-auto no-scrollbar">
        {(tab === 'batter' ? BATTER_SORTS : PITCHER_SORTS).map(({ key, label }) => {
          const active = tab === 'batter' ? batterSort === key : pitcherSort === key
          return (
            <button
              key={key}
              onClick={() => tab === 'batter' ? switchBatterSort(key) : switchPitcherSort(key)}
              className="shrink-0 px-3 py-1 rounded-full text-xs font-semibold border transition-colors"
              style={{
                backgroundColor: active ? colors.brand.accent : 'transparent',
                borderColor:      active ? colors.brand.accent : colors.bg.border,
                color:            active ? '#fff' : colors.text.muted,
              }}
            >
              {label}
            </button>
          )
        })}
      </div>

      <div className="mx-4 mt-3 rounded-2xl overflow-hidden">
        {loading ? (
          <LoadingState />
        ) : tab === 'batter' ? (
          <BatterTable batters={batters} />
        ) : (
          <PitcherTable pitchers={pitchers} />
        )}
      </div>
    </div>
  )
}
