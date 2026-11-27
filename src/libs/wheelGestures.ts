export type WheelGestureSign = 'WheelSwitchUp' | 'WheelSwitchDown'

export interface BuiltinWheelGesture {
  Sign: WheelGestureSign
  labelKey: 'wheel_switch_up' | 'wheel_switch_down'
}

export const BUILTIN_WHEEL_GESTURES: readonly BuiltinWheelGesture[] = [
  {
    Sign: 'WheelSwitchUp',
    labelKey: 'wheel_switch_up'
  },
  {
    Sign: 'WheelSwitchDown',
    labelKey: 'wheel_switch_down'
  }
]

function encodeSvg (svg: string): string {
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg.trim())}`
}

// Mouse icon with highlighted right button and upward scroll arrow
const WHEEL_SWITCH_UP_SVG = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64" fill="none">
  <path d="M24 14C15.163 14 8 21.163 8 30V38C8 46.837 15.163 54 24 54C32.837 54 40 46.837 40 38V30C40 21.163 32.837 14 24 14Z" stroke="#64748B" stroke-width="2.5" stroke-linejoin="round"/>
  <path d="M24 14C32.837 14 40 21.163 40 30V32H24V14Z" fill="#409EFF" fill-opacity="0.28" stroke="#409EFF" stroke-width="2.5" stroke-linejoin="round"/>
  <line x1="8" y1="32" x2="40" y2="32" stroke="#64748B" stroke-width="2"/>
  <rect x="21.5" y="19" width="5" height="9" rx="2.5" fill="#409EFF"/>
  <path d="M51 44V18" stroke="#409EFF" stroke-width="3" stroke-linecap="round"/>
  <path d="M44 25L51 17L58 25" stroke="#409EFF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
`

// Mouse icon with highlighted right button and downward scroll arrow
const WHEEL_SWITCH_DOWN_SVG = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64" fill="none">
  <path d="M24 14C15.163 14 8 21.163 8 30V38C8 46.837 15.163 54 24 54C32.837 54 40 46.837 40 38V30C40 21.163 32.837 14 24 14Z" stroke="#64748B" stroke-width="2.5" stroke-linejoin="round"/>
  <path d="M24 14C32.837 14 40 21.163 40 30V32H24V14Z" fill="#409EFF" fill-opacity="0.28" stroke="#409EFF" stroke-width="2.5" stroke-linejoin="round"/>
  <line x1="8" y1="32" x2="40" y2="32" stroke="#64748B" stroke-width="2"/>
  <rect x="21.5" y="19" width="5" height="9" rx="2.5" fill="#409EFF"/>
  <path d="M51 20V46" stroke="#409EFF" stroke-width="3" stroke-linecap="round"/>
  <path d="M44 39L51 47L58 39" stroke="#409EFF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
`

export const wheelGestureIcons: Record<WheelGestureSign, string> = {
  WheelSwitchUp: encodeSvg(WHEEL_SWITCH_UP_SVG),
  WheelSwitchDown: encodeSvg(WHEEL_SWITCH_DOWN_SVG)
}

export function isWheelGesture (sign: string): sign is WheelGestureSign {
  return sign === 'WheelSwitchUp' || sign === 'WheelSwitchDown'
}

export function getWheelGestureIcon (sign: string): string | undefined {
  return isWheelGesture(sign) ? wheelGestureIcons[sign] : undefined
}
