import { describe, expect, it } from 'vitest'
import { ascensionMaterials, materialTotals, progressionPoints, requiredExperience, summarizeResourcePlan, toggleUpgradeNode, upgradeMaterials, type LevelCosts } from './resource-calculator'

describe('resource calculator', () => {
  it('starts at level one and lists ten-level milestones with separate ascended options', () => {
    expect(progressionPoints(50, { 20: [[2, 5000]], 40: [[2, 10000]] })).toEqual([
      { level: 1 }, { level: 10 }, { level: 20 }, { level: 20, ascended: true }, { level: 30 },
      { level: 40 }, { level: 40, ascended: true }, { level: 50 }
    ])
  })

  it('adds prerequisites and drops only dependent nodes when a prerequisite is removed', () => {
    const nodes = [{ id: 'lower', parentId: 'skill' }, { id: 'upper', parentId: 'lower' }, { id: 'other' }]
    const unlocked = toggleUpgradeNode(nodes, ['other'], 'upper')
    expect(unlocked).toEqual(expect.arrayContaining(['lower', 'upper', 'other']))
    expect(unlocked).toHaveLength(3)
    expect(toggleUpgradeNode(nodes, unlocked, 'lower')).toEqual(['other'])
  })

  it('includes a cap ascension exactly once and combines overlapping materials', () => {
    const ascensions: LevelCosts = { 20: [[2, 5000], [100, 4]], 40: [[2, 10000]] }
    const skills: LevelCosts = { 2: [[2, 1500]], 3: [[2, 2000], [100, 3]] }

    const ascension = ascensionMaterials(ascensions, { level: 20 }, { level: 20, ascended: true })
    const upgrades = upgradeMaterials(skills, { from: 2, to: 3 })
    expect(materialTotals([...ascension, ...upgrades])).toEqual(new Map([[2, 7000], [100, 7]]))
    expect(ascensionMaterials(ascensions, { level: 20, ascended: true }, { level: 40 })).toEqual([])
    expect(requiredExperience([400, 500, 600], { from: 1, to: 3 })).toBe(1100)
  })

  it('pools shared materials across cards and keeps EXP by upgrade type', () => {
    const summary = summarizeResourcePlan([
      { kind: 'Resonator', experience: 12000, costs: [[2, 4200], [100, 3]] },
      { kind: 'Weapon', experience: 9500, costs: [[2, 3800], [100, 4]] },
      { kind: 'Resonator', experience: 8000, costs: [[2, 2800]] }
    ])

    expect(summary.materials).toEqual(new Map([[2, 10800], [100, 7]]))
    expect(summary.experience).toEqual(new Map([['Resonator', 20000], ['Weapon', 9500]]))
  })
})
