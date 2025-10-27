import { Currency, games, type Game } from './data'

export function getGames(): Promise<Game[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(games)
    }, 1000)
  })
}

export const priceWithCurrency = (
  price: NonNullable<Game['price']>,
  currency: Game['currency']
) => {
  const currencySign = {
    [Currency.EUR]: '€',
    [Currency.USD]: '$',
  }

  return `${price} ${currencySign[currency]}`
}
