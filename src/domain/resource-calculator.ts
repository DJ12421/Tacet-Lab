export type MaterialCost = readonly [id: number, quantity: number]
export type LevelCosts = Partial<Record<number, readonly MaterialCost[]>>
export type LevelRange = { from: number; to: number }
export type ProgressPoint = { level: number; ascended?: boolean }
export type AscensionSetup = {
  point: ProgressPoint
  skillLevels: Partial<Record<string, number>>
  unlockedUpgrades: string[]
}
export type AscensionPlan = {
  id: string
  createdAt: number
  choiceKey: string
  current: AscensionSetup
  target: AscensionSetup
  collectedMaterials?: Partial<Record<number, number>>
}

export const shellCreditId = 2

export function progressionPoints(maxLevel: number, ascensions: LevelCosts) {
  const points: ProgressPoint[] = [{ level: 1 }]
  for (let level = 10; level <= maxLevel; level += 10) {
    points.push({ level })
    if (ascensions[level]?.length) points.push({ level, ascended: true })
  }
  return points
}

export function ascensionMaterials(costs: LevelCosts, from: ProgressPoint, to: ProgressPoint) {
  return Object.entries(costs).flatMap(([key, materials]) => {
    const cap = Number(key)
    const before = from.level < cap || (from.level === cap && !from.ascended)
    const after = to.level > cap || (to.level === cap && to.ascended)
    return before && after ? materials ?? [] : []
  })
}

export function upgradeMaterials(costs: LevelCosts, { from, to }: LevelRange) {
  return Object.entries(costs).flatMap(([level, materials]) =>
    Number(level) > from && Number(level) <= to ? materials ?? [] : []
  )
}

export function toggleUpgradeNode(nodes: readonly { id: string; parentId?: string }[], unlocked: readonly string[], id: string) {
  if (unlocked.includes(id)) {
    const removed = new Set([id])
    for (const parentId of removed) {
      for (const node of nodes) {
        if (node.parentId === parentId) removed.add(node.id)
      }
    }
    return unlocked.filter((nodeId) => !removed.has(nodeId))
  }

  const next = new Set(unlocked)
  let node = nodes.find((candidate) => candidate.id === id)
  while (node && !next.has(node.id)) {
    next.add(node.id)
    const parentId = node.parentId
    node = nodes.find((candidate) => candidate.id === parentId)
  }
  return [...next]
}

export function requiredExperience(steps: readonly number[], { from, to }: LevelRange) {
  return steps.slice(from, to).reduce((sum, experience) => sum + experience, 0)
}

export function materialTotals(costs: readonly MaterialCost[]) {
  const totals = new Map<number, number>()
  for (const [id, quantity] of costs) {
    if (quantity > 0) totals.set(id, (totals.get(id) ?? 0) + quantity)
  }
  return totals
}

export type MaterialProgress = { quantity: number; collected: number }

export function summarizeMaterialProgress(entries: readonly {
  requirements: ReadonlyMap<number, number>
  collectedMaterials?: AscensionPlan['collectedMaterials']
}[]) {
  const totals = new Map<number, MaterialProgress>()
  for (const entry of entries) {
    for (const [id, quantity] of entry.requirements) {
      const total = totals.get(id) ?? { quantity: 0, collected: 0 }
      total.quantity += quantity
      total.collected += Math.min(quantity, entry.collectedMaterials?.[id] ?? 0)
      totals.set(id, total)
    }
  }
  return totals
}
