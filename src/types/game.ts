export interface Game {
  game_id: string
  date: string
  time: string
  status: '경기 전' | '진행 중' | '종료' | '취소' | '우천취소'
  stadium: string
  home_team: string
  away_team: string
  home_score: number | null
  away_score: number | null
  home_pitcher: string
  away_pitcher: string
  inning: string
  tv: string
  goods_no?: string | null
}
