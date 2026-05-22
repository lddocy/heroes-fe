import type { Game } from '../../../types/game'
import { getTeamLogo } from '../../../lib/teamLogo'
import { StatusBadge } from '../../common/StatusBadge'
import { colors } from '../../../lib/colors'

interface OtherGameCardProps {
  game: Game
  isLast?: boolean
}

function TeamLogoName({ name }: { name: string }) {
  const logo = getTeamLogo(name)
  return (
    <div className="flex flex-col items-center gap-0.5 w-14">
      {logo
        ? <img src={logo} alt={name} className="w-7 h-7 object-contain" />
        : <span className="w-7 h-7" />
      }
      <span
        className="text-xs font-semibold text-center leading-tight"
        style={{ color: colors.text.primary }}
      >
        {name}
      </span>
    </div>
  )
}

export function OtherGameCard({ game, isLast }: OtherGameCardProps) {
  const hasScore = game.home_score !== null && game.away_score !== null

  return (
    <div
      className="flex items-center px-4 py-3"
      style={{ borderBottom: isLast ? 'none' : `1px solid ${colors.bg.border}` }}
    >
      <div className="flex-1 flex items-center justify-center gap-2">
        <TeamLogoName name={game.away_team} />
        <div
          className="flex items-center gap-1.5 text-base font-black w-12 justify-center"
          style={{ color: colors.text.primary }}
        >
          <span>{hasScore ? game.away_score : '-'}</span>
          <span className="font-light text-sm" style={{ color: colors.bg.elevated }}>:</span>
          <span>{hasScore ? game.home_score : '-'}</span>
        </div>
        <TeamLogoName name={game.home_team} />
      </div>
      <div className="flex flex-col items-end gap-1 shrink-0 ml-2">
        <StatusBadge status={game.status} inning={game.inning} />
        <span className="text-[10px]" style={{ color: colors.text.muted }}>{game.stadium}</span>
      </div>
    </div>
  )
}
