import { forwardRef, useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from 'react'
import { createPortal } from 'react-dom'
import type { AppSettings, Echo, OwnedCharacter, StatKey } from '../domain/types'
import { scoreCharacterBuildSubstats, scoreCharacterSubstats, type CharacterSubstatProfile } from '../domain/character-substat-score'
import { effectiveSubStats, fixedSecondaryMainStat } from '../game-data/echo-main-stats'
import { echoCatalog, sonataCatalog, statLabels, type CharacterCatalogEntry } from '../game-data'
import { generatedSonataIconSources } from '../game-data/sonatas.generated'
import { skillTreeStatLine } from '../game-data/passive-stats'
import { tunableRolls } from '../game-data/tunable-rolls'
import { CalculatedValue, type CalculationDetail } from './CalculationDetails'
import { AnimatedCharacterPortrait, type AnimatedCharacterPortraitHandle } from './AnimatedCharacterPortrait'
import { characterSubstatDetail, Icon } from './components'
import { EchoWaveform } from './EchoWaveform'
import { SkillCircleWave } from './SkillCircleWave'
import { statIconSource, weaponStatIconSource } from './stat-icons'
import { inherentSkillBonusId, skillTreeBonusId, type CharacterShowcaseModel } from './character-showcase-model'
import { confirmDiscardChanges, useUnsavedChanges } from './useUnsavedChanges'
import { BoundedNumberInput } from './BoundedNumberInput'
import './character-build-card.css'

const CARD_WIDTH = 1920
const CARD_HEIGHT = 1080
const ART_CANVAS_WIDTH = 5000
const ART_CANVAS_HEIGHT = 5000
const STATIC_CHARACTER_ART_ZOOM = 1.35
const DEBUG_LAYOUT_STORAGE_KEY = 'tacet-lab-character-card-layout-debug-v1'
const LEVELS = [1, 10, 20, 30, 40, 50, 60, 70, 80, 90]
const SKILLS = [
  ['normalAttack', 'Normal Attack'],
  ['resonanceSkill', 'Res. Skill'],
  ['forteCircuit', 'Forte Circuit'],
  ['resonanceLiberation', 'Res. Liberation'],
  ['introSkill', 'Intro Skill']
] as const
const ELEMENT_ACCENTS: Record<string, string> = { Spectro: '#e8cc72', Fusion: '#ee715e', Glacio: '#76cef2', Electro: '#b581ef', Aero: '#62d7ae', Havoc: '#d36adf' }
const SEQUENCE_STAR_URL = `${import.meta.env.BASE_URL}sequence-star-glass.png`
const echoCatalogByName = new Map(echoCatalog.map((entry) => [entry.name, entry]))
const STANDARD_FIVE_STAR_NAMES = new Set(['Calcharo', 'Encore', 'Jianxin', 'Lingyang', 'Verina'])
const DEBUG_SECTIONS = [
  ['art', 'Character art'], ['identity', 'Identity'], ['stats', 'Stats'], ['weapon', 'Weapon'],
  ['sequences', 'Sequences'], ['skills', 'Skills'],
  ['echo0', 'Main Echo'], ['echo1', 'Echo 2'], ['echo2', 'Echo 3'], ['echo3', 'Echo 4'], ['echo4', 'Echo 5'],
  ['sonatas', 'Sonatas'], ['footer', 'Footer']
] as const
type DebugSectionKey = typeof DEBUG_SECTIONS[number][0]
type EchoLayoutPreset = 'curved' | 'straight'
interface DebugSectionRect { x: number; y: number; width: number; height: number }
const ECHO_DEBUG_SECTIONS: DebugSectionKey[] = ['echo0', 'echo1', 'echo2', 'echo3', 'echo4']
const INITIAL_ART_RECT: DebugSectionRect = { x: 0, y: 0, width: CARD_WIDTH, height: CARD_HEIGHT }
const SHARED_CHARACTER_ART_RECT: DebugSectionRect = { x: -183, y: 100, width: 2285, height: 1285 }
const CURVED_PANEL_OUTER_LEFT = 156
const CURVED_PANEL_OUTER_RIGHT = CARD_WIDTH - CURVED_PANEL_OUTER_LEFT
const CURVED_ECHO_SUBSTAT_START = 1 + 13 + 124 + 8 + 78 + 3
const CURVED_CONTENT_EDGE_INSET = 6
const CURVED_ECHO_ART_RIGHT = 13 + 124 + 8 - 3

function curvedPanelArc(y: number) {
  let low = 0, high = 1
  for (let step = 0; step < 22; step++) {
    const t = (low + high) / 2, u = 1 - t
    const curveY = 18 * u ** 3 + 735 * u ** 2 * t + 2400 * u * t ** 2 + 1027 * t ** 3
    if (curveY < y) low = t
    else high = t
  }
  const t = (low + high) / 2, u = 1 - t
  const slope = 630 * (1 - 2 * t) / (681 * u ** 2 + 3330 * u * t + 681 * t ** 2)
  return { bulge: 630 * t * u, inset: 18 * Math.sqrt(1 + slope ** 2) }
}

function curvedPanelEdges(y: number, side: 'left' | 'right') {
  const { bulge, inset } = curvedPanelArc(y)
  return side === 'left'
    ? { left: CURVED_PANEL_OUTER_LEFT - bulge + inset, right: 660 - bulge - inset }
    : { left: 1260 + bulge + inset, right: CURVED_PANEL_OUTER_RIGHT + bulge - inset }
}

function curvedSectionEdges(y: number, side: 'left' | 'right', section: DebugSectionKey, rect: DebugSectionRect) {
  const base = DEFAULT_CURVED_SECTION_RECTS[section]!
  const edges = curvedPanelEdges(base.y + (y - rect.y) * base.height / rect.height, side)
  const scaleX = rect.width / base.width
  return { left: rect.x + (edges.left - base.x) * scaleX, right: rect.x + (edges.right - base.x) * scaleX }
}

function curvedPanelBand(rect: DebugSectionRect, section: DebugSectionKey, side: 'left' | 'right', originX = 0, originY = 0) {
  const yTop = rect.y + 3, yBottom = rect.y + rect.height - 3
  const localY = (y: number) => y - originY
  const left = (y: number) => curvedSectionEdges(y, side, section, rect).left - originX
  const right = (y: number) => curvedSectionEdges(y, side, section, rect).right - originX
  const curve = (x: (y: number) => number, from: number, to: number) => {
    const run = to - from
    const startSlope = (x(from + .5) - x(from - .5))
    const endSlope = (x(to + .5) - x(to - .5))
    return `C ${x(from) + startSlope * run / 3} ${localY(from + run / 3)} ${x(to) - endSlope * run / 3} ${localY(from + 2 * run / 3)} ${x(to)} ${localY(to)}`
  }
  const radius = Math.min(12, (yBottom - yTop) / 4)
  return `M ${left(yTop) + radius} ${localY(yTop)} H ${right(yTop) - radius} Q ${right(yTop)} ${localY(yTop)} ${right(yTop + radius)} ${localY(yTop + radius)} ${curve(right, yTop + radius, yBottom - radius)} Q ${right(yBottom)} ${localY(yBottom)} ${right(yBottom) - radius} ${localY(yBottom)} H ${left(yBottom) + radius} Q ${left(yBottom)} ${localY(yBottom)} ${left(yBottom - radius)} ${localY(yBottom - radius)} ${curve(left, yBottom - radius, yTop + radius)} Q ${left(yTop)} ${localY(yTop)} ${left(yTop) + radius} ${localY(yTop)} Z`
}

function curvedStatRowStyle(rect: DebugSectionRect, rowHeight: number, index: number): CSSProperties {
  const y = rect.y + 56 + (index + .5) * rowHeight
  const { left, right } = curvedSectionEdges(y, 'left', 'stats', rect)
  return { marginLeft: left + 10 - rect.x, width: Math.max(0, right - left - 20) }
}

function curvedEchoArtShape(rect: DebugSectionRect, section: DebugSectionKey) {
  const topY = rect.y + 5, bottomY = rect.y + rect.height - 5
  const innerEdge = (y: number) => curvedSectionEdges(y, 'right', section, rect).left
  const left = Math.floor(Math.min(innerEdge(topY), innerEdge((topY + bottomY) / 2), innerEdge(bottomY))) + 2
  const right = rect.x + CURVED_ECHO_ART_RIGHT
  const width = right - left
  if (width <= 0) return undefined
  const height = bottomY - topY
  const edge = (y: number) => innerEdge(y) - left
  const start = edge(topY), end = edge(bottomY)
  const startSlope = edge(topY + .5) - edge(topY - .5)
  const endSlope = edge(bottomY + .5) - edge(bottomY - .5)
  const clipPath = `path("M ${start} 0 H ${width} V ${height} H ${end} C ${end - endSlope * height / 3} ${height * 2 / 3} ${start + startSlope * height / 3} ${height / 3} ${start} 0 Z")`
  return { left: left - rect.x - 13, width, clipPath }
}

function curvedEchoSubstatShape(rect: DebugSectionRect, section: DebugSectionKey, index: number) {
  const edge = (y: number) => {
    return curvedSectionEdges(y, 'right', section, rect).right - rect.x - CURVED_ECHO_SUBSTAT_START - CURVED_CONTENT_EDGE_INSET
  }
  const verticalInset = 1 + 11
  const gap = 3
  const height = (rect.height - 2 * verticalInset - 4 * gap) / 5
  const topY = rect.y + verticalInset + index * (height + gap)
  const bottomY = topY + height
  const top = edge(topY), bottom = edge(bottomY), middle = edge((topY + bottomY) / 2)
  if (height <= 2 || Math.min(top, middle, bottom) <= 13) return undefined
  const corner = Math.min(6, height / 3), upper = edge(topY + corner), lower = edge(bottomY - corner)
  const run = height - 2 * corner
  const upperSlope = (edge(topY + corner + .5) - edge(topY + corner - .5))
  const lowerSlope = (edge(bottomY - corner + .5) - edge(bottomY - corner - .5))
  const width = Math.ceil(Math.max(top, middle, bottom)) + 2
  const path = `M 6 1 H ${top - corner} Q ${top} 1 ${upper} ${corner} C ${upper + upperSlope * run / 3} ${corner + run / 3} ${lower - lowerSlope * run / 3} ${corner + 2 * run / 3} ${lower} ${height - corner} Q ${bottom} ${height - 1} ${bottom - corner} ${height - 1} H 6 Q 1 ${height - 1} 1 ${height - corner} V ${corner} Q 1 1 6 1 Z`
  return { width, height, path, rightInset: Math.ceil(width - middle + 8) }
}
const DEFAULT_CURVED_SECTION_RECTS: Partial<Record<DebugSectionKey, DebugSectionRect>> = {
  art: { x: -954, y: -500, width: 3840, height: 2160 },
  identity: { x: 140, y: 18, width: 470, height: 185 },
  stats: { x: 20, y: 203, width: 600, height: 594 },
  weapon: { x: 130, y: 797, width: 480, height: 230 },
  sequences: { x: 685, y: 23, width: 550, height: 124 },
  skills: { x: 665, y: 673, width: 590, height: 352 },
  echo0: { x: 1345, y: 18, width: 500, height: 190 },
  echo1: { x: 1415, y: 208, width: 480, height: 190 },
  echo2: { x: 1438, y: 398, width: 480, height: 190 },
  echo3: { x: 1425, y: 588, width: 480, height: 190 },
  echo4: { x: 1370, y: 778, width: 480, height: 190 },
  sonatas: { x: 1300, y: 968, width: 440, height: 59 },
  footer: { x: 19, y: 1037, width: 1882, height: 30 }
}
const DEFAULT_STRAIGHT_SECTION_RECTS: Partial<Record<DebugSectionKey, DebugSectionRect>> = {
  ...DEFAULT_CURVED_SECTION_RECTS,
  art: { x: -954, y: -500, width: 3840, height: 2160 },
  identity: { x: 19, y: 15, width: 450, height: 178 },
  stats: { x: 19, y: 201, width: 450, height: 591 },
  weapon: { x: 19, y: 802, width: 450, height: 225 },
  sequences: { x: 620, y: 23, width: 680, height: 124 },
  skills: { x: 580, y: 673, width: 760, height: 352 },
  echo0: { x: 1450, y: 15, width: 450, height: 187 },
  echo1: { x: 1450, y: 209, width: 450, height: 187 },
  echo2: { x: 1450, y: 403, width: 450, height: 187 },
  echo3: { x: 1450, y: 597, width: 450, height: 187 },
  echo4: { x: 1450, y: 791, width: 450, height: 187 },
  sonatas: { x: 1450, y: 987, width: 450, height: 40 },
  footer: { x: 19, y: 1037, width: 1882, height: 30 }
}
const LAYOUT_PRESET_DEBUG_SECTIONS: DebugSectionKey[] = ['identity', 'stats', 'weapon', 'sequences', 'skills', ...ECHO_DEBUG_SECTIONS, 'sonatas']

const clampDebugRect = (rect: DebugSectionRect, section?: DebugSectionKey): DebugSectionRect => {
  const isArt = section === 'art'
  const canvasWidth = isArt ? ART_CANVAS_WIDTH : CARD_WIDTH
  const canvasHeight = isArt ? ART_CANVAS_HEIGHT : CARD_HEIGHT
  const minimumWidth = isArt ? CARD_WIDTH / 100 : 60
  const minimumHeight = isArt ? CARD_HEIGHT / 100 : 30
  const width = Math.max(minimumWidth, Math.min(canvasWidth, rect.width))
  const height = Math.max(minimumHeight, Math.min(canvasHeight, rect.height))
  const overscanX = isArt ? (ART_CANVAS_WIDTH - CARD_WIDTH) / 2 : 0
  const overscanY = isArt ? (ART_CANVAS_HEIGHT - CARD_HEIGHT) / 2 : 0
  return {
    x: Math.max(-overscanX, Math.min(CARD_WIDTH + overscanX - width, rect.x)),
    y: Math.max(-overscanY, Math.min(CARD_HEIGHT + overscanY - height, rect.y)),
    width,
    height
  }
}

interface SavedDebugLayout {
  layoutVersion: 1 | 2 | 3
  rects: Partial<Record<DebugSectionKey, DebugSectionRect>>
  hidden: DebugSectionKey[]
  echoLayout: EchoLayoutPreset | null
  accentColor: string | null
  panelTransparency: number
  colorEchoGrades: boolean
  showRollTracks: boolean
}

interface SavedDebugLayoutCollection {
  storageVersion: 2
  characters: Record<string, SavedDebugLayout>
}

const DEFAULT_PANEL_TRANSPARENCY = 50
const defaultDebugLayout = (): SavedDebugLayout => ({ layoutVersion: 3, rects: {}, hidden: [], echoLayout: 'straight', accentColor: null, panelTransparency: DEFAULT_PANEL_TRANSPARENCY, colorEchoGrades: true, showRollTracks: false })

const parseSavedDebugLayout = (value: unknown): SavedDebugLayout | null => {
  if (!value || typeof value !== 'object') return null
  const parsed = value as { layoutVersion?: number; rects?: Record<string, Partial<DebugSectionRect>>; hidden?: string[]; echoLayout?: string | null; accentColor?: string | null; panelTransparency?: number; colorEchoGrades?: boolean; showRollTracks?: boolean } & Record<string, unknown>
  const savedRects = parsed.rects ?? parsed
  const result: Partial<Record<DebugSectionKey, DebugSectionRect>> = {}
  DEBUG_SECTIONS.forEach(([key]) => {
    const rect = savedRects[key] as Partial<DebugSectionRect> | undefined
    if (rect && [rect.x, rect.y, rect.width, rect.height].every((entry) => typeof entry === 'number' && Number.isFinite(entry))) result[key] = clampDebugRect(rect as DebugSectionRect, key)
  })
  const validKeys = new Set(DEBUG_SECTIONS.map(([key]) => key))
  const echoLayout = parsed.echoLayout === 'curved' || parsed.echoLayout === 'straight' ? parsed.echoLayout : Object.keys(result).length ? null : 'straight'
  const accentColor = typeof parsed.accentColor === 'string' && /^#[0-9a-f]{6}$/i.test(parsed.accentColor) ? parsed.accentColor : null
  const panelTransparency = typeof parsed.panelTransparency === 'number' && Number.isFinite(parsed.panelTransparency) ? Math.max(0, Math.min(100, Math.round(parsed.panelTransparency))) : DEFAULT_PANEL_TRANSPARENCY
  return { layoutVersion: parsed.layoutVersion === 3 ? 3 : parsed.layoutVersion === 2 ? 2 : 1, rects: result, hidden: (parsed.hidden ?? []).filter((key): key is DebugSectionKey => validKeys.has(key as DebugSectionKey)), echoLayout, accentColor, panelTransparency, colorEchoGrades: parsed.colorEchoGrades !== false, showRollTracks: parsed.showRollTracks === true }
}

const readDebugLayoutCollection = (): SavedDebugLayoutCollection | null => {
  try {
    const parsed = JSON.parse(window.localStorage.getItem(DEBUG_LAYOUT_STORAGE_KEY) ?? 'null') as Partial<SavedDebugLayoutCollection> | null
    if (parsed?.storageVersion !== 2 || !parsed.characters || typeof parsed.characters !== 'object') return null
    return { storageVersion: 2, characters: parsed.characters as Record<string, SavedDebugLayout> }
  } catch { return null }
}

const loadSavedDebugLayout = (characterId: string): SavedDebugLayout => {
  try {
    const raw = window.localStorage.getItem(DEBUG_LAYOUT_STORAGE_KEY)
    if (!raw) return defaultDebugLayout()
    const parsed = JSON.parse(raw) as unknown
    if (parsed && typeof parsed === 'object' && (parsed as Partial<SavedDebugLayoutCollection>).storageVersion === 2) {
      return parseSavedDebugLayout((parsed as SavedDebugLayoutCollection).characters?.[characterId]) ?? defaultDebugLayout()
    }
    const legacyLayout = parseSavedDebugLayout(parsed) ?? defaultDebugLayout()
    const migrated: SavedDebugLayoutCollection = { storageVersion: 2, characters: { [characterId]: legacyLayout } }
    window.localStorage.setItem(DEBUG_LAYOUT_STORAGE_KEY, JSON.stringify(migrated))
    return legacyLayout
  } catch { return defaultDebugLayout() }
}

const saveCharacterDebugLayout = (characterId: string, layout: SavedDebugLayout) => {
  const collection = readDebugLayoutCollection() ?? { storageVersion: 2 as const, characters: {} }
  window.localStorage.setItem(DEBUG_LAYOUT_STORAGE_KEY, JSON.stringify({ ...collection, characters: { ...collection.characters, [characterId]: layout } }))
}

const exportedLayout = (layout: SavedDebugLayout) => ({ format: 'tacet-lab-character-card-layout', version: 1, layout })

const parseImportedLayout = (value: unknown): SavedDebugLayout | null => {
  if (!value || typeof value !== 'object') return null
  const imported = value as { format?: unknown; version?: unknown; layout?: unknown }
  if (imported.format !== 'tacet-lab-character-card-layout' || imported.version !== 1) return null
  if (!imported.layout || typeof imported.layout !== 'object') return null
  const layout = imported.layout as Partial<SavedDebugLayout>
  if (layout.layoutVersion !== 3 || !layout.rects || typeof layout.rects !== 'object' || !Array.isArray(layout.hidden)) return null
  return parseSavedDebugLayout(imported.layout)
}

function DebugCoordinateInput({ section, property, rect, onChange }: { section: DebugSectionKey; property: keyof DebugSectionRect; rect: DebugSectionRect; onChange: (rect: DebugSectionRect) => void }) {
  const { minimum, maximum } = debugCoordinateRange(section, property, rect)
  return <BoundedNumberInput min={minimum} max={maximum} step="1" value={Math.round(rect[property])} onChange={(value) => onChange({ ...rect, [property]: value })}/>
}

function debugCoordinateRange(section: DebugSectionKey, property: keyof DebugSectionRect, rect: DebugSectionRect) {
  const isArt = section === 'art'
  const canvasWidth = isArt ? ART_CANVAS_WIDTH : CARD_WIDTH
  const canvasHeight = isArt ? ART_CANVAS_HEIGHT : CARD_HEIGHT
  const overscanX = isArt ? (ART_CANVAS_WIDTH - CARD_WIDTH) / 2 : 0
  const overscanY = isArt ? (ART_CANVAS_HEIGHT - CARD_HEIGHT) / 2 : 0
  if (property === 'x') return { minimum: -overscanX, maximum: CARD_WIDTH + overscanX - rect.width }
  if (property === 'y') return { minimum: -overscanY, maximum: CARD_HEIGHT + overscanY - rect.height }
  if (property === 'width') return { minimum: isArt ? CARD_WIDTH / 100 : 60, maximum: canvasWidth }
  return { minimum: isArt ? CARD_HEIGHT / 100 : 30, maximum: canvasHeight }
}

export type BuildCardStatKey = StatKey | 'tuneBreakBoost' | 'incomingHealingBonus'

export interface BuildCardStatRow {
  key: BuildCardStatKey
  label: string
}

const PRIORITY_DISPLAY_KEYS: Partial<Record<StatKey, BuildCardStatKey>> = {
  hp: 'hp', hpPercent: 'hp', atk: 'atk', atkPercent: 'atk', def: 'def', defPercent: 'def',
  critRate: 'critRate', critDamage: 'critDamage', energyRegen: 'energyRegen',
  basicDamage: 'basicDamage', heavyDamage: 'heavyDamage', skillDamage: 'skillDamage', liberationDamage: 'liberationDamage',
  spectroDamage: 'spectroDamage', fusionDamage: 'fusionDamage', glacioDamage: 'glacioDamage', electroDamage: 'electroDamage', aeroDamage: 'aeroDamage', havocDamage: 'havocDamage'
}

const contributingStatKeys = (key: BuildCardStatKey): StatKey[] => key === 'hp' ? ['hp', 'hpPercent'] : key === 'atk' ? ['atk', 'atkPercent'] : key === 'def' ? ['def', 'defPercent'] : key === 'tuneBreakBoost' || key === 'incomingHealingBonus' ? [] : [key]
const isUnweightedStat = (key: BuildCardStatKey, value: number, profile: CharacterSubstatProfile) => key !== 'energyRegen' && !(value !== 0 && /^(spectro|fusion|glacio|electro|aero|havoc)Damage$/.test(key)) && !contributingStatKeys(key).some((source) => profile.weights[source])
const contributesToStat = (source: StatKey, target: BuildCardStatKey | null) => Boolean(target && contributingStatKeys(target).includes(source))
const displayedStatKey = (source: StatKey): BuildCardStatKey => source === 'hpPercent' ? 'hp' : source === 'atkPercent' ? 'atk' : source === 'defPercent' ? 'def' : source

export function prioritizedBuildCardStats(catalog: CharacterCatalogEntry, profile: CharacterSubstatProfile): BuildCardStatRow[] {
  const rows: BuildCardStatRow[] = [
    { key: 'hp', label: 'HP' },
    { key: 'atk', label: 'ATK' },
    { key: 'def', label: 'DEF' },
    { key: 'energyRegen', label: 'Energy Regen' },
    ...(catalog.id === '1212' ? [{ key: 'incomingHealingBonus' as const, label: 'Incoming Healing Bonus' }] : [])
  ]
  const weights = new Map<BuildCardStatKey, number>()
  for (const [sourceKey, weight] of Object.entries(profile.weights) as Array<[StatKey, number]>) {
    const key = PRIORITY_DISPLAY_KEYS[sourceKey]
    if (!key || !weight) continue
    weights.set(key, Math.max(weights.get(key) ?? 0, weight))
  }
  const priorities = [...weights.entries()]
    .filter(([key]) => !rows.some((row) => row.key === key))
    .sort((left, right) => right[1] - left[1] || String(left[0]).localeCompare(String(right[0])))
    .map(([key]) => ({ key, label: statLabels[key as StatKey] }))
  const elementKey = `${catalog.element.toLowerCase()}Damage` as StatKey
  const fallback = [
    { key: 'critRate', label: 'Crit. Rate' },
    { key: 'critDamage', label: 'Crit. DMG' },
    { key: elementKey, label: `${catalog.element} DMG` }
  ] as BuildCardStatRow[]
  const ordered = [...rows, ...(priorities.length ? priorities : fallback), { key: elementKey, label: `${catalog.element} DMG` }]
  const visible = ordered.filter((row, index) => ordered.findIndex((candidate) => candidate.key === row.key) === index)
  const critRateIndex = visible.findIndex((row) => row.key === 'critRate')
  const critDamageIndex = visible.findIndex((row) => row.key === 'critDamage')
  if (critDamageIndex >= 0 && critRateIndex > critDamageIndex) {
    visible.splice(critDamageIndex, 0, visible.splice(critRateIndex, 1)[0]!)
  }
  return visible
}

function formatStat(key: StatKey, value: number) {
  return key === 'hp' || key === 'atk' || key === 'def'
    ? Math.max(0, Math.ceil(value - 1e-9)).toLocaleString('en-US')
    : `${value.toFixed(1)}%`
}

function Stars({ rarity }: { rarity: number }) {
  return <span className="cbc-stars" aria-label={`${rarity} star rarity`}>{'★'.repeat(rarity)}</span>
}

function StatIcon({ stat }: { stat: BuildCardStatKey }) {
  const iconNames: Partial<Record<BuildCardStatKey, string>> = {
    hp: 'Icon_Attribute_Health.webp', atk: 'Icon_Attribute_Attack.webp', def: 'Icon_Attribute_Defense.webp',
    critRate: 'Icon_Attribute_Crit_Rate.webp', critDamage: 'Icon_Attribute_Crit_DMG.webp', energyRegen: 'Icon_Attribute_Energy_Regen.webp',
    healingBonus: 'Icon_Attribute_Healing.webp', incomingHealingBonus: 'Icon_Attribute_Healing.webp', basicDamage: 'Icon_Basic_Attack_DMG_Amplification.webp',
    heavyDamage: 'Icon_Heavy_Attack_DMG_Amplification.webp', skillDamage: 'Icon_Resonance_Skill_DMG_Amplification.webp',
    liberationDamage: 'Icon_Resonance_Liberation_DMG_Amplification.webp', glacioDamage: 'Icon_Glacio_DMG_Bonus.webp',
    fusionDamage: 'Icon_Fusion_DMG_Bonus.webp', electroDamage: 'Icon_Electro_DMG_Bonus.webp', aeroDamage: 'Icon_Aero_DMG_Bonus.webp',
    spectroDamage: 'Icon_Spectro_DMG_Bonus.webp', havocDamage: 'Icon_Havoc_DMG_Bonus.webp',
    tuneBreakBoost: 'Icon_Attribute_Tune_Break_Boost.webp'
  }
  return <img className="cbc-stat-icon" src={`https://wuwa-optimizer.com/images/icons/${iconNames[stat] ?? 'Icon_Attribute_Attack.webp'}`} alt="" aria-hidden="true"/>
}

function richDescription(description: string) {
  const nodes: ReactNode[] = []
  const colors: string[] = []
  const tokens = description.replace(/\{Cus:[^}]*\}/g, '').split(/(<[^>]+>)/g)
  tokens.forEach((token, index) => {
    const colorOpen = token.match(/^<color=([^>]+)>$/i)
    if (colorOpen) { colors.push(colorOpen[1].toLowerCase()); return }
    if (/^<\/color>$/i.test(token)) { colors.pop(); return }
    if (/^<[^>]+>$/.test(token) || !token) return
    const color = colors.at(-1)?.replace(/[^a-z0-9_-]/g, '')
    nodes.push(<span className={color ? `cbc-rich-${color}` : undefined} key={`${index}-${token.slice(0, 10)}`}>{token}</span>)
  })
  return nodes
}

function CardTooltip({ title, children }: { title: string; children: ReactNode }) {
  return <span className="cbc-tooltip" role="tooltip"><strong>{title}</strong><span>{children}</span></span>
}

export function echoRollBreakdown(stat: { key: StatKey; value: number }) {
  const rolls = tunableRolls[stat.key] ?? []
  const index = rolls.findIndex((roll) => Math.abs(roll.value - stat.value) < .001)
  const exact = index >= 0 ? rolls[index] : undefined
  return {
    index,
    tier: exact ? index + 1 : 0,
    tierCount: rolls.length,
    probability: exact?.probability,
    minimum: rolls[0]?.value,
    maximum: rolls.at(-1)?.value,
    valid: Boolean(exact)
  }
}

function RollBreakdown({ stat }: { stat: { key: StatKey; value: number } }) {
  const breakdown = echoRollBreakdown(stat)
  const rolls = tunableRolls[stat.key] ?? []
  return <span className={`cbc-roll-breakdown ${breakdown.valid ? '' : 'is-unknown'}`} aria-label={breakdown.valid ? `Roll ${breakdown.tier} of ${breakdown.tierCount}` : 'Unknown roll value'}>
    <span className="cbc-roll-track">{rolls.map((roll, rollIndex) => <i className={breakdown.valid && rollIndex <= breakdown.index ? 'is-filled' : ''} key={roll.value}/>)}</span>
    <CardTooltip title={statLabels[stat.key]}>{breakdown.valid ? <>Roll {breakdown.tier}/{breakdown.tierCount} · {breakdown.probability!.toFixed(2)}% chance · range {formatStat(stat.key, breakdown.minimum!)}–{formatStat(stat.key, breakdown.maximum!)}</> : <>This value does not exactly match a bundled legal roll.</>}</CardTooltip>
  </span>
}

export function echoRollGradeClass(stat: { key: StatKey; value: number }) {
  const breakdown = echoRollBreakdown(stat)
  if (!breakdown.valid || breakdown.tierCount < 2) return 'roll-color-unknown'
  const quality = breakdown.tier / breakdown.tierCount
  return quality === 1 ? 'roll-color-red' : quality >= .75 ? 'roll-color-gold' : quality >= .5 ? 'roll-color-purple' : quality >= .375 ? 'roll-color-blue' : quality >= .25 ? 'roll-color-green' : 'roll-color-white'
}

function EchoRow({ echo, index, profile, editable, onOpen, debugSection, debugClassName, debugStyle, curvedRect, highlightedStat, setHighlightedStat, colorGrades, showRollTracks }: { echo?: Echo; index: number; profile: CharacterSubstatProfile; editable: boolean; onOpen: () => void; debugSection: DebugSectionKey; debugClassName: string; debugStyle?: CSSProperties; curvedRect?: DebugSectionRect; highlightedStat: BuildCardStatKey | null; setHighlightedStat: (stat: BuildCardStatKey | null) => void; colorGrades: boolean; showRollTracks: boolean }) {
  if (!echo) return <button type="button" className={`cbc-echo-row cbc-echo-slot-${index} is-empty ${editable ? 'is-editable' : ''} ${debugClassName}`} data-debug-section={debugSection} data-echo-slot={index} style={debugStyle} disabled={!editable} onClick={editable ? onOpen : undefined}>
    <span>+</span><strong>Empty Echo slot</strong><small>{index === 0 ? 'Main Echo' : `Echo ${index + 1}`}</small>
  </button>
  const catalog = echoCatalogByName.get(echo.name)
  const secondary = fixedSecondaryMainStat(echo)
  const substats = effectiveSubStats(echo)
  const score = scoreCharacterSubstats(echo, profile)
  const sonataIconSourceUrl = generatedSonataIconSources[echo.sonata]
  const scorePercentage = score.valid && score.grade ? score.percentage.toFixed(1) : undefined
  const scoreLabel = scorePercentage === undefined ? undefined : `${scorePercentage}%${score.provisional ? '*' : ''}`
  const scoreText = scoreLabel ? `${score.grade} · ${scoreLabel}` : profile.maximum > 0 ? 'Unverified' : 'Unconfigured'
  const scoreGradeClass = score.valid && score.grade ? `cbc-score-grade-${score.grade.toLowerCase()}` : ''
  const artShape = curvedRect && curvedEchoArtShape(curvedRect, debugSection)
  return <article className={`cbc-echo-row cbc-echo-slot-${index} ${index === 0 ? 'is-main' : ''} ${editable ? 'is-editable' : ''} ${colorGrades ? 'is-grade-colored' : ''} ${showRollTracks ? '' : 'is-roll-track-hidden'} ${debugClassName}`} data-debug-section={debugSection} data-echo-slot={index} draggable={editable} style={debugStyle} role={editable ? 'button' : undefined} aria-label={editable ? `Switch ${echo.name}` : `${echo.name} Echo`} tabIndex={0} onClick={editable ? onOpen : undefined} onKeyDown={editable ? (event) => { if (event.target === event.currentTarget && (event.key === 'Enter' || event.key === ' ')) { event.preventDefault(); onOpen() } } : undefined}>
    <div className="cbc-echo-center-surfaces" aria-hidden="true"><i/><i/><i/></div>
    <div className="cbc-echo-visual" style={artShape ? { left: artShape.left, width: artShape.width } : undefined}>
      <span className="cbc-echo-art" style={artShape ? { clipPath: artShape.clipPath } : undefined}>{catalog?.iconSourceUrl ? <img src={catalog.iconSourceUrl} alt=""/> : <b>◆</b>}</span>
      {sonataIconSourceUrl && <img className="cbc-echo-sonata-icon" src={sonataIconSourceUrl} alt="" title={echo.sonata}/>} 
      <i className="cbc-echo-cost">{echo.cost}</i>
    </div>
    <div className="cbc-echo-main-stats">
      {[echo.mainStat, secondary].map((stat, statIndex) => <span className={`cbc-stat-source${isUnweightedStat(stat.key, stat.value, profile) ? ' is-unweighted' : ''}${contributesToStat(stat.key, highlightedStat) ? ' is-contributing' : ''}`} tabIndex={0} onMouseEnter={() => setHighlightedStat(displayedStatKey(stat.key))} onMouseLeave={() => setHighlightedStat(null)} onFocus={() => setHighlightedStat(displayedStatKey(stat.key))} onBlur={() => setHighlightedStat(null)} key={`${stat.key}-${statIndex}`}><small><img src={statIconSource(stat.key)} alt="" aria-hidden="true"/>{statLabels[stat.key]}</small><b>{formatStat(stat.key, stat.value)}</b></span>)}
    </div>
    <div className="cbc-echo-substats">{substats.map((stat, statIndex) => {
      const shape = curvedRect && curvedEchoSubstatShape(curvedRect, debugSection, statIndex)
      return <span className={`cbc-stat-source${isUnweightedStat(stat.key, stat.value, profile) ? ' is-unweighted' : ''}${contributesToStat(stat.key, highlightedStat) ? ' is-contributing' : ''}`} style={shape ? { width: shape.width, paddingRight: shape.rightInset } : undefined} tabIndex={0} onMouseEnter={() => setHighlightedStat(displayedStatKey(stat.key))} onMouseLeave={() => setHighlightedStat(null)} onFocus={() => setHighlightedStat(displayedStatKey(stat.key))} onBlur={() => setHighlightedStat(null)} key={`${stat.key}-${statIndex}`}>
        {shape && <svg className="cbc-echo-substat-shape" viewBox={`0 0 ${shape.width} ${shape.height}`} preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <path d={shape.path} fill="rgba(225,243,246,.04)" stroke="rgba(225,243,246,.075)" vectorEffect="non-scaling-stroke"/>
        </svg>}
        <small><img src={statIconSource(stat.key)} alt="" aria-hidden="true"/>{statLabels[stat.key]}</small><b className={colorGrades ? echoRollGradeClass(stat) : ''}>{formatStat(stat.key, stat.value)}</b>{showRollTracks && <RollBreakdown stat={stat}/>}
      </span>
    })}</div>
    <div className="cbc-echo-score" onClick={(event) => event.stopPropagation()}>
      <CalculatedValue detail={characterSubstatDetail(score, profile, echo.name)} ariaLabel={`Show substat score calculation for ${echo.name}: ${scoreText}`}>
        <strong className={scoreGradeClass}>{score.valid && score.grade ? score.grade : '—'}</strong>
        <small className={(scorePercentage?.length ?? 0) >= 5 ? 'is-wide-score' : undefined}>{scoreLabel ?? scoreText}</small>
      </CalculatedValue>
    </div>
  </article>
}

interface CharacterBuildCardProps {
  character: OwnedCharacter
  catalog: CharacterCatalogEntry
  model: CharacterShowcaseModel
  settings: AppSettings
  profile: CharacterSubstatProfile
  statRows: BuildCardStatRow[]
  statDetail: (key: BuildCardStatKey, label: string) => CalculationDetail
  editable: boolean
  portraitRef: RefObject<HTMLImageElement | null>
  livePortraitRef: RefObject<AnimatedCharacterPortraitHandle | null>
  portraitFailed: boolean
  animatedPortraitReady: boolean
  pauseLivePortrait?: boolean
  enabledSkillTreeNodeIds: string[]
  onPortraitError: () => void
  onLiveReady: () => void
  onLiveFallback: () => void
  onSetLevel: (level: number) => void
  onSetSequence: (sequence: number) => void
  onSetSkillLevel: (index: number, level: number) => void
  onToggleSkillTreeNode: (id: string) => void
  onOpenWeapon: () => void
  onOpenEcho: (index: number) => void
  onMoveEcho?: (from: number, to: number) => void
  onEditPriorities: () => void
  onShowScoreInfo: () => void
  customArtworkUrl?: string
  onUploadArtwork: (file: File) => Promise<void>
  onRestoreArtwork: () => Promise<void>
  onAccentChange?: (color: string | null) => void
  layoutControlsHost?: HTMLElement | null
  layoutPanelHost?: HTMLElement | null
}

export const CharacterBuildCard = forwardRef<HTMLDivElement, CharacterBuildCardProps>(function CharacterBuildCard(props, forwardedRef) {
  const {
    character, catalog, model, settings, profile, statRows, statDetail, editable,
    portraitRef, livePortraitRef, portraitFailed, animatedPortraitReady, pauseLivePortrait = false, enabledSkillTreeNodeIds,
    onPortraitError, onLiveReady, onLiveFallback, onSetLevel, onSetSequence, onSetSkillLevel,
    onToggleSkillTreeNode, onOpenWeapon, onOpenEcho, onMoveEcho, onEditPriorities, onShowScoreInfo,
    customArtworkUrl, onUploadArtwork, onRestoreArtwork, onAccentChange, layoutControlsHost, layoutPanelHost
  } = props
  const viewportRef = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(1)
  const [manualPortraitPaused, setManualPortraitPaused] = useState(false)
  const [levelOpen, setLevelOpen] = useState(false)
  const [skillLevelOpen, setSkillLevelOpen] = useState<number | null>(null)
  const [draggedEchoSlot, setDraggedEchoSlot] = useState<number | null>(null)
  const [dropEchoSlot, setDropEchoSlot] = useState<number | null>(null)
  const savedDebugLayoutRef = useRef<SavedDebugLayout | null>(null)
  if (!savedDebugLayoutRef.current) savedDebugLayoutRef.current = loadSavedDebugLayout(catalog.id)
  const [hiddenDebugSections, setHiddenDebugSections] = useState<Set<DebugSectionKey>>(() => new Set(savedDebugLayoutRef.current?.hidden ?? []))
  const [echoLayoutPreset, setEchoLayoutPreset] = useState<EchoLayoutPreset | null>(() => savedDebugLayoutRef.current?.echoLayout ?? 'straight')
  const elementAccent = ELEMENT_ACCENTS[catalog.element] ?? '#e4bb5e'
  const [customAccent, setCustomAccent] = useState<string | null>(() => savedDebugLayoutRef.current?.accentColor ?? null)
  const [panelTransparency, setPanelTransparency] = useState(() => savedDebugLayoutRef.current?.panelTransparency ?? DEFAULT_PANEL_TRANSPARENCY)
  const [colorEchoGrades, setColorEchoGrades] = useState(() => savedDebugLayoutRef.current?.colorEchoGrades ?? true)
  const [showRollTracks, setShowRollTracks] = useState(() => savedDebugLayoutRef.current?.showRollTracks ?? false)
  const [highlightedStat, setHighlightedStat] = useState<BuildCardStatKey | null>(null)
  const [customizeOpen, setCustomizeOpen] = useState(true)
  const [debugCalibrationEnabled, setDebugCalibrationEnabled] = useState(false)
  const [selectedDebugSection, setSelectedDebugSection] = useState<DebugSectionKey>('identity')
  const [debugSectionRects, setDebugSectionRects] = useState<Partial<Record<DebugSectionKey, DebugSectionRect>>>({})
  const debugSectionOriginRectsRef = useRef<Partial<Record<DebugSectionKey, DebugSectionRect>>>({})
  const defaultDebugSectionRectsRef = useRef<Partial<Record<DebugSectionKey, DebugSectionRect>>>({})
  const debugLayoutSnapshotRef = useRef<SavedDebugLayout | null>(null)
  const savedLayoutBaselineRef = useRef<SavedDebugLayout | null>(null)
  const layoutImportRef = useRef<HTMLInputElement>(null)
  const artworkInputRef = useRef<HTMLInputElement>(null)
  const [layoutTransferStatus, setLayoutTransferStatus] = useState<string | null>(null)
  const [artworkStatus, setArtworkStatus] = useState<string | null>(null)
  const accentStyle = { '--cbc-accent': customAccent ?? elementAccent, '--cbc-panel-fill': `${100 - panelTransparency}%`, '--cbc-panel-opacity': (100 - panelTransparency) / 100 } as CSSProperties
  const debugSectionClass = (section: DebugSectionKey, className: string) => `${className} cbc-debug-section${hiddenDebugSections.has(section) ? ' is-debug-hidden' : ''}`
  const debugSectionStyle = (section: DebugSectionKey): CSSProperties | undefined => {
    const rect = debugSectionRects[section], initial = debugSectionOriginRectsRef.current[section]
    if (!rect || !initial) return undefined
    if (section === 'sequences' || section === 'skills') {
      return { left: rect.x - 1, top: rect.y - 1, bottom: 'auto', transform: 'none', width: rect.width, height: rect.height }
    }
    return {
      '--cbc-debug-x': `${rect.x - initial.x}px`, '--cbc-debug-y': `${rect.y - initial.y}px`,
      width: rect.width, height: rect.height
    } as CSSProperties
  }
  const toggleDebugSection = (section: DebugSectionKey) => setHiddenDebugSections((current) => {
    const next = new Set(current)
    if (next.has(section)) next.delete(section)
    else next.add(section)
    return next
  })

  useEffect(() => {
    const viewport = viewportRef.current
    if (!viewport) return
    const resize = () => setScale(Math.min(1, viewport.clientWidth / CARD_WIDTH))
    resize()
    const observer = new ResizeObserver(resize)
    observer.observe(viewport)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!layoutPanelHost) return
    layoutPanelHost.style.height = `${CARD_HEIGHT * scale}px`
    return () => { layoutPanelHost.style.height = '' }
  }, [layoutPanelHost, scale])

  useEffect(() => onAccentChange?.(customAccent), [customAccent, onAccentChange])

  useEffect(() => {
    const saved = loadSavedDebugLayout(catalog.id)
    savedDebugLayoutRef.current = saved
    debugLayoutSnapshotRef.current = null
    savedLayoutBaselineRef.current = null
    setCustomizeOpen(true)
    setManualPortraitPaused(false)
    setDebugCalibrationEnabled(false)
    setHiddenDebugSections(new Set(saved.hidden))
    setEchoLayoutPreset(saved.echoLayout)
    setCustomAccent(saved.accentColor)
    setPanelTransparency(saved.panelTransparency)
    setColorEchoGrades(saved.colorEchoGrades)
    setShowRollTracks(saved.showRollTracks)
    setLayoutTransferStatus(null)
  }, [catalog.id])

  useEffect(() => {
    debugSectionOriginRectsRef.current = {}
    defaultDebugSectionRectsRef.current = {}
    setDebugSectionRects({})
    let measureFrame = 0
    const resetFrame = requestAnimationFrame(() => {
      measureFrame = requestAnimationFrame(() => {
        const card = viewportRef.current?.querySelector<HTMLElement>('.cbc-card')
        if (!card) return
        const cardBounds = card.getBoundingClientRect()
        const scaleX = CARD_WIDTH / cardBounds.width, scaleY = CARD_HEIGHT / cardBounds.height
        const measured: Partial<Record<DebugSectionKey, DebugSectionRect>> = {}
        DEBUG_SECTIONS.forEach(([key]) => {
          const element = card.querySelector<HTMLElement>(`[data-debug-section="${key}"]`)
          if (!element) return
          const bounds = element.getBoundingClientRect()
          measured[key] = {
            x: (bounds.left - cardBounds.left) * scaleX,
            y: (bounds.top - cardBounds.top) * scaleY,
            width: bounds.width * scaleX,
            height: bounds.height * scaleY
          }
        })
        const defaults = {
          ...measured,
          ...DEFAULT_STRAIGHT_SECTION_RECTS,
          ...(catalog.rarity === 4 || catalog.name.startsWith('Rover:') || STANDARD_FIVE_STAR_NAMES.has(catalog.name) ? { art: SHARED_CHARACTER_ART_RECT } : {})
        }
        if (!settings.liveCharacterArt && defaults.art) {
          const width = CARD_WIDTH * STATIC_CHARACTER_ART_ZOOM, height = CARD_HEIGHT * STATIC_CHARACTER_ART_ZOOM
          defaults.art = { x: defaults.art.x - (width - defaults.art.width) / 2, y: defaults.art.y - (height - defaults.art.height) / 2, width, height }
        }
        debugSectionOriginRectsRef.current = measured
        defaultDebugSectionRectsRef.current = defaults
        const restored = { ...defaults, ...(savedDebugLayoutRef.current?.rects ?? {}) }
        const savedPreset = savedDebugLayoutRef.current?.echoLayout
        const defaultSonata = DEFAULT_CURVED_SECTION_RECTS.sonatas
        if ((savedDebugLayoutRef.current?.layoutVersion ?? 1) < 3 && restored.sonatas && defaultSonata) restored.sonatas = { ...restored.sonatas, width: defaultSonata.width, height: defaultSonata.height }
        if (savedPreset) LAYOUT_PRESET_DEBUG_SECTIONS.forEach((section) => {
          const presetRect = (savedPreset === 'curved' ? DEFAULT_CURVED_SECTION_RECTS : DEFAULT_STRAIGHT_SECTION_RECTS)[section]
          if (presetRect && (!savedDebugLayoutRef.current?.rects[section] || (savedDebugLayoutRef.current?.layoutVersion ?? 1) < 3)) restored[section] = { ...presetRect }
        })
        if (savedDebugLayoutRef.current) {
          if (!debugLayoutSnapshotRef.current) debugLayoutSnapshotRef.current = { ...savedDebugLayoutRef.current, rects: restored }
          savedLayoutBaselineRef.current = { ...savedDebugLayoutRef.current, layoutVersion: 3, rects: restored }
        }
        setDebugSectionRects(restored)
      })
    })
    return () => { cancelAnimationFrame(resetFrame); cancelAnimationFrame(measureFrame) }
  }, [catalog.id, settings.liveCharacterArt])

  const updateDebugSectionRect = (section: DebugSectionKey, rect: DebugSectionRect) => {
    setDebugSectionRects((current) => ({ ...current, [section]: clampDebugRect(rect, section) }))
  }
  const applyEchoLayoutPreset = (preset: EchoLayoutPreset) => {
    const presetRects = preset === 'curved' ? DEFAULT_CURVED_SECTION_RECTS : DEFAULT_STRAIGHT_SECTION_RECTS
    setDebugSectionRects((current) => {
      const next = { ...current }
      LAYOUT_PRESET_DEBUG_SECTIONS.forEach((section) => {
        const presetRect = presetRects[section]
        if (presetRect) next[section] = { ...presetRect }
      })
      return next
    })
    setEchoLayoutPreset(preset)
  }
  const beginDebugSectionDrag = (event: React.PointerEvent, section: DebugSectionKey, mode: 'move' | 'resize') => {
    const card = viewportRef.current?.querySelector<HTMLElement>('.cbc-card'), initial = debugSectionRects[section]
    if (!card || !initial) return
    const bounds = card.getBoundingClientRect(), scaleX = CARD_WIDTH / bounds.width, scaleY = CARD_HEIGHT / bounds.height
    event.preventDefault(); event.stopPropagation(); event.currentTarget.setPointerCapture(event.pointerId); setSelectedDebugSection(section)
    const startX = event.clientX, startY = event.clientY
    const move = (next: PointerEvent) => {
      const dx = (next.clientX - startX) * scaleX, dy = (next.clientY - startY) * scaleY
      updateDebugSectionRect(section, mode === 'move' ? { ...initial, x: initial.x + dx, y: initial.y + dy } : { ...initial, width: initial.width + dx, height: initial.height + dy })
    }
    const end = () => { window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', end) }
    window.addEventListener('pointermove', move); window.addEventListener('pointerup', end, { once: true })
  }
  const resetDebugSection = (section: DebugSectionKey) => {
    const initial = (echoLayoutPreset === 'curved' && LAYOUT_PRESET_DEBUG_SECTIONS.includes(section) ? DEFAULT_CURVED_SECTION_RECTS[section] : undefined) ?? defaultDebugSectionRectsRef.current[section]
    if (initial) {
      setDebugSectionRects((current) => ({ ...current, [section]: { ...initial } }))
    }
  }
  const resetAllDebugSections = () => {
    setDebugSectionRects(Object.fromEntries(Object.entries(defaultDebugSectionRectsRef.current).map(([key, rect]) => [key, { ...rect }])) as Partial<Record<DebugSectionKey, DebugSectionRect>>)
    setEchoLayoutPreset('straight')
    setCustomAccent(null)
    setPanelTransparency(DEFAULT_PANEL_TRANSPARENCY)
    setColorEchoGrades(true)
    setShowRollTracks(false)
  }
  const beginDebugPositioning = () => {
    debugLayoutSnapshotRef.current = {
      layoutVersion: 3,
      rects: Object.fromEntries(Object.entries(debugSectionRects).map(([key, rect]) => [key, { ...rect }])) as Partial<Record<DebugSectionKey, DebugSectionRect>>,
      hidden: [...hiddenDebugSections],
      echoLayout: echoLayoutPreset,
      accentColor: customAccent,
      panelTransparency,
      colorEchoGrades,
      showRollTracks
    }
    setCustomizeOpen(true)
  }
  const cancelDebugPositioning = () => {
    if (!confirmDiscardChanges(layoutDirty)) return false
    const snapshot = savedLayoutBaselineRef.current
    if (snapshot) {
      setDebugSectionRects(Object.fromEntries(Object.entries(snapshot.rects).map(([key, rect]) => [key, { ...rect }])) as Partial<Record<DebugSectionKey, DebugSectionRect>>)
      setHiddenDebugSections(new Set(snapshot.hidden))
      setEchoLayoutPreset(snapshot.echoLayout)
      setCustomAccent(snapshot.accentColor)
      setPanelTransparency(snapshot.panelTransparency)
      setColorEchoGrades(snapshot.colorEchoGrades)
      setShowRollTracks(snapshot.showRollTracks)
    }
    return true
  }
  const saveDebugPositioning = () => {
    const saved = { layoutVersion: 3 as const, rects: debugSectionRects, hidden: [...hiddenDebugSections], echoLayout: echoLayoutPreset, accentColor: customAccent, panelTransparency, colorEchoGrades, showRollTracks }
    try { saveCharacterDebugLayout(catalog.id, saved) } catch { setLayoutTransferStatus('Could not save layout. Your changes are still pending.'); return }
    savedDebugLayoutRef.current = saved
    savedLayoutBaselineRef.current = saved
    debugLayoutSnapshotRef.current = { ...saved, rects: { ...saved.rects } }
    setLayoutTransferStatus('Layout saved.')
  }
  const currentDebugLayout = (): SavedDebugLayout => ({ layoutVersion: 3, rects: debugSectionRects, hidden: [...hiddenDebugSections], echoLayout: echoLayoutPreset, accentColor: customAccent, panelTransparency, colorEchoGrades, showRollTracks })
  const layoutDirty = Boolean(savedLayoutBaselineRef.current) && JSON.stringify(currentDebugLayout()) !== JSON.stringify(savedLayoutBaselineRef.current)
  useUnsavedChanges(layoutDirty)
  const exportDebugLayout = () => {
    const blob = new Blob([JSON.stringify(exportedLayout(currentDebugLayout()), null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = `${catalog.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'character'}-card-layout.json`
    anchor.click()
    URL.revokeObjectURL(url)
    setLayoutTransferStatus('Layout exported.')
  }
  const importDebugLayout = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    try {
      const imported = parseImportedLayout(JSON.parse(await file.text()))
      if (!imported) throw new Error('Unsupported layout file')
      const rects = { ...defaultDebugSectionRectsRef.current, ...imported.rects }
      if (imported.echoLayout === 'curved') LAYOUT_PRESET_DEBUG_SECTIONS.forEach((section) => {
        rects[section] = imported.rects[section] ?? DEFAULT_CURVED_SECTION_RECTS[section]
      })
      setDebugSectionRects(rects)
      setHiddenDebugSections(new Set(imported.hidden))
      setEchoLayoutPreset(imported.echoLayout)
      setCustomAccent(imported.accentColor)
      setPanelTransparency(imported.panelTransparency)
      setColorEchoGrades(imported.colorEchoGrades)
      setShowRollTracks(imported.showRollTracks)
      setLayoutTransferStatus('Layout imported. Save changes to keep it for this character.')
    } catch {
      setLayoutTransferStatus('That file is not a valid Tacet Lab card layout.')
    }
  }
  const artRect = debugSectionRects.art
  const liveArtRect = artRect ?? INITIAL_ART_RECT
  const maximumArtZoom = Math.floor(Math.min(ART_CANVAS_WIDTH / CARD_WIDTH, ART_CANVAS_HEIGHT / CARD_HEIGHT) * 100)
  const artZoom = artRect ? Math.round(artRect.width / CARD_WIDTH * 100) : 200
  const updateArtZoom = (zoom: number) => {
    if (!artRect) return
    const scale = zoom / 100
    const width = CARD_WIDTH * scale
    const height = CARD_HEIGHT * scale
    updateDebugSectionRect('art', {
      x: artRect.x - (width - artRect.width) / 2,
      y: artRect.y - (height - artRect.height) / 2,
      width,
      height
    })
  }
  const uploadArtwork = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    setArtworkStatus('Saving artwork...')
    try {
      await onUploadArtwork(file)
      setArtworkStatus('Custom artwork saved in this browser.')
    } catch (error) {
      setArtworkStatus(error instanceof Error ? error.message : 'Artwork could not be saved.')
    }
  }
  const restoreArtwork = async () => {
    setArtworkStatus('Restoring default artwork...')
    try {
      await onRestoreArtwork()
      setArtworkStatus('Default artwork restored.')
    } catch (error) {
      setArtworkStatus(error instanceof Error ? error.message : 'Default artwork could not be restored.')
    }
  }

  const sonataDetails = useMemo(() => model.sonatas.map((active) => ({
    ...active,
    effects: sonataCatalog.find((entry) => entry.name === active.name)?.effects.filter((effect) => active.count >= effect.pieces) ?? []
  })), [model.sonatas])

  const energyRegenMinimum = settings.characterEnergyRegenMinimums[catalog.id] ?? 0
  const buildScore = useMemo(() => {
    if (profile.maximum <= 0) return { label: 'Unconfigured', grade: undefined as string | undefined, energyRequirementMet: true }
    if (!model.equippedEchoes.length) return { label: 'No Echoes', grade: undefined as string | undefined, energyRequirementMet: true }
    const score = scoreCharacterBuildSubstats(model.equippedEchoes, profile, energyRegenMinimum, model.finalStats.energyRegen)
    if (!score.valid) return { label: 'Unverified', grade: undefined as string | undefined, energyRequirementMet: score.energyRequirementMet }
    const erShortfall = Math.max(0, energyRegenMinimum - model.finalStats.energyRegen)
    return { ...score, label: `${score.percentage.toFixed(1)}%${score.provisional ? '*' : ''}${score.energyRequirementMet ? '' : ` · ER -${erShortfall.toFixed(1)}%`}` }
  }, [energyRegenMinimum, model.equippedEchoes, model.finalStats.energyRegen, profile])
  const bonusSourceContributes = (idPrefix: string) => Boolean(highlightedStat && model.statBonusSources.some((source) => source.id.startsWith(idPrefix) && source.lines.some((line) => contributesToStat(line.key, highlightedStat))))
  const bonusSourceStat = (idPrefix: string) => model.statBonusSources.find((source) => source.id.startsWith(idPrefix))?.lines[0]?.key
  const weaponContributes = highlightedStat === 'atk' || Boolean(model.weapon?.secondaryStat && contributesToStat(model.weapon.secondaryStat.key, highlightedStat)) || bonusSourceContributes('weapon-')
  const highlightedSkillNode = Boolean(highlightedStat && SKILLS.some(([key], index) => {
    const regular = catalog.skillTreeExtras.bonusStatBranches[key].map((bonus, sourceIndex) => ({ bonus, id: skillTreeBonusId(key, sourceIndex) }))
    const nodes = index === 2 ? [...regular, ...catalog.skillTreeExtras.inherentSkills.map((bonus, sourceIndex) => ({ bonus, id: inherentSkillBonusId(sourceIndex) }))] : regular
    return nodes.some(({ bonus, id }) => enabledSkillTreeNodeIds.includes(id) && Boolean(skillTreeStatLine(bonus.name, bonus.description)?.key && contributesToStat(skillTreeStatLine(bonus.name, bonus.description)!.key, highlightedStat)))
  }))
  const dragSlot = (target: EventTarget) => {
    const value = (target as HTMLElement).closest('[data-echo-slot]')?.getAttribute('data-echo-slot')
    return value === undefined || value === null ? null : Number(value)
  }
  const endEchoDrag = () => { setDraggedEchoSlot(null); setDropEchoSlot(null) }
  const startEchoDrag = (event: React.DragEvent<HTMLElement>) => {
    const slot = dragSlot(event.target)
    const echo = slot === null ? undefined : model.echoSlots[slot]
    if (!editable || !echo) { event.preventDefault(); return }
    event.dataTransfer.effectAllowed = 'move'
    event.dataTransfer.setData('text/plain', echo.id)
    setDraggedEchoSlot(slot)
  }
  const overEchoSlot = (event: React.DragEvent<HTMLElement>) => {
    const slot = dragSlot(event.target)
    if (draggedEchoSlot === null || slot === null) return
    event.preventDefault()
    event.dataTransfer.dropEffect = 'move'
    setDropEchoSlot(slot)
  }
  const dropEcho = (event: React.DragEvent<HTMLElement>) => {
    const slot = dragSlot(event.target)
    if (draggedEchoSlot !== null && slot !== null) {
      event.preventDefault()
      if (draggedEchoSlot !== slot) onMoveEcho?.(draggedEchoSlot, slot)
    }
    endEchoDrag()
  }
  const curvedStatsRect = debugSectionRects.stats ?? DEFAULT_CURVED_SECTION_RECTS.stats!
  const curvedWeaponRect = debugSectionRects.weapon ?? DEFAULT_CURVED_SECTION_RECTS.weapon!
  const weaponStyle = debugSectionStyle('weapon')
  const weaponTop = curvedWeaponRect.y + 14
  const weaponBottom = curvedWeaponRect.y + curvedWeaponRect.height - 20
  const weaponTopEdges = curvedSectionEdges(weaponTop, 'left', 'weapon', curvedWeaponRect)
  const weaponBottomEdges = curvedSectionEdges(weaponBottom, 'left', 'weapon', curvedWeaponRect)
  const weaponLeft = Math.max(weaponTopEdges.left, weaponBottomEdges.left)
  const weaponRight = Math.min(weaponTopEdges.right, weaponBottomEdges.right)
  const weaponRightPadding = Math.max(20, Math.ceil(curvedWeaponRect.x + curvedWeaponRect.width - weaponRight + CURVED_CONTENT_EDGE_INSET))
  const weaponStatEdge = curvedSectionEdges(curvedWeaponRect.y + curvedWeaponRect.height / 2, 'left', 'weapon', curvedWeaponRect).right
  const weaponStatPadding = Math.ceil(curvedWeaponRect.x + curvedWeaponRect.width - weaponStatEdge + CURVED_CONTENT_EDGE_INSET)
  const curvedWeaponStyle = {
    ...weaponStyle,
    paddingLeft: Math.max(12, Math.ceil(weaponLeft - curvedWeaponRect.x + CURVED_CONTENT_EDGE_INSET)),
    paddingRight: weaponRightPadding,
    '--cbc-weapon-stat-extra-width': `${Math.max(0, weaponRightPadding - weaponStatPadding)}px`
  } as CSSProperties
  const weaponArtClip = echoLayoutPreset === 'curved' ? curvedPanelBand(
    curvedWeaponRect, 'weapon', 'left', curvedWeaponRect.x, curvedWeaponRect.y
  ) : undefined
  const curvedStatRowHeight = Math.max(44, (curvedStatsRect.height - 56 - 96) / Math.max(1, statRows.length))
  const curvedBands = (sections: DebugSectionKey[], side: 'left' | 'right') => sections
    .filter((section) => !hiddenDebugSections.has(section))
    .map((section) => ({ section, path: curvedPanelBand(debugSectionRects[section] ?? DEFAULT_CURVED_SECTION_RECTS[section]!, section, side) }))
  const curvedSurfaces = echoLayoutPreset === 'curved' ? [
    { kind: 'panel', bands: curvedBands(['identity', 'stats', 'weapon'], 'left') },
    { kind: 'echo', bands: curvedBands(ECHO_DEBUG_SECTIONS, 'right') },
    { kind: 'sonata', bands: curvedBands(['sonatas'], 'right') }
  ] : []

  return <div className="cbc-card-layout" style={accentStyle}>
    <div className="cbc-viewport" ref={viewportRef} style={{ height: CARD_HEIGHT * scale }}>
    <div ref={forwardedRef} className={`cs-export-frame cbc-card cbc-debug-enabled${echoLayoutPreset === 'curved' ? ' is-curved-layout' : ''}${highlightedStat ? ' is-stat-highlighting' : ''}`} style={{ ...accentStyle, transform: `scale(${scale})` }}>
      <section className="cbc-art-stage" aria-label={`${catalog.name} character artwork`}>
        <div className={debugSectionClass('art', 'cbc-art-positioner')} data-debug-section="art" style={debugSectionStyle('art')}>
          <img ref={portraitRef} className={`cbc-character-art ${portraitFailed && !customArtworkUrl ? 'is-fallback' : ''} ${settings.liveCharacterArt && animatedPortraitReady && !customArtworkUrl ? 'is-live-hidden' : ''}`} src={customArtworkUrl ?? (portraitFailed ? catalog.iconSourceUrl : (catalog.portraitSourceUrl || catalog.iconSourceUrl))} alt={catalog.name} onError={onPortraitError}/>
          {settings.liveCharacterArt && <div className="cbc-live-portrait-viewport" style={{ left: -liveArtRect.x, top: -liveArtRect.y }}>
            <img className="cbc-live-portrait-snapshot" alt="" aria-hidden="true"/>
            {!customArtworkUrl && catalog.spineSkeletonSourceUrl && catalog.spineAtlasSourceUrl && <AnimatedCharacterPortrait ref={livePortraitRef} skeletonSourceUrl={catalog.spineSkeletonSourceUrl} atlasSourceUrl={catalog.spineAtlasSourceUrl} artRect={liveArtRect} renderScale={scale} paused={manualPortraitPaused || pauseLivePortrait || levelOpen || skillLevelOpen !== null} onReady={onLiveReady} onFallback={onLiveFallback}/>}
          </div>}
        </div>
      </section>
      {echoLayoutPreset === 'curved' && <>
        {curvedSurfaces.filter(({ bands }) => bands.length > 0).map(({ kind, bands }) =>
          <div className={`cbc-curved-glass cbc-curved-glass-${kind} cbc-glass`} style={{ clipPath: `path("${bands.map(({ path }) => path).join(' ')}")` }} aria-hidden="true" key={kind}/>
        )}
        <svg className="cbc-curved-blocks" viewBox="0 0 1920 1080" aria-hidden="true" focusable="false">
          {curvedSurfaces.flatMap(({ bands }) => bands).map(({ section, path }) => <path className="cbc-curved-section-surface" data-curved-section={section} data-drop-target={dropEchoSlot !== null && section === ECHO_DEBUG_SECTIONS[dropEchoSlot] ? true : undefined} d={path} fill="none" stroke="var(--cbc-edge, rgba(240,240,240,.12))" key={section}/>)}
        </svg>
      </>}

      <section className={debugSectionClass('sequences', 'cbc-sequences')} data-debug-section="sequences" style={debugSectionStyle('sequences')} aria-label={`Sequence ${character.sequence}`}>{catalog.sequenceIcons.slice(0, 6).map((sequence) => { const sourceStat = bonusSourceStat(`sequence-${sequence.sequence}`); return <button type="button" key={sequence.sequence} aria-disabled={!editable} className={`${character.sequence >= sequence.sequence ? 'is-unlocked' : 'is-locked'} cbc-stat-source${bonusSourceContributes(`sequence-${sequence.sequence}`) ? ' is-contributing' : ''}`} onMouseEnter={() => sourceStat && setHighlightedStat(displayedStatKey(sourceStat))} onMouseLeave={() => setHighlightedStat(null)} onFocus={() => sourceStat && setHighlightedStat(displayedStatKey(sourceStat))} onBlur={() => setHighlightedStat(null)} onClick={() => { if (editable) onSetSequence(character.sequence === sequence.sequence ? sequence.sequence - 1 : sequence.sequence) }}>
        <span className="cbc-sequence-frame" style={{ '--cbc-sequence-mask': `url("${SEQUENCE_STAR_URL}")` } as CSSProperties}>
          <span className="cbc-sequence-glow" aria-hidden="true"/>
          <img className="cbc-sequence-star" src={SEQUENCE_STAR_URL} alt=""/>
          <img className="cbc-sequence-icon" src={sequence.iconSourceUrl} alt=""/>
        </span><CardTooltip title={`S${sequence.sequence} · ${sequence.name}`}>{richDescription(sequence.description)}</CardTooltip>
      </button>})}</section>

      <section className={`${debugSectionClass('skills', 'cbc-skills')}${highlightedSkillNode ? ' is-stat-node-active' : ''}`} data-debug-section="skills" style={debugSectionStyle('skills')} aria-label="Skills">
        <div className="cbc-skill-columns">{SKILLS.map(([key, label], index) => {
          const skill = catalog.skillIcons[key]
          const regularBonuses = catalog.skillTreeExtras.bonusStatBranches[key].map((bonus, sourceIndex) => ({ bonus, id: skillTreeBonusId(key, sourceIndex) }))
          const bonuses = index === 2 ? [...regularBonuses, ...catalog.skillTreeExtras.inherentSkills.map((bonus, sourceIndex) => ({ bonus, id: inherentSkillBonusId(sourceIndex) }))] : regularBonuses
          return <div className="cbc-skill-column" onMouseLeave={() => setSkillLevelOpen((open) => open === index ? null : open)} key={key}>
            <div className="cbc-skill-bonuses">
              <div className="cbc-skill-bonus-nodes">{bonuses.map(({ bonus, id }) => { const nodeStat = skillTreeStatLine(bonus.name, bonus.description); const contributes = enabledSkillTreeNodeIds.includes(id) && Boolean(nodeStat && contributesToStat(nodeStat.key, highlightedStat)); return <button type="button" aria-label={bonus.name} aria-disabled={!editable} className={`${enabledSkillTreeNodeIds.includes(id) ? 'is-enabled' : 'is-disabled'} cbc-stat-source${contributes ? ' is-contributing' : ''}`} onMouseEnter={() => nodeStat && setHighlightedStat(displayedStatKey(nodeStat.key))} onMouseLeave={() => setHighlightedStat(null)} onFocus={() => nodeStat && setHighlightedStat(displayedStatKey(nodeStat.key))} onBlur={() => setHighlightedStat(null)} onClick={() => { if (editable) onToggleSkillTreeNode(id) }} key={id}><span><img src={bonus.iconSourceUrl} alt=""/></span></button> })}</div>
            </div>
            <button type="button" className="cbc-main-skill" aria-label={`${skill.name}, level ${model.skillLevels[index]}`} aria-disabled={!editable} onClick={() => { if (editable) setSkillLevelOpen(skillLevelOpen === index ? null : index) }}><span><img src={skill.iconSourceUrl} alt=""/></span><small>Lv. {model.skillLevels[index]}</small></button>
            {skillLevelOpen === index && editable && <div className="cbc-edit-popover cbc-skill-level-popover"><strong className="cbc-skill-level-title">{label}</strong><div><button type="button" disabled={model.skillLevels[index] <= 1} onClick={() => onSetSkillLevel(index, model.skillLevels[index] - 1)}>−</button><BoundedNumberInput aria-label={`${label} level`} min={1} max={10} step="1" value={model.skillLevels[index]} onChange={(level) => onSetSkillLevel(index, level)}/><button type="button" disabled={model.skillLevels[index] >= 10} onClick={() => onSetSkillLevel(index, model.skillLevels[index] + 1)}>+</button></div></div>}
          </div>
        })}</div>
        <div className="cbc-extra-skills">{[catalog.skillTreeExtras.outroSkill, catalog.skillTreeExtras.tuneBreakSkill].map((skill, index) => skill?.iconSourceUrl && <button type="button" aria-label={skill.name} key={`${skill.name}-${index}`}><span><img src={skill.iconSourceUrl} alt=""/></span><SkillCircleWave/></button>)}</div>
      </section>

      <div className="cbc-left-column">
        <section className={`${debugSectionClass('identity', `cbc-identity${echoLayoutPreset === 'curved' ? '' : ' cbc-glass'}`)}${editable ? ' is-editable' : ''}`} data-debug-section="identity" style={debugSectionStyle('identity')} role={editable ? 'button' : undefined} tabIndex={editable ? 0 : undefined} onClick={editable ? () => setLevelOpen((open) => !open) : undefined} onKeyDown={editable ? (event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); setLevelOpen((open) => !open) } } : undefined}>
          <div><h1 style={{ fontSize: `${Math.max(23, 38 - Math.max(0, catalog.name.length - 10) * 1.15)}px` }}>{catalog.name}</h1><div className="cbc-identity-owner"><span>{settings.displayName.trim() || 'Resonator'}</span><small>{settings.uid.trim() ? `${settings.uid.trim()}` : ''}</small></div></div>
          <p>{catalog.title}</p>
          <button type="button" className={editable ? 'is-editable' : ''} disabled={!editable} onClick={(event) => { event.stopPropagation(); setLevelOpen((open) => !open) }}><strong>Lv. {character.level}</strong><Stars rarity={catalog.rarity}/></button>
          <div className="cbc-identity-tags"><span>{catalog.element}</span><span>{catalog.weaponType}</span><span>{catalog.role}</span></div>
          {levelOpen && editable && <div className="cbc-edit-popover cbc-level-popover" onClick={(event) => event.stopPropagation()}>{LEVELS.map((level) => <button type="button" className={level === character.level ? 'active' : ''} onClick={() => { onSetLevel(level); setLevelOpen(false) }} key={level}>{level}</button>)}</div>}
        </section>

        <section className={`${debugSectionClass('stats', `cbc-stats${echoLayoutPreset === 'curved' ? '' : ' cbc-glass'}`)}${editable ? ' is-editable' : ''}`} data-debug-section="stats" style={debugSectionStyle('stats')} role={editable ? 'button' : undefined} tabIndex={editable ? 0 : undefined} onClick={editable ? onEditPriorities : undefined} onKeyDown={editable ? (event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); onEditPriorities() } } : undefined}>
          <header><strong>Resonator statistics</strong><div className="cbc-stat-actions"><button type="button" title={editable ? 'Edit character stat priorities' : 'Stat priorities are read-only for this loadout'} disabled={!editable} onClick={(event) => { event.stopPropagation(); if (editable) onEditPriorities() }}><Icon name="settings"/></button></div></header>
          <div className="cbc-stat-list">{statRows.map(({ key, label }, index) => {
            const detail = statDetail(key, label)
            const value = key === 'tuneBreakBoost' ? Number(detail.value) : key === 'incomingHealingBonus' ? model.incomingHealingBonus : model.finalStats[key as keyof typeof model.finalStats] ?? 0
            return <div className={`cbc-stat-row${highlightedStat === key ? ' is-active' : ''}`} style={echoLayoutPreset === 'curved' ? curvedStatRowStyle(curvedStatsRect, curvedStatRowHeight, index) : undefined} key={key} tabIndex={0} onMouseEnter={() => setHighlightedStat(key)} onMouseLeave={() => setHighlightedStat(null)} onFocus={() => setHighlightedStat(key)} onBlur={() => setHighlightedStat(null)}><StatIcon stat={key}/><span>{label}</span><b>{key === 'tuneBreakBoost' ? Number(value).toFixed(1) : formatStat(key as StatKey, Number(value))}</b></div>
          })}</div>
          <div className="cbc-build-score" onClick={(event) => event.stopPropagation()} onKeyDown={(event) => event.stopPropagation()}><EchoWaveform paused={pauseLivePortrait}/><span>Substat score</span><div><strong>{buildScore.grade ?? '—'}</strong><b title={buildScore.energyRequirementMet ? undefined : `Energy Regen target: ${energyRegenMinimum}%`}>{buildScore.label}</b><button type="button" className="cbc-build-score-info" aria-label="How Substat Score works" title="How Substat Score works" onClick={onShowScoreInfo}>?</button></div></div>
        </section>

        <section className={`${debugSectionClass('weapon', `cbc-weapon${echoLayoutPreset === 'curved' ? '' : ' cbc-glass'} ${editable ? 'is-editable' : ''}`)}${weaponContributes ? ' is-contributing-source-panel' : ''}`} data-debug-section="weapon" style={echoLayoutPreset === 'curved' ? curvedWeaponStyle : weaponStyle} tabIndex={editable ? 0 : undefined} onClick={editable ? onOpenWeapon : undefined} onKeyDown={editable ? (event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); onOpenWeapon() } } : undefined}>
          {model.weapon ? <>
            {weaponArtClip ? <div className="cbc-weapon-art" style={{ clipPath: `path("${weaponArtClip}")` }}>
              <img src={model.weapon.catalog.iconSourceUrl} alt=""/>
            </div> : <img src={model.weapon.catalog.iconSourceUrl} alt=""/>}
            <div><h2>{model.weapon.catalog.name}</h2><Stars rarity={model.weapon.catalog.rarity}/><span>Lv. {model.weapon.owned.level} · R{model.weapon.owned.rank}</span><dl><div className={`cbc-stat-source${highlightedStat === 'atk' ? ' is-contributing' : ''}`} tabIndex={0} onMouseEnter={() => setHighlightedStat('atk')} onMouseLeave={() => setHighlightedStat(null)} onFocus={() => setHighlightedStat('atk')} onBlur={() => setHighlightedStat(null)}><dt><img className="weapon-stat-icon" src={statIconSource('atk')} alt="" aria-hidden="true"/>Base ATK</dt><dd>{model.weapon.levelStats.baseAtk}</dd></div><div className={`cbc-stat-source${model.weapon.secondaryStat && contributesToStat(model.weapon.secondaryStat.key, highlightedStat) ? ' is-contributing' : ''}`} tabIndex={0} onMouseEnter={() => model.weapon?.secondaryStat && setHighlightedStat(displayedStatKey(model.weapon.secondaryStat.key))} onMouseLeave={() => setHighlightedStat(null)} onFocus={() => model.weapon?.secondaryStat && setHighlightedStat(displayedStatKey(model.weapon.secondaryStat.key))} onBlur={() => setHighlightedStat(null)}><dt><img className="weapon-stat-icon" src={weaponStatIconSource(model.weapon.catalog.secondaryStat)} alt="" aria-hidden="true"/>{model.weapon.catalog.secondaryStat}</dt><dd>{model.weapon.levelStats.secondaryStatValue}</dd></div></dl></div>
            <CardTooltip title={model.weapon.catalog.passiveName || model.weapon.catalog.name}>{model.weapon.catalog.passiveEffects[Math.max(0, model.weapon.owned.rank - 1)] || model.weapon.catalog.description}</CardTooltip>
          </> : <button type="button" disabled={!editable}><span>+</span><strong>No weapon equipped</strong><small>{catalog.weaponType}</small></button>}
        </section>
      </div>

      <div className="cbc-center-column">
        {settings.liveCharacterArt && !customArtworkUrl && catalog.spineSkeletonSourceUrl && catalog.spineAtlasSourceUrl && <button type="button" className="cbc-animation-toggle" role="switch" aria-label="Animated portrait" aria-checked={!manualPortraitPaused} onClick={() => setManualPortraitPaused((paused) => !paused)}/>}
      </div>

      <div className="cbc-right-column">
        <section className={`cbc-echo-stage${dropEchoSlot !== null ? ` is-dropping-on-${dropEchoSlot}` : ''}`} onDragStart={startEchoDrag} onDragOver={overEchoSlot} onDrop={dropEcho} onDragEnd={endEchoDrag}>{model.echoSlots.map((echo, index) => {
          const debugSection = `echo${index}` as DebugSectionKey
          return <EchoRow echo={echo} index={index} profile={profile} editable={editable} onOpen={() => onOpenEcho(index)} debugSection={debugSection} debugClassName={debugSectionClass(debugSection, '')} debugStyle={debugSectionStyle(debugSection)} curvedRect={echoLayoutPreset === 'curved' ? (debugSectionRects[debugSection] ?? DEFAULT_CURVED_SECTION_RECTS[debugSection]) : undefined} highlightedStat={highlightedStat} setHighlightedStat={setHighlightedStat} colorGrades={colorEchoGrades} showRollTracks={showRollTracks} key={echo?.id ?? `empty-${index}`}/>
        })}</section>
        <section className="cbc-sonatas"><div className={debugSectionClass('sonatas', 'cbc-sonata-content')} data-debug-section="sonatas" style={debugSectionStyle('sonatas')}>{sonataDetails.length ? sonataDetails.map((sonata) => { const source = model.statBonusSources.find((entry) => entry.id.startsWith('sonata-') && entry.label.startsWith(`${sonata.name} `)); const sourceStat = source?.lines[0]?.key; return <button type="button" className={`cbc-stat-source${highlightedStat && source?.lines.some((line) => contributesToStat(line.key, highlightedStat)) ? ' is-contributing' : ''}`} onMouseEnter={() => sourceStat && setHighlightedStat(displayedStatKey(sourceStat))} onMouseLeave={() => setHighlightedStat(null)} onFocus={() => sourceStat && setHighlightedStat(displayedStatKey(sourceStat))} onBlur={() => setHighlightedStat(null)} key={sonata.name}><img src={sonata.iconSourceUrl || generatedSonataIconSources[sonata.name]} alt=""/><strong>{sonata.name}</strong><small>{sonata.count}</small><CardTooltip title={sonata.name}>{sonata.effects.length ? sonata.effects.map((effect) => <span key={effect.pieces}><b>{effect.pieces}-piece</b> {richDescription(effect.description)}</span>) : <>No active set threshold.</>}</CardTooltip></button> }) : <em>No active Sonata</em>}</div></section>
      </div>

      <footer className={debugSectionClass('footer', 'cbc-footer')} data-debug-section="footer" style={debugSectionStyle('footer')}><span>TACET LAB</span><strong>The One for All Site</strong></footer>
      {debugCalibrationEnabled && <div className="cbc-layout-calibration-layer" aria-label="Card section calibration">
        {DEBUG_SECTIONS.map(([key, label]) => {
          const rect = debugSectionRects[key]
          if (!rect) return null
          return <div role="button" tabIndex={0} aria-label={`Position ${label}`} title={`${label}: drag to move; use the corner to resize`} data-layout-section={key} className={`cbc-layout-calibration-box ${selectedDebugSection === key ? 'is-selected' : ''} ${hiddenDebugSections.has(key) ? 'is-hidden' : ''}`} style={{ left: rect.x, top: rect.y, width: rect.width, height: rect.height }} onPointerDown={(event) => beginDebugSectionDrag(event, key, 'move')} onFocus={() => setSelectedDebugSection(key)} key={key}>
            <span>{label}</span><button type="button" aria-label={`Resize ${label}`} onPointerDown={(event) => beginDebugSectionDrag(event, key, 'resize')}/>
          </div>
        })}
      </div>}
    </div>
    </div>
    {layoutControlsHost && createPortal(<details className="cbc-debug-controls" style={accentStyle} open={customizeOpen}>
      <summary aria-expanded={customizeOpen} onClick={(event) => { event.preventDefault(); if (customizeOpen) { if (cancelDebugPositioning()) { setCustomizeOpen(false); setDebugCalibrationEnabled(false) } } else beginDebugPositioning() }}>Customize</summary>
    </details>, layoutControlsHost)}
    {customizeOpen && layoutPanelHost && createPortal(<div className="cbc-debug-controls cbc-debug-sidebar-controls" style={accentStyle}>
      <div className="cbc-debug-menu">
      <div className="cbc-debug-layout-actions"><button type="button" onClick={cancelDebugPositioning}>Cancel changes</button><button type="button" className="is-primary" onClick={saveDebugPositioning}>Save changes</button></div>
      <div className="cbc-debug-layout-transfer"><button type="button" onClick={() => layoutImportRef.current?.click()}><Icon name="upload"/>Import layout</button><button type="button" onClick={exportDebugLayout}><Icon name="download"/>Export layout</button><input ref={layoutImportRef} type="file" accept="application/json,.json" onChange={(event) => void importDebugLayout(event)}/></div>
      {layoutTransferStatus && <p className="cbc-layout-transfer-status" role="status">{layoutTransferStatus}</p>}
      <fieldset className="cbc-accent-picker"><legend>Card appearance</legend><span className="cbc-accent-heading">Card accent</span><label className="cbc-accent-control"><span className="cbc-accent-swatch" style={{ background: customAccent ?? elementAccent }}/><input type="color" aria-label="Custom card accent" value={customAccent ?? elementAccent} onChange={(event) => setCustomAccent(event.target.value)}/><output>{(customAccent ?? elementAccent).toUpperCase()}</output></label><button type="button" disabled={!customAccent} onClick={() => setCustomAccent(null)}>Use element color</button>
        <label className="cbc-panel-transparency"><span>Left and right background transparency <output>{panelTransparency}%</output></span><input type="range" min="0" max="100" step="1" value={panelTransparency} onChange={(event) => setPanelTransparency(Number(event.target.value))}/></label>
        <label className="cbc-grade-color-option"><input type="checkbox" checked={colorEchoGrades} onChange={(event) => setColorEchoGrades(event.target.checked)}/><span><b>Color Echo rolls</b><small>Color each substat value by its individual roll quality.</small></span></label>
        <label className="cbc-grade-color-option"><input type="checkbox" checked={showRollTracks} onChange={(event) => setShowRollTracks(event.target.checked)}/><span><b>Show roll tracks</b><small>Show the roll quality track below each Echo substat.</small></span></label>
        <label className="cbc-grade-color-option"><input type="checkbox" checked={debugCalibrationEnabled} onChange={(event) => setDebugCalibrationEnabled(event.target.checked)}/><span><b>Customize layout</b><small>Move and resize card sections.</small></span></label>
      </fieldset>
      <fieldset className="cbc-echo-layout-options"><legend>Echo layout</legend><button type="button" className={echoLayoutPreset === 'curved' ? 'is-active' : ''} aria-pressed={echoLayoutPreset === 'curved'} onClick={() => applyEchoLayoutPreset('curved')}>Curved</button><button type="button" className={echoLayoutPreset === 'straight' ? 'is-active' : ''} aria-pressed={echoLayoutPreset === 'straight'} onClick={() => applyEchoLayoutPreset('straight')}>Straight</button></fieldset>
      <div className="cbc-debug-section-list">
        {DEBUG_SECTIONS.map(([key, label]) => <button type="button" className={hiddenDebugSections.has(key) ? 'is-hidden' : ''} aria-pressed={!hiddenDebugSections.has(key)} onClick={() => toggleDebugSection(key)} key={key}><span/>{label}</button>)}
      </div>
      {debugCalibrationEnabled && debugSectionRects[selectedDebugSection] && <section className="cbc-debug-inspector">
        <strong>{DEBUG_SECTIONS.find(([key]) => key === selectedDebugSection)?.[1]}</strong>
        <div>{(['x', 'y', 'width', 'height'] as Array<keyof DebugSectionRect>).map((property) => {
          const rect = debugSectionRects[selectedDebugSection]!
          const range = debugCoordinateRange(selectedDebugSection, property, rect)
          const showSlider = selectedDebugSection !== 'art' || property === 'x' || property === 'y'
          return <label key={property}>{property}{showSlider && <input className="cbc-coordinate-slider" type="range" aria-label={`${DEBUG_SECTIONS.find(([key]) => key === selectedDebugSection)?.[1]} ${property}`} min={range.minimum} max={Math.max(range.minimum, range.maximum)} step="1" value={Math.max(range.minimum, Math.min(range.maximum, rect[property]))} onChange={(event) => updateDebugSectionRect(selectedDebugSection, { ...rect, [property]: Number(event.target.value) })}/>}<DebugCoordinateInput section={selectedDebugSection} property={property} rect={rect} onChange={(next) => updateDebugSectionRect(selectedDebugSection, next)}/></label>
        })}</div>
        {selectedDebugSection === 'art' && <><label className="cbc-art-zoom"><span>Zoom <output>{artZoom}%</output></span><input type="range" aria-label="Character art zoom" min="1" max={maximumArtZoom} step="1" value={Math.max(1, Math.min(maximumArtZoom, artZoom))} onChange={(event) => updateArtZoom(Number(event.target.value))}/></label><div className="cbc-artwork-actions"><button type="button" onClick={() => artworkInputRef.current?.click()}><Icon name="upload"/>Upload artwork</button><button type="button" disabled={!customArtworkUrl} onClick={() => void restoreArtwork()}>Restore default</button><input ref={artworkInputRef} type="file" accept="image/*" onChange={(event) => void uploadArtwork(event)}/></div>{artworkStatus && <p className="cbc-artwork-status" role="status">{artworkStatus}</p>}</>}
        <button type="button" onClick={() => resetDebugSection(selectedDebugSection)}>Reset selected</button>
      </section>}
      <footer><button type="button" onClick={() => setHiddenDebugSections(new Set(DEBUG_SECTIONS.map(([key]) => key)))}>Hide all</button><button type="button" onClick={() => setHiddenDebugSections(new Set<DebugSectionKey>())}>Show all</button><button type="button" onClick={resetAllDebugSections}>Reset layout</button></footer>
      </div>
    </div>, layoutPanelHost)}
  </div>
})
