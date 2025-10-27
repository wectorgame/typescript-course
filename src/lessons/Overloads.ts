// function emToPx(value: string, defaultValue?: string): string
// function emToPx(value: number, defaultValue?: number): number
// function emToPx(value: string, defaultValue?: number): string
// function emToPx(value: number, defaultValue?: string): string
// function emToPx(
//   value: string | number,
//   defaultValue?: number | string
// ): string | number {
//   if (typeof value === 'string') {
//     return '16px'
//   }

//   return 16
// }

// const px1 = emToPx(10, '20px')
// const px2 = emToPx('1em', 20)

// function getCurrentDate(date: Date): Date
// function getCurrentDate(timestamp: number): Date
// function getCurrentDate(year: number, month: number, day: number): Date
// function getCurrentDate(
//   first: Date | number,
//   second?: number,
//   third?: number
// ): Date {
//   return new Date()
// }

// getCurrentDate(new Date())
// getCurrentDate(325123525231)
// getCurrentDate(1970, 1, 1)
// type Settings = {
//   url: string
//   method: 'POST' | 'GET'
// }

// function axios(url: string, options?: Omit<Settings, 'url'>): void
// function axios(options: Settings): void
// function axios(urlOrOptions: string | Settings, options?: Omit<Settings, 'url'>): void {
//   console.log(urlOrOptions, options)
// }

// axios('/api')

// axios('/api', { method: 'GET' })

// axios({ url: '/api', method: 'GET' })

// function getCurrentDate(date: Date): Date
// function getCurrentDate(timestamp: number): Date
// function getCurrentDate(year: number, month: number, day: number): Date
// function getCurrentDate(
//   first: Date | number,
//   second?: number,
//   third?: number
// ): Date {
//   return new Date()
// }

// getCurrentDate(new Date())
// getCurrentDate(325123525231)
// getCurrentDate(1970, 1, 1)

type EmToPx = {
  (value: string, defaultValue?: number): string
  (value: number, defaultValue?: string): number
}

const emToPx: EmToPx = (
  value: string | number,
  defaultValue?: number | string
): any => {
  if (typeof value === 'string') {
    return '16px'
  }

  return 16
}

const px1 = emToPx(10, '20px')
const px2 = emToPx('1em', 20)
