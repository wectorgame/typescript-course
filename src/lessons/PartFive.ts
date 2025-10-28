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
