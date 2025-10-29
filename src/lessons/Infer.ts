//(a: boolean, b: string) => T

//

// type isStringArray<T> = T extends (infer R)[]
//   ? R extends string | number
//     ? true
//     : false
//   : false

// type Test = isStringArray<[1234, 123]>

type GetPrefix<T> = T extends `${string}:${infer R}` ? `get:${R}` : never

const role = 'role:admin'
const roleUser = 'role:user'

type Role = GetPrefix<typeof role>
type RoleUser = GetPrefix<typeof roleUser>

type Split<T> = T extends `${infer S1}.${infer S2}.${infer S3}`
  ? [S1, S2, S3]
  : never

type Test = Split<'a.b.c'>

type GetValues<T> = T extends { [key in string]: infer R }
  ? R extends string
    ? R
    : never
  : never

const data = {
  user: 'Alex',
  age: 20,
  hasCar: true,
}

type Test2 = GetValues<typeof data>

type Test3 = string | never

type MyReturnType<T> = T extends () => infer R ? R : never

type Test4 = MyReturnType<() => string> //string
type Test5 = MyReturnType<() => number> //number

function getUser(id: number) {}
function getAdmin(id: string) {}

type MyParams<T> = T extends (id: infer R) => unknown ? R : never

type Test6 = MyParams<typeof getUser> //number
type Test7 = MyParams<typeof getAdmin> //string

function createStreetLight<C extends string>(
  colors: C[],
  defaultColor?: NoInfer<C>
): C {
  return defaultColor
}

// const t1 = createStreetLight(['red', 'green', 'blue'], 'red')
// const t2 = createStreetLight(['red', 'green', 'blue'], 'orange')

// function getData<const T>(options: { role: NoInfer<T>; allRoles: T[] }): T {}

// getData({ role: 'admin', allRoles: ['admin', 'user'] })

// getData({ role: 'superadmin', allRoles: ['admin', 'user', 'moder'] })
