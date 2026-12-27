/** The Library's own place: Constitution Avenue, Islamabad. */
const LATITUDE = 33.72
const LONGITUDE = 73.09
const OFFSET = 5 * 60 // Pakistan keeps UTC+5 all year.
const MINUTE = 60_000
const rad = Math.PI / 180

export type Scene = 'dawn' | 'day' | 'sunset' | 'night'

/** Sunrise and sunset in minutes after midnight in Islamabad, right to a few minutes. */
export function sunTimes(now: Date) {
  const local = new Date(now.getTime() + OFFSET * MINUTE)
  const day = Math.floor((Date.UTC(local.getUTCFullYear(), local.getUTCMonth(), local.getUTCDate()) - Date.UTC(local.getUTCFullYear(), 0, 1)) / 86_400_000)
  const angle = ((2 * Math.PI) / 365) * day
  const equation = 229.18 * (0.000075 + 0.001868 * Math.cos(angle) - 0.032077 * Math.sin(angle) - 0.014615 * Math.cos(2 * angle) - 0.040849 * Math.sin(2 * angle))
  const tilt = 0.006918 - 0.399912 * Math.cos(angle) + 0.070257 * Math.sin(angle) - 0.006758 * Math.cos(2 * angle) + 0.000907 * Math.sin(2 * angle) - 0.002697 * Math.cos(3 * angle) + 0.00148 * Math.sin(3 * angle)
  const half = Math.acos(Math.cos(90.833 * rad) / (Math.cos(LATITUDE * rad) * Math.cos(tilt)) - Math.tan(LATITUDE * rad) * Math.tan(tilt)) / rad
  const noon = 720 - 4 * LONGITUDE - equation + OFFSET
  return { sunrise: noon - 4 * half, sunset: noon + 4 * half }
}

/** What the sky over the Library looks like at this moment. */
export function sceneAt(now: Date): Scene {
  const { sunrise, sunset } = sunTimes(now)
  const minutes = (now.getTime() / MINUTE + OFFSET) % 1440
  if (minutes < sunrise - 40 || minutes >= sunset + 35) return 'night'
  if (minutes < sunrise + 50) return 'dawn'
  return minutes < sunset - 50 ? 'day' : 'sunset'
}
export const clockAt = (now: Date) =>
  new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Karachi', hour: 'numeric', minute: '2-digit' }).format(now)
