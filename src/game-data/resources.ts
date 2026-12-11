import resourceData from './resources.generated.json'
import type { LevelCosts, MaterialCost } from '../domain/resource-calculator'
export interface CharacterResources {
  exp: readonly number[]
  ascensions: LevelCosts
  skills: readonly { name: string; iconSourceUrl: string; costs: LevelCosts }[]
  upgrades: readonly { id: string; name: string; skill?: string; tier: number; parentId?: string; iconSourceUrl: string; costs: readonly MaterialCost[] }[]
}

// JSON imports infer material pairs as number arrays. The generator writes [item ID, quantity].
export const characterResources = resourceData.characters as unknown as Partial<Record<string, CharacterResources>>
export const weaponResources = resourceData.weapons as unknown as Partial<Record<string, LevelCosts>>
export const resourceItems: Partial<Record<number, { name: string; iconSourceUrl: string; source: string }>> = resourceData.items
export const resourceDataVersion = resourceData.version

// EXP to each next level. The 3★, 2★ and 1★ curves scale the 4★ values.
// https://wutheringwaves.fandom.com/wiki/Weapon/Leveling
const fiveStarWeaponExp = [
  600, 700, 800, 900, 1000, 1100, 1300, 1400, 1600, 1800,
  2000, 2200, 2500, 2700, 3000, 3300, 3600, 3900, 4300, 4600,
  5000, 5400, 5800, 6300, 6700, 7200, 7700, 8200, 8700, 9300,
  9900, 10500, 11100, 11800, 12400, 13100, 13800, 14600, 15300, 16100,
  16900, 17700, 18600, 19400, 20300, 21300, 22200, 23200, 24200, 25200,
  26300, 27300, 28400, 29600, 30700, 31900, 33100, 34300, 35600, 36900,
  38200, 39600, 41000, 42400, 43800, 45300, 46800, 48300, 49800, 51400,
  53000, 54700, 56400, 58100, 59800, 61600, 63400, 65200, 67100, 71600,
  73900, 76900, 80600, 85300, 91400, 99000, 108400, 120000, 134100
]
const fourStarWeaponExp = [
  400, 500, 700, 800, 1000, 1100, 1300, 1500, 1600, 1800,
  2000, 2200, 2400, 2700, 2900, 3100, 3400, 3600, 3900, 4200,
  4400, 4700, 5000, 5400, 5700, 6000, 6400, 6700, 7100, 7500,
  7900, 8300, 8800, 9200, 9700, 10200, 10700, 11200, 11700, 12300,
  12800, 13400, 14000, 14700, 15300, 16000, 16700, 17400, 18200, 18900,
  19700, 20500, 21400, 22200, 23100, 24100, 25000, 26000, 27000, 28100,
  29200, 30300, 31400, 32600, 33800, 35100, 36400, 37700, 39000, 40500,
  41900, 43400, 44900, 46500, 48100, 49800, 51500, 53200, 55000, 60500,
  63200, 67000, 72100, 78700, 87200, 97900, 111400, 128000, 148400
]
const lowerWeaponExpScale: Partial<Record<number, number>> = { 3: 60, 2: 50, 1: 40 }

export function weaponLevelExp(rarity: number) {
  if (rarity === 5) return fiveStarWeaponExp
  const percent = lowerWeaponExpScale[rarity] ?? 100
  return fourStarWeaponExp.map((exp) => exp * percent / 100)
}
