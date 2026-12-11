export type MaterialCost = readonly [id: number, quantity: number]
export type LevelCosts = Partial<Record<number, readonly MaterialCost[]>>
export type LevelRange = { from: number; to: number }
export type ProgressPoint = { level: number; ascended?: boolean }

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

export function summarizeResourcePlan<Kind extends string>(entries: readonly {
  kind: Kind
  experience: number
  costs: readonly MaterialCost[]
}[]) {
  const experience = new Map<Kind, number>()
  for (const entry of entries) {
    if (entry.experience > 0) experience.set(entry.kind, (experience.get(entry.kind) ?? 0) + entry.experience)
  }
  return { materials: materialTotals(entries.flatMap((entry) => entry.costs)), experience }
}
