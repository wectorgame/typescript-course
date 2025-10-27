export const enum Currency {
  EUR = 'EUR',
  USD = 'USD',
}

export type Game = {
  id: number
  name: string
  description?: string
  version?: string
  price?: number
  forKids: boolean
  tags: string[]
  currency: Currency
}

export const games: Game[] = [
  {
    id: 1,
    name: 'Game 1',
    description: 'Description 1',
    version: '1.0.0',
    price: 100,
    forKids: true,
    tags: ['tag1', 'tag2'],
    currency: Currency.USD,
  },
  {
    id: 2,
    name: 'Game 2',
    description: 'Description 2',
    version: '2.0.0',
    price: 200,
    forKids: false,
    tags: ['tag3', 'tag4'],
    currency: Currency.EUR,
  },
]
