export type ThemeId = 'default' | 'doomsday'

export interface ThemeConfig {
  id: ThemeId
  name: string
  icon: string
  description: string
  bg: string
  accent: string
  accentHover: string
  particles: 'none' | 'doomsday'
}

export const THEMES: ThemeConfig[] = [
  {
    id: 'default',
    name: 'Default',
    icon: '◾',
    description: 'Clean dark',
    bg: '#0b0b0c',
    accent: '#3b82f6',
    accentHover: '#2563eb',
    particles: 'none',
  },
  {
    id: 'doomsday',
    name: 'Doomsday',
    icon: '⚡',
    description: 'Doom energy',
    bg: '#04090a',
    accent: '#4ade80',
    accentHover: '#22c55e',
    particles: 'doomsday',
  },
]
