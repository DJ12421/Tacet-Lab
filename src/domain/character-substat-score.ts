import type { CharacterCatalogEntry } from '../game-data'
import {
  characterSubstatPreferences,
  type CharacterSubstatPreferenceWeight
} from '../game-data/character-substat-preferences'
import { effectiveSubStats } from '../game-data/echo-main-stats'
import { tunableRolls } from '../game-data/tunable-rolls'
import { substatRollTier } from './echo-roll-tier'
import type { Echo, StatKey } from './types'

export type CharacterSubstatWeight = CharacterSubstatPreferenceWeight
export type CharacterSubstatGrade = 'E' | 'D' | 'C' | 'B' | 'A' | 'S' | 'SS' | 'SSS'

export interface CharacterSubstatProfile {
  characterId: string
  characterName: string
  weights: Partial<Record<StatKey, CharacterSubstatWeight>>
  maximum: number
  basis: string
}

export interface CharacterSubstatContribution {
  key: StatKey
  tier: number
  tierCount: number
  weight: CharacterSubstatWeight
  points: number
}

export interface CharacterSubstatScore {
  points: number
  maximum: number
  percentage: number
  grade?: CharacterSubstatGrade
  provisional: boolean
  valid: boolean
  revealedSubstatCount: number
  desiredSubstatCount: number
  contributions: CharacterSubstatContribution[]
}

export interface CharacterBuildSubstatScore extends CharacterSubstatScore {
  earnedGrade?: CharacterSubstatGrade
  eligibleSubstatCount: number
  energyRegenSubstatCount: number
  energyRequirementMet: boolean
}

export const perfectCharacterSubstatPercentage = 200

export const characterSubstatGradeBands: ReadonlyArray<{ minimum: number; grade: CharacterSubstatGrade }> = [
  { minimum: 140, grade: 'SSS' },
  { minimum: 110, grade: 'SS' },
  { minimum: 90, grade: 'S' },
  { minimum: 70, grade: 'A' },
  { minimum: 50, grade: 'B' },
  { minimum: 30, grade: 'C' },
  { minimum: 10, grade: 'D' },
  { minimum: 0, grade: 'E' }
]

const gradeOrder: CharacterSubstatGrade[] = ['E', 'D', 'C', 'B', 'A', 'S', 'SS', 'SSS']
const gradeFor = (percentage: number) => characterSubstatGradeBands.find((band) => percentage >= band.minimum)?.grade
const lowerGrade = (grade: CharacterSubstatGrade) => gradeOrder[Math.max(0, gradeOrder.indexOf(grade) - 1)]

const ECHO_SLOTS = 5
const SUBSTAT_SLOTS = 5
const isScoringSubstat = (key: StatKey) => key !== 'energyRegen' && Boolean(tunableRolls[key]?.length)

export function resolveCharacterSubstatProfile(
  catalog: CharacterCatalogEntry,
  customWeights?: Partial<Record<StatKey, number>>
): CharacterSubstatProfile {
  const preference = characterSubstatPreferences[catalog.name] ?? { weights: {} }
  const weights: Partial<Record<StatKey, CharacterSubstatWeight>> = customWeights
    ? Object.fromEntries(Object.entries(customWeights)
      .filter((entry): entry is [StatKey, number] => Number.isFinite(entry[1]) && entry[1] >= 0.5)
      .map(([key, weight]) => [key, Math.min(4, Math.max(0.5, Math.round(weight * 2) / 2)) as CharacterSubstatWeight]))
    : preference.weights
  // A max roll earns its full weight. Only five distinct stats can fit.
  const maximum = Object.entries(weights)
    .filter(([key, weight]) => isScoringSubstat(key as StatKey) && weight > 0)
    .map(([, weight]) => weight)
    .sort((left, right) => right - left)
    .slice(0, SUBSTAT_SLOTS)
    .reduce<number>((sum, points) => sum + points, 0)
  return {
    characterId: catalog.id,
    characterName: catalog.name,
    weights,
    maximum,
    basis: maximum > 0
      ? customWeights ? 'Customized in local settings.' : 'Using bundled character recommendations.'
      : 'Not configured. Add weights in character-substat-preferences.ts.'
  }
}

function scoreEchoRolls(subStats: Echo['subStats'], profile: CharacterSubstatProfile) {
  const contributions = subStats.filter((stat) => stat.key !== 'energyRegen').map((stat) => {
    const tier = substatRollTier(stat.key, stat.value)
    const tierCount = tunableRolls[stat.key]?.length ?? 0
    const weight = profile.weights[stat.key] ?? 0
    // A desired roll earns 40% for landing the stat and up to 60% for its tier.
    const quality = tier > 0 ? (2 + 3 * (tier / tierCount) ** 2) / 5 : 0
    return { key: stat.key, tier, tierCount, weight, points: quality * weight }
  })
  const valid = new Set(contributions.map((entry) => entry.key)).size === contributions.length
    && contributions.every((entry) => entry.tier > 0)
  return {
    contributions,
    valid,
    revealedSubstatCount: subStats.length,
    desiredSubstatCount: contributions.filter((entry) => entry.tier > 0 && entry.weight > 0).length,
    energyRegenSubstatCount: subStats.length - contributions.length
  }
}

function makeScore(
  scoredEchoes: ReturnType<typeof scoreEchoRolls>[],
  maximum: number,
  provisional: boolean
): CharacterSubstatScore {
  const contributions = scoredEchoes.flatMap((score) => score.contributions)
  const revealedSubstatCount = scoredEchoes.reduce((sum, score) => sum + score.revealedSubstatCount, 0)
  const valid = maximum > 0 && revealedSubstatCount > 0 && scoredEchoes.every((score) => score.valid)
  const points = contributions.reduce((sum, entry) => sum + entry.points, 0)
  const percentage = valid ? Number((points / maximum * perfectCharacterSubstatPercentage).toFixed(10)) : 0
  return {
    points,
    maximum,
    percentage,
    grade: valid ? gradeFor(percentage) : undefined,
    provisional,
    valid,
    revealedSubstatCount,
    desiredSubstatCount: scoredEchoes.reduce((sum, score) => sum + score.desiredSubstatCount, 0),
    contributions
  }
}

export function scoreCharacterSubstats(
  echo: Pick<Echo, 'level' | 'subStats'>,
  profile: CharacterSubstatProfile
): CharacterSubstatScore {
  const rolls = scoreEchoRolls(effectiveSubStats(echo), profile)
  return makeScore([rolls], profile.maximum, rolls.revealedSubstatCount < SUBSTAT_SLOTS)
}

export function scoreCharacterBuildSubstats(
  echoes: Array<Pick<Echo, 'level' | 'subStats'>>,
  profile: CharacterSubstatProfile,
  minimumEnergyRegen = 0,
  totalEnergyRegen = 0
): CharacterBuildSubstatScore {
  const scoredEchoes = echoes.slice(0, ECHO_SLOTS).map((echo) => scoreEchoRolls(effectiveSubStats(echo), profile))
  const score = makeScore(
    scoredEchoes,
    profile.maximum * ECHO_SLOTS,
    scoredEchoes.length < ECHO_SLOTS || scoredEchoes.some((echo) => echo.revealedSubstatCount < SUBSTAT_SLOTS)
  )
  const earnedGrade = score.grade
  const energyRequirementMet = minimumEnergyRegen <= 0 || totalEnergyRegen >= minimumEnergyRegen
  return {
    ...score,
    grade: earnedGrade && !energyRequirementMet ? lowerGrade(earnedGrade) : earnedGrade,
    earnedGrade,
    eligibleSubstatCount: ECHO_SLOTS * SUBSTAT_SLOTS,
    energyRegenSubstatCount: scoredEchoes.reduce((sum, echo) => sum + echo.energyRegenSubstatCount, 0),
    energyRequirementMet
  }
}
