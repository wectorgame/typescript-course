import { useEffect, useState } from 'react'
import { AdultQuestion } from './AdultQuestion'
import { GameComponent } from './Game'
import type { Game } from './data'
import { getGames } from './utils'

export const ReactLessons = () => {
  const [isAdult, setIsAdult] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const [games, setGames] = useState<Game[]>([])

  useEffect(() => {
    setIsLoading(true)
    getGames().then((games) => {
      setGames(games)
      setIsLoading(false)
    })
  }, [])

  if (isLoading) {
    return <div>Loading...</div>
  }

  return (
    <div>
      {games.map((game) => (
        <GameComponent key={game.id} game={game} isAdult={isAdult} />
      ))}
      <AdultQuestion setIsAdult={setIsAdult} />
    </div>
  )
}
