function assertExastiveness(arg: never): never

declare module '*.scss' {
  const content: Record<string, string>
  export default content
}

declare module '*.css' {
  const content: Record<string, string>
  export default content
}

declare module '*.svg' {
  const content: string
  export default content
}

declare module 'text-width' {
  type WeightRange = 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900
  export function width(
    str: string,
    options: {
      style?: 'normal'
      size?: number
      weight?: WeightRange
      variant?: 'normal' | 'small-caps'
      family?: string
    }
  ): number

  export function sayHello(a: number): void
}
