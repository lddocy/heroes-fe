import { colors } from '../../../lib/colors'
import type { PitcherStat } from '../../../types/stats'

interface PitcherTableProps {
  pitchers: PitcherStat[]
}

const HEADERS = ['#', '선수/팀', 'ERA', 'G', 'W', 'SV', 'K']
const GRID = 'grid-cols-[1.5rem_1fr_3rem_2rem_2rem_2rem_2rem]'

export function PitcherTable({ pitchers }: PitcherTableProps) {
  return (
    <>
      <div
        className={`grid ${GRID} gap-x-2 px-3 py-2`}
        style={{ borderBottom: `1px solid ${colors.bg.elevated}` }}
      >
        {HEADERS.map((h) => (
          <span key={h} className="text-[10px] font-semibold text-center" style={{ color: colors.text.muted }}>
            {h}
          </span>
        ))}
      </div>

      {pitchers.slice(0, 20).map((p, i) => (
        <div
          key={p.playerId}
          className={`grid ${GRID} gap-x-2 px-3 py-2.5`}
          style={{ borderBottom: i < 19 ? `1px solid ${colors.bg.elevated}` : 'none' }}
        >
          <span className="text-xs text-center font-bold" style={{ color: colors.text.muted }}>{i + 1}</span>
          <div className="flex flex-col min-w-0">
            <span className="text-sm font-semibold truncate" style={{ color: colors.text.primary }}>{p.playerName}</span>
            <span className="text-[10px]" style={{ color: colors.text.muted }}>{p.team}</span>
          </div>
          <span className="text-sm font-black text-center" style={{ color: colors.brand.accent }}>
            {Number(p.era).toFixed(2)}
          </span>
          <span className="text-xs text-center" style={{ color: colors.text.secondary }}>{p.games}</span>
          <span className="text-xs text-center" style={{ color: colors.text.secondary }}>{p.wins}</span>
          <span className="text-xs text-center" style={{ color: colors.text.secondary }}>{p.saves}</span>
          <span className="text-xs text-center" style={{ color: colors.text.secondary }}>{p.strikeouts}</span>
        </div>
      ))}
    </>
  )
}
