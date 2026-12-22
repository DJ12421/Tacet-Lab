import type { AppSettings, CustomThemeColors, StatKey } from '../domain/types'
import { catalogProvenance } from './catalog-provenance.generated'

export const GAME_DATA_VERSION = `catalog-${catalogProvenance.dataVersion}`

export const statLabels: Record<StatKey, string> = {
  hp: 'HP', hpPercent: 'HP %', atk: 'ATK', atkPercent: 'ATK %', def: 'DEF', defPercent: 'DEF %',
  critRate: 'Crit. Rate', critDamage: 'Crit. DMG', energyRegen: 'Energy Regen', basicDamage: 'Basic Attack',
  heavyDamage: 'Heavy Attack', skillDamage: 'Res. Skill', liberationDamage: 'Res. Liberation',
  spectroDamage: 'Spectro DMG', fusionDamage: 'Fusion DMG', glacioDamage: 'Glacio DMG', electroDamage: 'Electro DMG',
  aeroDamage: 'Aero DMG', havocDamage: 'Havoc DMG', healingBonus: 'Healing Bonus'
}

export const statAliases: Array<[RegExp, StatKey]> = [
  [/^hp\s*%$/i, 'hpPercent'], [/^atk\s*%$/i, 'atkPercent'], [/^def\s*%$/i, 'defPercent'],
  [/^hp$/i, 'hp'], [/^atk$/i, 'atk'], [/^def$/i, 'def'],
  [/crit(?:ical)?\.?\s*rate/i, 'critRate'], [/crit(?:ical)?\.?\s*(?:dmg|damage)/i, 'critDamage'],
  [/energy\s*regen/i, 'energyRegen'], [/basic\s*attack/i, 'basicDamage'], [/heavy\s*attack/i, 'heavyDamage'],
  [/(?:res\.?|resonance)\s*skill/i, 'skillDamage'], [/(?:res\.?|resonance)\s*liberation/i, 'liberationDamage'],
  [/spectro\s*dmg/i, 'spectroDamage'], [/fusion\s*dmg/i, 'fusionDamage'], [/glacio\s*dmg/i, 'glacioDamage'],
  [/electro\s*dmg/i, 'electroDamage'], [/aero\s*dmg/i, 'aeroDamage'], [/havoc\s*dmg/i, 'havocDamage'],
  [/healing\s*bonus/i, 'healingBonus']
]

export const defaultCustomTheme: CustomThemeColors = { accent: '#e8cc72', mint: '#8de4d4', background: '#080b0d', surface: '#151b1c', text: '#edf3ef' }

export const defaultSettings: AppSettings = {
  displayName: 'Resonator', uid: '', privacyMode: false, background: 'signal', theme: 'spectro', customTheme: defaultCustomTheme, scanIntervalMs: 500,
  roverGender: 'male',
  liveCharacterArt: true,
  scoreWeights: {},
  characterSubstatWeights: {},
  characterEnergyRegenMinimums: {}
}
