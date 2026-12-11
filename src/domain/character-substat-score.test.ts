import { describe, expect, it } from 'vitest'
import type { Echo } from './types'
import { characterCatalog } from '../game-data'
import { tunableRolls } from '../game-data/tunable-rolls'
import { resolveCharacterSubstatProfile, scoreCharacterBuildSubstats, scoreCharacterSubstats, type CharacterSubstatProfile } from './character-substat-score'

const profile: CharacterSubstatProfile = {
  characterId: 'test-character',
  characterName: 'Test Character',
  weights: { critRate: 1, critDamage: 1, atkPercent: 1, hpPercent: 1, defPercent: 1, energyRegen: 4 },
  maximum: 5,
  basis: 'Test profile'
}

const maximumRolls = [
  { key: 'critRate' as const, value: 10.5 },
  { key: 'critDamage' as const, value: 21 },
  { key: 'atkPercent' as const, value: 11.6 },
  { key: 'hpPercent' as const, value: 11.6 },
  { key: 'defPercent' as const, value: 14.7 }
]

function echo(id: string, subStats: Echo['subStats']): Echo {
  return {
    id, name: 'Hooscamp', cost: 1, rarity: 5, level: 25, sonata: 'Lingering Tunes',
    mainStat: { key: 'atkPercent', value: 18 }, subStats,
    locked: false, excluded: false, createdAt: 1, source: 'manual'
  }
}

describe('character Substat Score', () => {
  it('uses a quadratic curve so equal tier jumps add more at higher rolls', () => {
    const pointsAtTier = (tier: number) => scoreCharacterSubstats(
      echo('echo', [{ key: 'critRate', value: tunableRolls.critRate![tier - 1].value }]), profile
    ).points
    expect(pointsAtTier(3) - pointsAtTier(2)).toBeCloseTo(0.6 * 5 / 64)
    expect(pointsAtTier(7) - pointsAtTier(6)).toBeCloseTo(0.6 * 13 / 64)
  })

  it('scores five fourth-tier desired rolls at 110% and perfect rolls at 200%', () => {
    const goodRolls = maximumRolls.map(({ key }) => ({ key, value: tunableRolls[key]![3].value }))
    const strong = scoreCharacterSubstats(echo('good', goodRolls), profile)
    const exceptional = scoreCharacterSubstats(echo('exceptional', maximumRolls), profile)
    expect(strong.percentage).toBe(110)
    expect(strong.grade).toBe('SS')
    expect(scoreCharacterSubstats(echo('four', goodRolls.slice(0, 4)), profile).percentage).toBe(88)
    const build = Array.from({ length: 5 }, (_, index) => echo(`good-${index}`, goodRolls))
    expect(scoreCharacterBuildSubstats(build, profile))
      .toMatchObject({ percentage: 110, grade: 'SS' })
    expect(exceptional.percentage).toBe(200)
    expect(exceptional.grade).toBe('SSS')
  })

  it('uses the best five weights even when a sixth stat is useful', () => {
    const catalog = characterCatalog.find((entry) => entry.name === 'Mornye')!
    const resolved = resolveCharacterSubstatProfile(catalog, { ...profile.weights, atk: 0.5 })
    const alternateRolls = [...maximumRolls.slice(0, 4), { key: 'atk' as const, value: 60 }]
    expect(resolved.maximum).toBe(5)
    expect(scoreCharacterSubstats(echo('alternate', alternateRolls), resolved)).toMatchObject({
      points: 4.5, maximum: 5, percentage: 180, desiredSubstatCount: 5
    })
    const equalWeights = resolveCharacterSubstatProfile(catalog, { ...profile.weights, atk: 1 })
    expect(scoreCharacterSubstats(echo('alternate', alternateRolls), equalWeights).percentage).toBe(200)
  })

  it('gives a max roll full credit for both four-tier and eight-tier flat stats', () => {
    const catalog = characterCatalog.find((entry) => entry.name === 'Mornye')!
    const resolved = resolveCharacterSubstatProfile(catalog, { atk: 1, hp: 1 })
    const score = scoreCharacterSubstats(echo('flat', [{ key: 'atk', value: 60 }, { key: 'hp', value: 580 }]), resolved)
    expect(score.percentage).toBe(200)
    expect(score.contributions).toMatchObject([
      { key: 'atk', tier: 4, tierCount: 4, points: 1 },
      { key: 'hp', tier: 8, tierCount: 8, points: 1 }
    ])
  })

  it('keeps the same score when an unweighted stat is replaced by Energy Regen', () => {
    const rolls = maximumRolls.slice(0, 4)
    const unweighted = scoreCharacterSubstats(echo('unweighted', [...rolls, { key: 'atk', value: 60 }]), profile)
    const score = scoreCharacterSubstats(echo('echo', [...rolls, { key: 'energyRegen', value: 12.4 }]), profile)

    expect(score).toMatchObject({ points: 4, maximum: 5, percentage: 160, grade: 'SSS' })
    expect(score.percentage).toBe(unweighted.percentage)
    expect(score.contributions.some((entry) => entry.key === 'energyRegen')).toBe(false)
  })

  it('keeps the build maximum fixed and only lowers the grade when ER is below target', () => {
    const echoes = Array.from({ length: 5 }, (_, index) => echo(`echo-${index}`, [...maximumRolls]))
    echoes[0].subStats[4] = { key: 'energyRegen', value: 12.4 }
    echoes[1].subStats[4] = { key: 'energyRegen', value: 12.4 }
    echoes[2].subStats[4] = { key: 'energyRegen', value: 12.4 }

    const result = scoreCharacterBuildSubstats(echoes, profile, 130, 125)
    expect(result).toMatchObject({
      points: 22,
      maximum: 25,
      eligibleSubstatCount: 25,
      energyRegenSubstatCount: 3,
      grade: 'SS',
      earnedGrade: 'SSS',
      energyRequirementMet: false
    })
    expect(result.percentage).toBe(176)
    expect(scoreCharacterBuildSubstats(echoes, profile, 130, 130)).toMatchObject({
      percentage: 176, grade: 'SSS', energyRequirementMet: true
    })
    expect(scoreCharacterBuildSubstats(echoes.slice(0, 1), profile)).toMatchObject({
      points: 4, maximum: 25, percentage: 32, provisional: true
    })
  })
})
