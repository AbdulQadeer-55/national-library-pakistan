export function readMotionTokens() {
  const css = getComputedStyle(document.documentElement)
  const number = (name: string, fallback: number) =>
    parseFloat(css.getPropertyValue(`--motion-${name}`)) || fallback
  return {
    micro: number('micro', 160),
    hover: number('hover', 240),
    component: number('component', 360),
    section: number('section', 620),
    hero: number('hero', 960),
    stagger: number('stagger', 65),
    ease:
      css.getPropertyValue('--motion-ease').trim() ||
      'cubic-bezier(0.16, 1, 0.3, 1)',
  }
}

export function quietDevice() {
  const device = navigator as Navigator & {
    deviceMemory?: number
    connection?: { saveData?: boolean }
  }
  return (
    !!device.connection?.saveData ||
    (device.deviceMemory ?? 8) <= 4 ||
    navigator.hardwareConcurrency <= 4
  )
}
