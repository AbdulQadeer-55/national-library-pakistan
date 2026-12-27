import { describe, expect, it } from 'vitest'
import { clockAt, sceneAt, sunTimes } from './islamabadTime'

const at = (day: string, time: string) => new Date(`${day}T${time}:00+05:00`)
const near = (minutes: number, clock: string) => {
  const [hours, rest] = clock.split(':').map(Number)
  expect(Math.abs(minutes - (hours * 60 + rest))).toBeLessThan(8)
}
describe('the sky over Islamabad', () => {
  it('follows the seasons', () => {
    const summer = sunTimes(at('2026-06-21', '12:00'))
    near(summer.sunrise, '4:58')
    near(summer.sunset, '19:21')
    const winter = sunTimes(at('2026-12-21', '12:00'))
    near(winter.sunrise, '7:09')
    near(winter.sunset, '17:05')
  })
  it('shows the same evening hour as day in June and night in December', () => {
    expect(sceneAt(at('2026-06-21', '18:00'))).toBe('day')
    expect(sceneAt(at('2026-12-21', '18:00'))).toBe('night')
  })
  it('passes through every scene, across midnight too', () => {
    const day = '2026-12-28'
    expect(['00:10', '05:00', '07:15', '12:00', '16:50', '17:20', '21:00', '23:59'].map((time) => sceneAt(at(day, time))))
      .toEqual(['night', 'night', 'dawn', 'day', 'sunset', 'sunset', 'night', 'night'])
  })
  it('tells the time in Islamabad wherever the visitor is', () => {
    expect(clockAt(new Date('2026-12-28T10:05:00Z'))).toBe('3:05 PM')
  })
})
