import { colors } from '../../../lib/colors'
import { HEROES_TEAM, STATUS_COLOR } from '../../../lib/constants'
import type { Game } from '../../../types/game'

interface GameListItemProps {
  game: Game
  isLast?: boolean
}

export function GameListItem({ game, isLast }: GameListItemProps) {
  const isHeroes = game.home_team === HEROES_TEAM || game.away_team === HEROES_TEAM
  const hasScore = game.home_score !== null && game.away_score !== null

  return (
    <div
      className="flex items-center px-4 py-3"
      style={{
        borderBottom: isLast ? 'none' : `1px solid ${colors.bg.border}`,
        backgroundColor: isHeroes ? `${colors.brand.DEFAULT}08` : undefined,
      }}
    >
      <span
        className="w-12 text-right text-sm font-semibold mr-2"
        style={{
          color: isHeroes && game.away_team === HEROES_TEAM
            ? colors.brand.accent
            : colors.text.secondary,
        }}
      >
        {game.away_team}
      </span>

      <div className="flex items-center gap-1.5 w-16 justify-center">
        {hasScore ? (
          <>
            <span className="text-sm font-black" style={{ color: colors.text.primary }}>
              {game.away_score}
            </span>
            <span className="text-xs" style={{ color: colors.bg.border }}>:</span>
            <span className="text-sm font-black" style={{ color: colors.text.primary }}>
              {game.home_score}
            </span>
          </>
        ) : (
          <span className="text-xs font-medium" style={{ color: colors.text.muted }}>
            {game.time}
          </span>
        )}
      </div>

      <span
        className="w-12 text-left text-sm font-semibold ml-2"
        style={{
          color: isHeroes && game.home_team === HEROES_TEAM
            ? colors.brand.accent
            : colors.text.secondary,
        }}
      >
        {game.home_team}
      </span>

      <div className="flex flex-col items-end ml-auto shrink-0">
        <span
          className="text-[10px] font-bold"
          style={{ color: STATUS_COLOR[game.status] ?? colors.text.muted }}
        >
          {game.status}
        </span>
        <span className="text-[10px]" style={{ color: colors.text.muted }}>
          {game.stadium}
        </span>
      </div>
    </div>
  )
}
