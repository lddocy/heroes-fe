import { colors } from '../../../lib/colors'
import type { BatterStat } from '../../../types/stats'

interface BatterTableProps {
  batters: BatterStat[]
}

const HEADERS = ['#', '선수/팀', '타율', 'G', 'H', 'HR', 'RBI']
const GRID = 'grid-cols-[1.5rem_1fr_3.5rem_2rem_2rem_2rem_2rem]'

export function BatterTable({ batters }: BatterTableProps) {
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

      {batters.slice(0, 20).map((b, i) => (
        <div
          key={b.playerId}
          className={`grid ${GRID} gap-x-2 px-3 py-2.5`}
          style={{ borderBottom: i < 19 ? `1px solid ${colors.bg.elevated}` : 'none' }}
        >
          <span className="text-xs text-center font-bold" style={{ color: colors.text.muted }}>{i + 1}</span>
          <div className="flex flex-col min-w-0">
            <span className="text-sm font-semibold truncate" style={{ color: colors.text.primary }}>{b.playerName}</span>
            <span className="text-[10px]" style={{ color: colors.text.muted }}>{b.team}</span>
          </div>
          <span className="text-sm font-black text-center" style={{ color: colors.brand.accent }}>
            {Number(b.avg).toFixed(3)}
          </span>
          <span className="text-xs text-center" style={{ color: colors.text.secondary }}>{b.games}</span>
          <span className="text-xs text-center" style={{ color: colors.text.secondary }}>{b.hits}</span>
          <span className="text-xs text-center" style={{ color: colors.text.secondary }}>{b.homeRuns}</span>
          <span className="text-xs text-center" style={{ color: colors.text.secondary }}>{b.rbi}</span>
        </div>
      ))}
    </>
  )
}
