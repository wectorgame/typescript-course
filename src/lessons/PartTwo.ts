const Store = (): { userName: string } | null => {
  return null
}

const getUserName = (): string | never => {
  const data = Store()

  if (data) {
    return data.userName
  }
  throw new Error('User not found')
}

function saveUserName(value: string, onSaved: () => void) {
  onSaved()
}

saveUserName('John Doe', () => {
  console.log('User saved')
})

saveUserName('John Doe', () => {
  console.log('User saved')
  return '12343124213'
})
try {
} catch (error) {
  if (error instanceof Error && typeof error.message === 'string') {
    console.log(error.message)
  }
}

function test1(): any {
  return 1
}
function test2(): unknown {
  return 1
}

test1() + 41324132

const data = test2()

if (typeof data === 'number') {
  data + 41324132
}

if (
  data instanceof Object &&
  'test' in data &&
  typeof data.test === 'function'
) {
  data.test()
}

type Currency = 'EUR' | 'USD' | 'RUB'

function getCurrencyChar(currency: Currency): string | never {
  switch (currency) {
    case 'EUR':
      return '€'
    case 'USD':
      return '$'
    case 'RUB':
      return '₽'
    default:
      throw new Error('Invalid currency')
  }
}

type MyError = { message: string; status: number; trace: string }

function isMyError(value: unknown): value is MyError {
  return value instanceof Object && 'message' in value && 'status' in value
}

try {
  //
} catch (error) {
  if (isMyError(error)) {
    console.log(error.message)
  }
}

const SUPPORTED_LANG = ['en', 'ru', 'de'] as const

const status = {
  200: 'OK',
  400: 'Bad Request',
} as const

function getText(lang: typeof SUPPORTED_LANG) {}

type Todo = {
  readonly title: string
}

const todo: Readonly<Todo> = {
  title: 'Buy milk',
}

// todo.title = 'Buy232ead'

//tuple

const fefeq: [number, number] = [1, 2]

function plural(value: number, arr: [string, string, string]) {
  ///
}

const PLURAL: [string, string, string] = ['товар', 'товара', 'товаров']

plural(3, PLURAL)
plural(1, PLURAL)
plural(5, PLURAL)

//typeof keyof
//mapped types

type qwert = {
  name: string
  age: number
}

type Test = keyof qwert

const test: Test = 'name'

const SETTINGS = {
  maxDuration: 5000,
  control: ['play', 'pause', 'stop'],
}

type Settings = typeof SETTINGS

function renderVideoElement(settings: Settings) {}

renderVideoElement({ maxDuration: 12, control: ['play'] })

type UserBalanceReturnData = {
  id: number
  balance: number
  currency: string
}

function getUserBalance(id: number, name: string) {
  return { id: 0, balance: 100, currency: 'USD' }
}

type Params = Parameters<typeof getUserBalance>

const balance = getUserBalance(1, 'John')

function renderBalance() {
  //  balance: ReturnType<typeof getUserBalance>
  // balance: typeof balance
  console.log(balance.balance)
}

type Handler = ReturnType<typeof getUserBalance>

type UserAlex = {
  name: string
  age: number
}

const sdgad = {
  name: 'alex',
  age: 20,
}

type testKeyof = keyof typeof sdgad


//mapped types
type Configs = {
  ageTime: number
  animationDelay: number
}

type Cfg = {
  //[key in string as `get${Capitalize<key>}`]: number | string
  [key in keyof Configs]: number | string
}

const configs: Record<string, number | string> = {
  ageTime: 10,
  animationDelay: 50,
}
