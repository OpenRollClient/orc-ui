import { EUiInputDevice } from './types.js'

const xboxButtons = [
  'face-a',
  'face-b',
  'face-x',
  'face-y',
  'bumper-lb',
  'bumper-rb',
  'trigger-lt',
  'trigger-rt',
  'view',
  'menu',
  'stick-left-click',
  'stick-right-click',
  'dpad-up',
  'dpad-down',
  'dpad-left',
  'dpad-right',
  'home',
]

const numberedShoulders: Readonly<Record<number, string>> = {
  4: 'bumper-l1',
  5: 'bumper-r1',
  6: 'trigger-l2',
  7: 'trigger-r2',
}

const playStationButtons: Readonly<Record<number, string>> = {
  ...numberedShoulders,
  0: 'face-cross',
  1: 'face-circle',
  2: 'face-square',
  3: 'face-triangle',
  8: 'create',
  9: 'options',
}

export function controllerButtonIcon(device: EUiInputDevice, button: number): string {
  const variant = device === EUiInputDevice.PlayStation ? playStationButtons[button] : device === EUiInputDevice.Steam ? numberedShoulders[button] : undefined
  return variant ?? xboxButtons[button] ?? '#' + button
}
