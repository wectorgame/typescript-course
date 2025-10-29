//valueof

type User = {
  name: string
  age: number
}

type ValueOf<T extends Record<string, unknown>> = T[keyof T]

const alex = {
  name: 'alex',
  age: 20,
  hasCar: true,
}

type AlexType = ValueOf<typeof alex>

//conditional types

type IsNumber<T> = T extends number ? true : false

type isStringOrNumber<T> = T extends string ? true : IsNumber<T>

const wrapInArray = <T extends string | string[]>(
  value: T
): T extends unknown[] ? T : T[] => {
  return (Array.isArray(value) ? value : [value]) as T extends unknown[]
    ? T
    : T[]
}

const singleNumber = wrapInArray(1)
const singleString = wrapInArray('1')

//шаблонный строковый тип

type GetRole<T extends string> = `role:${T}`

type AdminRole = GetRole<'admin'>
type UserRole = GetRole<'user'>

type FileExtension = 'jpg' | 'png' | 'jpeg'

type FileName = `${string}.${FileExtension}`

const file1: FileName = 'alex.jpg'
const file2: FileName = 'alex.png'
const file3: FileName = 'alex.jpeg'

type isWorldWithHello<T> = T extends `Hello${string}` ? true : false

type Test2 = isWorldWithHello<'Hello'>
type Test3 = isWorldWithHello<'531251252'>

type IsIpAddress<T> = T extends `${number}.${number}.${number}.${number}`
  ? true
  : false
type test4 = IsIpAddress<'127.0.0.1'>

//индексные типы

// type Obj = {
//   name: string
//   age: number
// }

// type Test1 = Obj[keyof Obj]

// type Tuple = [number, string, boolean]

// const Arr: Tuple = [1, '2', true]

// type Test5 = (typeof Arr)[0]

// const users = [1234, 'alex', 'bob', 'john'] as const

// type Test6 = (typeof users)[number]

// function customService<const T extends unknown[]>(keys: T) {
//   function save<D>(key: T[number], data: D) {}
//   function get(key: T[number]) {}

//   return { save, get }
// }

// const serviceUtils = customService(['user', 'admin', 1] as const)

// serviceUtils.save('user', { name: 'alex', age: 20 })

// promise

// function getUser() {
//   return Promise.resolve({ name: 'alex', age: 20 })
// }

// const test = getUser()

// function renderUser(users: Awaited<ReturnType<typeof getUser>>) {
//   console.log(users)
// }

// function promiseWrapper<T>(promise: Promise<T>) {
//   return promise.then((data) => transform(data))
// }

// const prom = newPromise<string>((resolve) => {
//   resolve('Hello')
// })

// promiseWrapper(getUser())

// satisfies

// type PossibleUser = {
//   name: string | { first: string; last: string }
//   age: number | string
// }

// const myUser = {
//   name: 'alex',
//   age: 20,
// } satisfies PossibleUser

// myUser.age + 50

// type Colors = 'red' | 'green' | 'blue'
// type RGB = [red: number, green: number, blue: number]
// const palette = {
//   red: [255, 0, 0],
//   green: '#00ff00',
//   blue: [0, 0, 255],
//   //  ~~~~ The typo is now correctly detected
// } satisfies Record<Colors, string | RGB>
// // But we now have an undesirable error here - 'palette.green' "could" be of type RGB and
// // property 'toUpperCase' does not exist on type 'string | RGB'.
// const greenNormalized = palette.green.toUpperCase()

// recursive types

// type PossibleData =
//   | string
//   | number
//   | boolean
//   | PossibleData[]
//   | { [key: string]: PossibleData }
//   | (() => void)

// function parseData(data: PossibleData) {}

// parseData(1)
// parseData('1')
// parseData(true)
// parseData([1, 2, 3])
// parseData({ name: 'alex', age: 20 })
// parseData([
//   () => {
//     console.log('Hello')
//   },
//   () => {
//     console.log('Hello')
//   },
// ])

// type DeepPartial<T> = {
//   [K in keyof T]?: T[K] extends Record<string, unknown>
//     ? DeepPartial<T[K]>
//     : T[K]
// }

// type User8 = {
//   name: string
//   details: {
//     age: number
//     address: {
//       city: string
//     }
//   }
// }

// type PartialUser8 = DeepPartial<User8>

// const test123: PartialUser8 = {
//   name: 'alex',
//   details: {
//     age: 20,
//     address: {
//       city: 'Moscow',
//     },
//   },
// }

// type Statuses = 'success' | 'error' | 'pending'

// function renderGoodStatus(obj: Extract<Statuses, 'success'>) {
//   console.log('Good status')
// }

// type t0 = Exclude<'a' | 'b' | 'c', 'b'>
// type t1 = Extract<'a' | 'b' | 'c', 'b'>

// type FullData = {
//   userName: string | null
// }

// type Nullish = undefined | null

// type SecondComponentType = {
//   userName: Exclude<FullData['userName'], Nullish>
// }

// type Success = {
//   name: string
//   status: 200
//   hasCar: boolean
// }

// type ErrorData = {
//   text: string
//   status: 400 | 500
// }

// type Result = Success | ErrorData

// type Test = Exclude<Result, { hasCar: boolean }>
