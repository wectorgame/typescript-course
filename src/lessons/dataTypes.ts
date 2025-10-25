const o1: number = 20 // NaN Infinity
const o2: string = 'fdsafasdfsadf'
const o3: boolean = true
const o4: null = null
const o5: undefined = undefined
const o6: any = true

// let o8 = 21341234213

// o8='ewrqrqewrqew'
// o6[0]
// o6.charAt(123)

// o3[0]
// o1.charAt(123)
// o2.charAt(123)

function o7(a: number, b: string, c: boolean): string {
  return 'default string'
  // return [1, 2, 3].map()
}

function o9_func(a: number, b: string, c: boolean): string {
  return 'fadsfasdfas'
}

const o9: { name: string; age: number; car: { color: string } } = {
  name: 'alex',
  age: 20,
  car: { color: 'red' },
}

interface User {
  name: string
  age: number
  car: { color: string }
}

interface User2 {
  name: string
  age: number
  car?: { color: string }
}

const o10: User2 = {
  name: 'alex',
  age: 20,
  car: { color: 'red' },
}

const o11: string[] = ['1', '2', '3']
const o12: Array<number> = [1, 2, 3]

type o13_config = { status: string }

const enum Status2 {
  OK = 'ok',
  WARNING = 'warning',
}

type o13_getMoreInfo = { data: number }

type o13 = {
  name: string
  age: number
  hasJob: boolean
  getMoreInfo?: (config: o13_config) => o13_getMoreInfo | null
}

type o13FunctionData = ReturnType<NonNullable<o13['getMoreInfo']>>

const o13: o13[] = [
  {
    name: 'alex',
    age: 20,
    hasJob: true,
    getMoreInfo: (config: o13_config) => {
      if (config.status === 'ok') {
        return { data: 123432 }
      } else {
        return { data: 3241341 }
      }
    },
  },
]

function o14(config: o13_config): o13_getMoreInfo | null | undefined {
  if (config.status === 'ok') {
    return { data: 123432 }
  } else if (config.status === 'false') {
    return undefined
  } else {
    return null
  }
}

function o15(config: o13_config): string | number {
  if (config.status === 'ok') {
    return '123123123'
  } else {
    return 123123
  }
}

const age = o15({ status: 'ok' })

if (typeof age === 'string') {
  age.charAt(123)
} else if (typeof age === 'number') {
  age.toFixed(2)
}

type o15_Car = {
  color: string
  speed: number
  left: boolean
}

type o16_User = {
  name: string
  age: number
}

//type o16_User2 = o15_Car & o16_User

interface o16_User2 extends o15_Car, o16_User {}

const renderUser = (user: o16_User) => {}

const renderCar = (car: o15_Car) => {}

const renderUserCar = (user: o16_User2) => {}

function o18(status: 'error' | 'ok') {
  if (status === 'error') {
  } else if (status === 'ok') {
  }
}

o18('ok')

const o19Result: boolean = o18('ok')

const o18Result2: any = o18('ok')

const o18Result3 = o18('ok') as unknown as { name: string }

const one = [] as unknown as boolean

const two = {} as unknown as boolean

// ;(two as unknown as { name: string }).name
// (one as unknown as [1,2,3,5])[1]

const enum Status {
  NOT_FOUND = 400,
  OK = 200,
  ERROR = 500,
}

const user = { name: 'alex', age: 20 }

const enum user2 {
  name = 'alex',
  age = 20,
}

if (user2.name === 'alex') {
}

const alex = 'alex'

type User019 = Required<{
  name?: string
  age?: number
  hasCar?: boolean
}>

const hello: Readonly<{
  test: string
}> = {
  test: '41234124124',
}

hello.test = '5125235213'

type User020 = Pick<User019, 'name' | 'age'>

type User21 = Omit<User019, 'hasCar'>
