// function wrapInArray<T>(value: T): T[] {
//   return Array.isArray(value) ? value : [value]
// }

// const singleNumber: number[] = wrapInArray(1)
// const singleString = wrapInArray('1')

// type User1<T> = {}

// interface User<T> {}

// function createUser<T>() {}

// const user4 = <T>() => {}

// function getUser(name: string, age: number) {
//   return {
//     balance: 0,
//     currency: 'USD',
//     lang: 'Enlgish',
//     name,
//     age,
//   }
// }

// const alex = getUser('alex', 20)
// const bob = getUser('bob', 30)

// type User<Name = string, Age = number> = {
//   balance: number
//   currency: 'RUB' | 'USD'
//   lang: 'Enlgish' | 'Russian'
//   name: Name
//   age: Age
// }

// type Alex = User<'Alex', 20>
// type Bob = User<'Bob', 30>

// type Alex2 = User<'20'>

// function wrapInArray<T>(value: T): T[] | T {
//   return Array.isArray(value) ? value : [value]
// }

// const singleNumber = wrapInArray(1)
// const singleString = wrapInArray('1')

// const singleNumber2 = wrapInArray(1)
// const singleString2 = wrapInArray('1')

// const array = wrapInArray<number[]>([1, 2, 3])

// const wrapInArray = <T extends string | number | number[] | string[]>(
//   value: T
// ): T[] => {
//   return (Array.isArray(value) ? value : [value]) as T[]
// }

// wrapInArray(1)
// wrapInArray('1')

// wrapInArray<number[]>([1, 2, 3])

// const emToPx = <T extends string | number>(value: T): T => {
//   if (typeof value === 'string') {
//     return '16px' as T
//   }

//   return 16 as T
// }

// const px1 = emToPx<number>(1)
// const px2 = emToPx<string>('1em')

// const config = {
//   setting: '43214231',
//   api: '42134123',
// }

// function test<T extends keyof typeof config>(key: T) {}

// test('setting')
// test('api')

// const getValueFromOBject = <T extends object, R extends keyof T>(
//   obj: T,
//   key: R
// ) => {
//   return obj[key]
// }

// const alex = {
//   id: 1,
//   name: 'alex',
//   age: 20,
//   hasCar: true,
// }

// getValueFromOBject(alex, 'name')

// function updateValue<
//   Obj extends object,
//   Key extends Exclude<keyof Obj, 'id'>,
//   Value extends Obj[Key],
//   defaultValue extends Obj[Exclude<keyof Obj, 'id'>]
// >(obj: Obj, key: Key, value: Value, defaultValue: defaultValue) {
//   obj[key] = value
// }

// updateValue(alex, 'name', 'asddsa', 312312)

// function createConfig<T>(config: T): T {
//   return config
// }

// const config = createConfig({
//   url: 'https://example.com',
//   method: 'GET',
// } as const)

// const config2 = createConfig(['dark', 'light'] as const)

// config2[0]

// function extendConfig<T>(config: T): T & { extend: true } {
//   return { ...config, extend: true }
// }

// const cfg1 = extendConfig({
//   status: 'ok',
// })

// function customService<T extends string>(keys: T[]) {
//   function save(key: T, data) {}
//   function getData(key: T) {

//     //logic
//    /
//   }
//   return { save, getData }
// }

// const serviceUtils = customService(['userId', 'videoId'])

// serviceUtils.save('usewqerId1212', {})
// serviceUtils.getData('usesrId333')
