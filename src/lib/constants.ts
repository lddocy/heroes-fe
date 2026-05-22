import { colors } from './colors'

export const HEROES_TEAM = '키움'

export const STATUS_COLOR: Record<string, string> = {
  '진행 중':  colors.semantic.live,
  '종료':     colors.text.muted,
  '경기 전':  colors.semantic.upcoming,
  '취소':     colors.semantic.cancel,
  '우천취소': colors.semantic.info,
}
