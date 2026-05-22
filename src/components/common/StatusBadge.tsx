import { colors } from '../../lib/colors'
import { STATUS_COLOR } from '../../lib/constants'

interface StatusBadgeProps {
  status: string
  inning?: string
}

export function StatusBadge({ status, inning }: StatusBadgeProps) {
  const color = STATUS_COLOR[status] ?? colors.text.muted
  const label = status === '진행 중' && inning ? `LIVE ${inning}` : status

  return (
    <span
      className="px-2 py-0.5 rounded-full text-[10px] font-bold"
      style={{ backgroundColor: `${color}20`, color }}
    >
      {label}
    </span>
  )
}
