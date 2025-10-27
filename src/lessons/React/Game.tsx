import type { Game } from './data'

interface GameProps {
  game: Game
  isAdult: boolean
}

export const GameComponent = ({ game, isAdult }: GameProps) => {
  const renderTags = (tags: NonNullable<Game['tags']>) => {
    return tags.map((tag) => (
      <span key={tag} className="tag">
        {tag}
      </span>
    ))
  }

  if (!game.forKids && !isAdult) {
    return (
      <div className="game-restricted">
        <h1>Вам не доступна эта игра</h1>
      </div>
    )
  }

  return (
    <div className="game" key={game.id}>
      <h1 className="game-title">{game.name}</h1>
      {game.description && <p className="game-description">{game.description}</p>}
      {game.version && <p className="game-version">Версия: {game.version}</p>}
      {game.price && <p className="game-price">Цена: {game.price}₽</p>}
      <div className="game-tags">{renderTags(game.tags)}</div>
    </div>
  )
}

