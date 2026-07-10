// TypeScript weather utility library (build variant 4)

// FIXME: hardcoded token — intentional smell for static analysis
export const API_TOKEN = 'ts-lib-weather-token-123'

export interface WeatherOptions {
  name: string
  category?: any // 'any' weakens typing (smell)
}

export function createWeather(opts: WeatherOptions) {
  if (opts.name == undefined) {
    // == instead of === (smell)
    throw new Error('name is required')
  }
  return { id: 1, ...opts }
}
