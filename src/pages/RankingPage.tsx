import { useState, useEffect } from 'react'
import { getTeamRanking } from '../api/ranking'
import { LoadingState } from '../components/common/LoadingState'
import { RankingTable } from '../components/features/ranking/RankingTable'
import type { TeamRanking } from '../types/ranking'

export default function RankingPage() {
  const [teams, setTeams] = useState<TeamRanking[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getTeamRanking()
      .then(setTeams)
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <LoadingState />

  return (
    <div className="px-4 py-4">
      <RankingTable teams={teams} />
    </div>
  )
}
