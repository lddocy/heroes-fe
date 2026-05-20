import { useState, useEffect } from 'react'
import { getTeamRanking } from '../api/ranking'
import type { TeamRanking } from '../types/ranking'

const HEROES_TEAM = '키움'

export default function RankingPage() {
  const [teams, setTeams] = useState<TeamRanking[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getTeamRanking()
      .then(setTeams)
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center pt-20 text-gray-400 text-sm">
        불러오는 중...
      </div>
    )
  }

  return (
    <div className="px-4 py-4">
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        {/* 헤더 */}
        <div className="grid grid-cols-[2rem_1fr_2rem_2rem_2rem_2rem_3rem_3rem] gap-x-2 px-3 py-2 bg-gray-50 border-b border-gray-100">
          <span className="text-[10px] font-semibold text-gray-400 text-center">순위</span>
          <span className="text-[10px] font-semibold text-gray-400">팀</span>
          <span className="text-[10px] font-semibold text-gray-400 text-center">승</span>
          <span className="text-[10px] font-semibold text-gray-400 text-center">패</span>
          <span className="text-[10px] font-semibold text-gray-400 text-center">무</span>
          <span className="text-[10px] font-semibold text-gray-400 text-center">GB</span>
          <span className="text-[10px] font-semibold text-gray-400 text-center">승률</span>
          <span className="text-[10px] font-semibold text-gray-400 text-center">연속</span>
        </div>

        {teams.map((team) => {
          const isHeroes = team.teamName === HEROES_TEAM
          return (
            <div
              key={team.teamName}
              className={`grid grid-cols-[2rem_1fr_2rem_2rem_2rem_2rem_3rem_3rem] gap-x-2 px-3 py-3 border-b border-gray-50 last:border-0 ${
                isHeroes ? 'bg-red-50' : ''
              }`}
            >
              <span
                className={`text-sm font-black text-center ${isHeroes ? 'text-[#570514]' : 'text-gray-500'}`}
              >
                {team.rankNo}
              </span>
              <span className={`text-sm font-semibold ${isHeroes ? 'text-[#570514]' : 'text-gray-800'}`}>
                {team.teamName}
              </span>
              <span className="text-sm text-gray-700 text-center">{team.wins}</span>
              <span className="text-sm text-gray-700 text-center">{team.losses}</span>
              <span className="text-sm text-gray-700 text-center">{team.ties}</span>
              <span className="text-sm text-gray-500 text-center">
                {Number(team.gamesBehind) === 0 ? '-' : team.gamesBehind}
              </span>
              <span className="text-sm text-gray-700 text-center">
                {Number(team.winPct).toFixed(3)}
              </span>
              <span className="text-[11px] text-gray-500 text-center">{team.streak}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
