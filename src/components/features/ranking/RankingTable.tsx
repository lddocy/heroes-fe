import { colors } from '../../../lib/colors'
import { HEROES_TEAM } from '../../../lib/constants'
import type { TeamRanking } from '../../../types/ranking'

interface RankingTableProps {
  teams: TeamRanking[]
}

const HEADERS = ['순위', '팀', '승', '패', '무', 'GB', '승률', '연속']
const GRID = 'grid-cols-[2rem_1fr_2rem_2rem_2rem_2rem_3rem_3rem]'

export function RankingTable({ teams }: RankingTableProps) {
  return (
    <div className="rounded-2xl overflow-hidden">
      <div
        className={`grid ${GRID} gap-x-2 px-3 py-2`}
        style={{ borderBottom: `1px solid ${colors.bg.border}` }}
      >
        {HEADERS.map((h, i) => (
          <span
            key={h}
            className={`text-[10px] font-semibold ${i > 0 ? 'text-center' : ''}`}
            style={{ color: colors.text.muted }}
          >
            {h}
          </span>
        ))}
      </div>

      {teams.map((team, idx) => {
        const isHeroes = team.teamName === HEROES_TEAM
        return (
          <div
            key={team.teamName}
            className={`grid ${GRID} gap-x-2 px-3 py-3`}
            style={{
              borderBottom: idx < teams.length - 1 ? `1px solid ${colors.bg.border}` : 'none',
              backgroundColor: isHeroes ? `${colors.brand.accent}10` : 'transparent',
            }}
          >
            <span
              className="text-sm font-black text-center"
              style={{ color: isHeroes ? colors.brand.accent : colors.text.muted }}
            >
              {team.rankNo}
            </span>
            <span
              className="text-sm font-semibold"
              style={{ color: isHeroes ? colors.brand.accent : colors.text.primary }}
            >
              {team.teamName}
            </span>
            <span className="text-sm text-center" style={{ color: colors.text.secondary }}>{team.wins}</span>
            <span className="text-sm text-center" style={{ color: colors.text.secondary }}>{team.losses}</span>
            <span className="text-sm text-center" style={{ color: colors.text.secondary }}>{team.ties}</span>
            <span className="text-sm text-center" style={{ color: colors.text.muted }}>
              {Number(team.gamesBehind) === 0 ? '-' : team.gamesBehind}
            </span>
            <span className="text-sm text-center" style={{ color: colors.text.secondary }}>
              {Number(team.winPct).toFixed(3)}
            </span>
            <span className="text-[11px] text-center" style={{ color: colors.text.muted }}>{team.streak}</span>
          </div>
        )
      })}
    </div>
  )
}
