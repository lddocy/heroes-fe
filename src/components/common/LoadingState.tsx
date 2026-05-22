import { colors } from '../../lib/colors'

interface LoadingStateProps {
  message?: string
  className?: string
}

export function LoadingState({ message = '불러오는 중...', className = 'py-12' }: LoadingStateProps) {
  return (
    <div
      className={`flex items-center justify-center text-sm ${className}`}
      style={{ color: colors.text.muted }}
    >
      {message}
    </div>
  )
}
