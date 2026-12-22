export const baseDefenseByLevel = { 1: 0, 2: 800, 3: 1600 } as const
export type EnemyDefenseLevel = keyof typeof baseDefenseByLevel
export const defaultEnemyDefenseLevel: EnemyDefenseLevel = 2

export function isEnemyDefenseLevel(value: unknown): value is EnemyDefenseLevel {
  return value === 1 || value === 2 || value === 3
}
