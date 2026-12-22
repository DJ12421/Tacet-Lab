import Dexie, { type EntityTable } from 'dexie'
import { generatedCharacterSummaries as characterCatalog } from '../game-data/character-summaries.generated'
import { defaultCustomTheme, defaultSettings, GAME_DATA_VERSION, statLabels } from '../game-data/core'
import { generatedWeaponSummaries as weaponCatalog } from '../game-data/weapon-summaries.generated'
import { effectiveSubStats, maxSubStatsForLevel, normalizeEchoMainStat } from '../game-data/echo-main-stats'
import type { AccountDocument, AppSettings, Build, Echo, EquippedLoadout, LoadoutSourceRef, OptimizerProfile, OptimizerRun, OwnedCharacter, OwnedWeapon, Team, TeamMember, TheorycraftBuild } from '../domain/types'
import { createLocalId } from '../domain/id'
import { isEnemyDefenseLevel } from '../domain/combat/enemy-defense'
import type { AscensionPlan } from '../domain/resource-calculator'
import { setEchoSlot, trimEmptyEchoSlots } from '../domain/echo-slots'
import { clearCharacterArtwork } from './character-art-cache'
import { dedupeBySubstatKey, duplicateSubstatKeys } from '../domain/echo-substats'

type SettingsRow = AppSettings & { id: 'settings' }

class TacetDatabase extends Dexie {
  echoes!: EntityTable<Echo, 'id'>
  characters!: EntityTable<OwnedCharacter, 'id'>
  weapons!: EntityTable<OwnedWeapon, 'id'>
  builds!: EntityTable<Build, 'id'>
  equippedLoadouts!: EntityTable<EquippedLoadout, 'id'>
  theorycraftBuilds!: EntityTable<TheorycraftBuild, 'id'>
  teams!: EntityTable<Team, 'id'>
  optimizerProfiles!: EntityTable<OptimizerProfile, 'id'>
  optimizerRuns!: EntityTable<OptimizerRun, 'id'>
  settings!: EntityTable<SettingsRow, 'id'>
  ascensionPlans!: EntityTable<AscensionPlan, 'id'>

  constructor() {
    super('tacet-lab')
    this.version(1).stores({
      echoes: 'id, name, cost, sonata, locked, excluded, equippedBy, createdAt',
      builds: 'id, resonatorId, weaponId',
      teams: 'id',
      settings: 'id'
    })
    this.version(2).stores({
      echoes: 'id, name, cost, sonata, locked, excluded, equippedBy, createdAt',
      characters: 'id, catalogId, level, sequence, locked, createdAt',
      weapons: 'id, catalogId, level, rank, locked, equippedBy, createdAt',
      builds: 'id, resonatorId, weaponId', teams: 'id', settings: 'id'
    })
    this.version(3).stores({
      echoes: 'id, name, cost, sonata, locked, excluded, equippedBy, createdAt',
      characters: 'id, catalogId, level, sequence, locked, createdAt',
      weapons: 'id, catalogId, level, rank, locked, equippedBy, createdAt',
      builds: 'id, resonatorId, weaponId', teams: 'id', settings: 'id'
    })
    this.version(4).stores({
      echoes: 'id, name, cost, sonata, locked, excluded, equippedBy, createdAt',
      characters: 'id, catalogId, level, sequence, locked, createdAt',
      weapons: 'id, catalogId, level, rank, locked, equippedBy, createdAt',
      builds: 'id, resonatorId, weaponId', teams: 'id', settings: 'id'
    })
    this.version(5).stores({
      echoes: 'id, name, cost, sonata, locked, excluded, equippedBy, createdAt',
      characters: 'id, catalogId, level, sequence, locked, createdAt',
      weapons: 'id, catalogId, level, rank, locked, equippedBy, createdAt',
      builds: 'id, resonatorId, weaponId', teams: 'id', settings: 'id'
    })
    this.version(6).stores({
      echoes: 'id, name, cost, sonata, locked, excluded, equippedBy, createdAt',
      characters: 'id, catalogId, level, sequence, locked, createdAt',
      weapons: 'id, catalogId, level, rank, locked, equippedBy, createdAt',
      builds: 'id, resonatorId, weaponId', teams: 'id',
      optimizerProfiles: 'id, buildId, updatedAt',
      optimizerRuns: 'id, buildId, profileId, createdAt',
      settings: 'id'
    })
    this.version(7).stores({
      echoes: 'id, name, cost, sonata, locked, excluded, equippedBy, createdAt',
      characters: 'id, catalogId, level, sequence, locked, createdAt',
      weapons: 'id, catalogId, level, rank, locked, equippedBy, createdAt',
      builds: 'id, characterId, resonatorId, weaponId, updatedAt',
      equippedLoadouts: 'id, &characterId, weaponId, updatedAt',
      theorycraftBuilds: 'id, characterId, updatedAt',
      teams: 'id',
      optimizerProfiles: 'id, buildId, updatedAt',
      optimizerRuns: 'id, buildId, profileId, createdAt',
      settings: 'id'
    }).upgrade(async (transaction) => {
      const [builds, characters, echoes, weapons, teams, optimizerProfiles] = await Promise.all([
        transaction.table<Build, string>('builds').toArray(),
        transaction.table<OwnedCharacter, string>('characters').toArray(),
        transaction.table<Echo, string>('echoes').toArray(),
        transaction.table<OwnedWeapon, string>('weapons').toArray(),
        transaction.table<Team, string>('teams').toArray(),
        transaction.table<OptimizerProfile, string>('optimizerProfiles').toArray()
      ])
      const now = Date.now()
      const characterByCatalog = new Map(characters.map((entry) => [entry.catalogId, entry]))
      const buildById = new Map(builds.map((entry) => [entry.id, entry]))
      const selectedByCharacter = new Map<string, Build>()
      for (const character of characters) {
        const candidates = builds.filter((entry) => entry.resonatorId === character.catalogId)
        const selected = candidates.sort((left, right) => {
          const score = (build: Build) => build.echoIds.filter((id) => echoes.find((echo) => echo.id === id)?.equippedBy === build.id).length
            + (weapons.find((weapon) => weapon.id === build.weaponId)?.equippedBy === character.id ? 10 : 0)
          return score(right) - score(left) || left.id.localeCompare(right.id)
        })[0]
        if (!selected) continue
        selectedByCharacter.set(character.id, selected)
        await transaction.table<EquippedLoadout, string>('equippedLoadouts').put({ id: `equipped:${character.id}`, characterId: character.id, weaponId: selected.weaponId, echoIds: [...selected.echoIds], updatedAt: now })
      }
      for (const build of builds) {
        const character = characterByCatalog.get(build.resonatorId)
        await transaction.table<Build, string>('builds').put({
          ...build, characterId: character?.id, description: build.description ?? '', createdAt: build.createdAt ?? now,
          updatedAt: build.updatedAt ?? now, source: build.source ?? 'import'
        })
      }
      for (const echo of echoes) {
        const legacyBuild = echo.equippedBy ? buildById.get(echo.equippedBy) : undefined
        const character = legacyBuild ? characterByCatalog.get(legacyBuild.resonatorId) : characters.find((entry) => entry.id === echo.equippedBy)
        const selected = character ? selectedByCharacter.get(character.id) : undefined
        const equipped = Boolean(character && selected?.echoIds.includes(echo.id))
        await transaction.table<Echo, string>('echoes').put({ ...echo, subStats: dedupeBySubstatKey(echo.subStats, (stat) => stat.key).values, equippedBy: equipped ? character!.id : undefined, equippedByName: equipped ? characterCatalog.find((entry) => entry.id === character!.catalogId)?.name : undefined })
      }
      const remapRecord = <T,>(record: Record<string, T> | undefined, ids: Map<string, string>) => record
        ? Object.fromEntries(Object.entries(record).map(([id, value]) => [ids.get(id) ?? id, value])) as Record<string, T> : record
      const memberIdByBuild = new Map<string, string>()
      for (const team of teams) {
        if (team.members?.length) continue
        const memberIds = new Map<string, string>()
        const members: TeamMember[] = team.buildIds.flatMap((buildId, slot) => {
          const build = buildById.get(buildId)
          const character = build ? characterByCatalog.get(build.resonatorId) : undefined
          if (!build || !character) return []
          const id = `member:${team.id}:${slot + 1}`
          memberIds.set(buildId, id)
          if (!memberIdByBuild.has(buildId)) memberIdByBuild.set(buildId, id)
          return [{ memberId: id, characterId: character.id, loadoutSource: { type: 'saved', buildId } as LoadoutSourceRef }]
        })
        const remapId = (id: string) => memberIds.get(id) ?? id
        const scenario = team.scenario ? {
          ...team.scenario,
          memberConditions: remapRecord(team.scenario.memberConditions, memberIds) ?? {},
          selectedTargetByBuild: remapRecord(team.scenario.selectedTargetByBuild, memberIds) ?? {},
          compareBuildId: team.scenario.compareBuildId ? remapId(team.scenario.compareBuildId) : undefined
        } : undefined
        await transaction.table<Team, string>('teams').put({
          ...team, members, buildIds: members.map((entry) => entry.memberId),
          actions: team.actions.map((entry) => ({ ...entry, buildId: remapId(entry.buildId) })),
          buffs: team.buffs?.map((entry) => ({ ...entry, sourceBuildId: remapId(entry.sourceBuildId) })), scenario
        })
      }
      for (const profile of optimizerProfiles) await transaction.table<OptimizerProfile, string>('optimizerProfiles').put({ ...profile,
        buildId: memberIdByBuild.get(profile.buildId) ?? profile.buildId,
        teamBuildIds: profile.teamBuildIds.map((id) => {
          const build = buildById.get(id); return build ? characterByCatalog.get(build.resonatorId)?.id ?? id : id
        })
      })
    })
    this.version(8).stores({ ascensionPlans: 'id, createdAt' })
    const assertUniqueSubstats = (echo: Pick<Echo, 'subStats'>) => {
      if (duplicateSubstatKeys(echo.subStats).length) throw new Error('Each Echo substat type can only appear once.')
    }
    this.echoes.hook('creating', (_primaryKey, echo) => { assertUniqueSubstats(echo) })
    this.echoes.hook('updating', (changes, _primaryKey, echo) => { assertUniqueSubstats({ ...echo, ...changes } as Echo) })
  }
}

export const db = new TacetDatabase()

export async function addAscensionPlan(plan: AscensionPlan) {
  return db.transaction('rw', db.ascensionPlans, async () => {
    if (plan.choiceKey.startsWith('resonator:')) {
      const existing = await db.ascensionPlans.filter((entry) => entry.choiceKey === plan.choiceKey).first()
      if (existing) return false
    }
    await db.ascensionPlans.add(plan)
    return true
  })
}

const normalizedIdentity = (value: string) => value.toLowerCase().replace(/[^a-z0-9]/g, '')
let namedEchoAssignmentsRepaired = false

export async function setBuildEchoIds(buildId: string, requestedIds: string[]) {
  const echoIds = trimEmptyEchoSlots(requestedIds)
  const selectedIds = echoIds.filter(Boolean)
  if (echoIds.length > 5 || new Set(selectedIds).size !== selectedIds.length) throw new Error('A build needs at most five distinct Echoes.')
  await db.transaction('rw', [db.echoes, db.builds], async () => {
    const build = await db.builds.get(buildId)
    if (!build) throw new Error('The selected build no longer exists.')
    const selected = selectedIds.length ? await db.echoes.where('id').anyOf(selectedIds).toArray() : []
    if (selected.length !== selectedIds.length) throw new Error('One or more selected Echoes no longer exist.')
    if (selected.reduce((total, echo) => total + echo.cost, 0) > 12) throw new Error('This loadout exceeds the 12-cost limit.')
    await db.builds.update(buildId, { echoIds, updatedAt: Date.now() })
  })
}

export async function switchBuildEcho(buildId: string, slot: number, nextEchoId?: string) {
  if (!Number.isInteger(slot) || slot < 0 || slot > 4) throw new Error('The selected Echo slot is invalid.')
  await db.transaction('rw', [db.echoes, db.builds], async () => {
    const build = await db.builds.get(buildId)
    if (!build) throw new Error('The selected build no longer exists.')
    const oldEchoId = build.echoIds[slot]
    if (oldEchoId === nextEchoId) return

    const nextEcho = nextEchoId ? await db.echoes.get(nextEchoId) : undefined
    if (nextEchoId && !nextEcho) throw new Error('The selected Echo no longer exists.')
    const echoIds = setEchoSlot(build.echoIds, slot, nextEchoId)

    const echoById = new Map((await db.echoes.toArray()).map((echo) => [echo.id, echo]))
    const loadoutCost = (ids: string[]) => ids.reduce((total, id) => total + (echoById.get(id)?.cost ?? 0), 0)
    if (echoIds.length > 5 || loadoutCost(echoIds) > 12) {
      throw new Error('This switch would make the current build exceed the 12-cost limit.')
    }
    await db.builds.update(build.id, { echoIds, updatedAt: Date.now() })
  })
}

export async function repairEchoAssignmentConsistency() {
  await db.transaction('rw', [db.echoes, db.characters, db.equippedLoadouts], async () => {
    const [echoes, characters, loadouts] = await Promise.all([db.echoes.toArray(), db.characters.toArray(), db.equippedLoadouts.toArray()])
    const echoById = new Map(echoes.map((echo) => [echo.id, echo]))
    const claimedBy = new Map<string, string>()
    for (const loadout of loadouts) {
      let cost = 0
      const seen = new Set<string>()
      const echoIds = trimEmptyEchoSlots(loadout.echoIds.slice(0, 5).map((id) => {
        if (!id || seen.has(id)) return ''
        const echo = echoById.get(id)
        if (!echo || cost + echo.cost > 12) return ''
        seen.add(id)
        cost += echo.cost
        return id
      }))
      echoIds.forEach((id) => { if (id && !claimedBy.has(id)) claimedBy.set(id, loadout.characterId) })
      if (echoIds.length !== loadout.echoIds.length || echoIds.some((id, index) => id !== loadout.echoIds[index])) await db.equippedLoadouts.update(loadout.id, { echoIds, updatedAt: Date.now() })
    }
    const characterById = new Map(characters.map((entry) => [entry.id, entry]))
    for (const echo of echoes) {
      const characterId = claimedBy.get(echo.id)
      if (!characterId) {
        if (echo.equippedBy) await db.echoes.update(echo.id, { equippedBy: undefined, equippedByName: undefined })
        continue
      }
      const characterName = characterCatalog.find((entry) => entry.id === characterById.get(characterId)?.catalogId)?.name
      if (echo.equippedBy !== characterId || echo.equippedByName !== characterName) await db.echoes.update(echo.id, { equippedBy: characterId, equippedByName: characterName })
    }
  })
}

export async function setOwnedWeaponOwner(weaponId: string, characterId?: string) {
  await db.transaction('rw', [db.weapons, db.characters, db.equippedLoadouts], async () => {
    const weapon = await db.weapons.get(weaponId)
    if (!weapon) throw new Error('The selected weapon no longer exists.')
    const displacedCharacterId = weapon.equippedBy && weapon.equippedBy !== characterId ? weapon.equippedBy : undefined
    await db.equippedLoadouts.where('weaponId').equals(weaponId).modify({ weaponId: '', updatedAt: Date.now() })
    if (!characterId) {
      await db.weapons.update(weaponId, { equippedBy: undefined })
    } else {
      const character = await db.characters.get(characterId)
      if (!character) throw new Error('The selected character no longer exists.')
      const characterEntry = characterCatalog.find((entry) => entry.id === character.catalogId)
      const weaponEntry = weaponCatalog.find((entry) => entry.id === weapon.catalogId)
      if (!characterEntry || !weaponEntry || characterEntry.weaponType.toLowerCase() !== weaponEntry.type.toLowerCase()) throw new Error('That weapon type is incompatible with this character.')
      await db.weapons.where('equippedBy').equals(characterId).modify({ equippedBy: undefined })
      await db.weapons.update(weaponId, { equippedBy: characterId })
      const loadout = await db.equippedLoadouts.where('characterId').equals(character.id).first()
      if (loadout) await db.equippedLoadouts.update(loadout.id, { weaponId, updatedAt: Date.now() })
      else await db.equippedLoadouts.add({ id: `equipped:${character.id}`, characterId: character.id, weaponId, echoIds: [], updatedAt: Date.now() })
    }
    if (displacedCharacterId) {
      const displaced = await db.characters.get(displacedCharacterId)
      const displacedCatalog = characterCatalog.find((entry) => entry.id === displaced?.catalogId)
      const training = weaponCatalog.find((entry) => entry.rarity === 1 && entry.name.startsWith('Training ') && entry.type.toLowerCase() === displacedCatalog?.weaponType.toLowerCase())
      if (!displaced || !training) throw new Error('A matching Training weapon could not be found for the previous owner.')
      const now = Date.now()
      const replacement: OwnedWeapon = { id: createLocalId(), catalogId: training.id, level: 1, rank: 1, locked: false, equippedBy: displaced.id, createdAt: now }
      await db.weapons.add(replacement)
      const displacedLoadout = await db.equippedLoadouts.where('characterId').equals(displaced.id).first()
      if (displacedLoadout) await db.equippedLoadouts.update(displacedLoadout.id, { weaponId: replacement.id, updatedAt: now })
      else await db.equippedLoadouts.add({ id: `equipped:${displaced.id}`, characterId: displaced.id, weaponId: replacement.id, echoIds: [], updatedAt: now })
    }
  })
}

export async function repairWeaponAssignmentConsistency() {
  await db.transaction('rw', [db.weapons, db.characters, db.equippedLoadouts], async () => {
    const [weapons, characters, loadouts] = await Promise.all([db.weapons.toArray(), db.characters.toArray(), db.equippedLoadouts.toArray()])
    const weaponById = new Map(weapons.map((weapon) => [weapon.id, weapon]))
    const claimedBy = new Map<string, string>()
    const characterIds = new Set(characters.map((entry) => entry.id))
    for (const loadout of loadouts) {
      if (!loadout.weaponId) continue
      if (!characterIds.has(loadout.characterId) || !weaponById.has(loadout.weaponId) || claimedBy.has(loadout.weaponId)) {
        await db.equippedLoadouts.update(loadout.id, { weaponId: '', updatedAt: Date.now() })
        continue
      }
      claimedBy.set(loadout.weaponId, loadout.characterId)
    }
    for (const weapon of weapons) {
      const characterId = claimedBy.get(weapon.id)
      if (weapon.equippedBy !== characterId) await db.weapons.update(weapon.id, { equippedBy: characterId })
    }
  })
}

export async function removeRedundantImportedBuilds() {
  await db.transaction('rw', [db.builds, db.characters, db.equippedLoadouts, db.teams, db.optimizerProfiles, db.optimizerRuns], async () => {
    const [builds, characters, loadouts, teams] = await Promise.all([
      db.builds.toArray(), db.characters.toArray(), db.equippedLoadouts.toArray(), db.teams.toArray()
    ])
    const characterByCatalog = new Map(characters.map((character) => [character.catalogId, character]))
    const loadoutByCharacter = new Map(loadouts.map((loadout) => [loadout.characterId, loadout]))
    const redundant = new Map<string, string>()

    for (const build of builds) {
      if (build.source !== 'import') continue
      const characterId = build.characterId ?? characterByCatalog.get(build.resonatorId)?.id
      const equipped = characterId ? loadoutByCharacter.get(characterId) : undefined
      if (!characterId || !equipped || build.weaponId !== equipped.weaponId) continue
      if (build.echoIds.length !== equipped.echoIds.length || build.echoIds.some((id, index) => id !== equipped.echoIds[index])) continue
      redundant.set(build.id, characterId)
    }
    if (!redundant.size) return

    for (const team of teams) {
      let changed = false
      const members = team.members?.map((member) => {
        let memberChanged = false
        let loadoutSource = member.loadoutSource
        let compareSource = member.compareSource
        if (loadoutSource.type === 'saved' && redundant.has(loadoutSource.buildId)) {
          loadoutSource = { type: 'equipped', characterId: redundant.get(loadoutSource.buildId)! }
          memberChanged = true
        }
        if (compareSource?.type === 'saved' && redundant.has(compareSource.buildId)) {
          compareSource = { type: 'equipped', characterId: redundant.get(compareSource.buildId)! }
          memberChanged = true
        }
        changed ||= memberChanged
        return memberChanged ? { ...member, loadoutSource, compareSource } : member
      })
      if (changed) await db.teams.update(team.id, { members })
    }

    const buildIds = [...redundant.keys()]
    await db.optimizerRuns.where('buildId').anyOf(buildIds).delete()
    await db.optimizerProfiles.where('buildId').anyOf(buildIds).delete()
    await db.builds.bulkDelete(buildIds)
  })
}

export async function repairNamedEchoAssignments() {
  if (namedEchoAssignmentsRepaired) return
  await db.transaction('rw', [db.echoes, db.characters, db.equippedLoadouts], async () => {
    const [echoes, characters, loadouts] = await Promise.all([db.echoes.toArray(), db.characters.toArray(), db.equippedLoadouts.toArray()])
    for (const character of characters) {
      const catalog = characterCatalog.find((entry) => entry.id === character.catalogId)
      if (!catalog) continue
      const unlinked = echoes.filter((echo) => !echo.equippedBy && normalizedIdentity(echo.equippedByName ?? '') === normalizedIdentity(catalog.name))
      if (!unlinked.length) continue
      let loadout = loadouts.find((entry) => entry.characterId === character.id)
      if (!loadout) {
        loadout = { id: `equipped:${character.id}`, characterId: character.id, weaponId: '', echoIds: [], updatedAt: Date.now() }
        await db.equippedLoadouts.add(loadout)
        loadouts.push(loadout)
      }
      const availableSlots = Math.max(0, 5 - loadout.echoIds.filter(Boolean).length)
      let remainingCost = Math.max(0, 12 - loadout.echoIds.reduce((sum, id) => sum + (echoes.find((echo) => echo.id === id)?.cost ?? 0), 0))
      const additions = unlinked.sort((left, right) => right.createdAt - left.createdAt).filter((echo) => {
        if (echo.cost > remainingCost) return false
        remainingCost -= echo.cost
        return true
      }).slice(0, availableSlots).sort((left, right) => left.createdAt - right.createdAt)
      if (!additions.length) continue
      const echoIds = [...loadout.echoIds]
      for (const echo of additions) {
        const emptySlot = echoIds.indexOf('')
        if (emptySlot >= 0) echoIds[emptySlot] = echo.id
        else echoIds.push(echo.id)
      }
      await db.equippedLoadouts.update(loadout.id, { echoIds, updatedAt: Date.now() })
      await Promise.all(additions.map((echo) => db.echoes.update(echo.id, { equippedBy: character.id, equippedByName: catalog.name })))
      loadout.echoIds = echoIds
    }
  })
  namedEchoAssignmentsRepaired = true
}

export async function requestPersistentStorage(): Promise<boolean | undefined> {
  if (typeof navigator === 'undefined' || !navigator.storage?.persist) return undefined
  if (navigator.storage.persisted && await navigator.storage.persisted()) return true
  return navigator.storage.persist()
}

export async function ensureSeedData() {
  await db.transaction('rw', [db.settings, db.echoes, db.theorycraftBuilds], async () => {
    if (!(await db.settings.get('settings'))) await db.settings.put({ id: 'settings', ...structuredClone(defaultSettings) })
    await db.echoes.toCollection().modify((echo) => { echo.mainStat = normalizeEchoMainStat(echo); echo.subStats = effectiveSubStats(echo) })
    await db.theorycraftBuilds.toCollection().modify((build) => {
      if (build.substats?.mode === 'rolls') build.substats = { ...build.substats, rolls: build.substats.rolls ?? {} }
      else if (build.substats?.mode === 'values') build.substats = { ...build.substats, values: build.substats.values ?? {} }
      else if (build.substats?.mode !== 'slots') build.substats = { mode: 'values', values: {} }
    })
  })
}

export async function getSettings(): Promise<AppSettings> {
  const row = await db.settings.get('settings')
  if (!row) return structuredClone(defaultSettings)
  const { id: _, ...settings } = row
  return { ...structuredClone(defaultSettings), ...settings, theme: ['spectro', 'glacio', 'fusion', 'electro', 'aero', 'havoc', 'light', 'custom'].includes(settings.theme) ? settings.theme : 'spectro', customTheme: validCustomTheme(settings.customTheme) ? settings.customTheme : structuredClone(defaultCustomTheme) }
}

export async function saveSettings(settings: AppSettings) {
  await db.settings.put({ id: 'settings', ...settings })
}

export async function exportAccount(): Promise<AccountDocument> {
  return {
    schemaVersion: 7,
    gameDataVersion: GAME_DATA_VERSION,
    exportedAt: new Date().toISOString(),
    echoes: (await db.echoes.toArray()).map((echo) => ({ ...echo, subStats: effectiveSubStats(echo) })),
    characters: await db.characters.toArray(),
    weapons: await db.weapons.toArray(),
    builds: await db.builds.toArray(),
    equippedLoadouts: await db.equippedLoadouts.toArray(),
    theorycraftBuilds: await db.theorycraftBuilds.toArray(),
    teams: await db.teams.toArray(),
    settings: await getSettings()
  }
}

export function validateAccount(value: unknown): value is AccountDocument {
  if (!isRecord(value) || ![1, 2, 3, 4, 5, 6, 7].includes(Number(value.schemaVersion)) || typeof value.gameDataVersion !== 'string' || typeof value.exportedAt !== 'string') return false
  return Array.isArray(value.echoes) && value.echoes.every(isEcho)
    && (value.schemaVersion === 1 || (Array.isArray(value.characters) && value.characters.every(isOwnedCharacter)))
    && (value.schemaVersion === 1 || (Array.isArray(value.weapons) && value.weapons.every(isOwnedWeapon)))
    && Array.isArray(value.builds) && value.builds.every(isBuild)
    && Array.isArray(value.teams) && value.teams.every(isTeam)
    && (value.optimizerProfiles === undefined || (Array.isArray(value.optimizerProfiles) && value.optimizerProfiles.every(isOptimizerProfile)))
    && (value.optimizerRuns === undefined || (Array.isArray(value.optimizerRuns) && value.optimizerRuns.every(isOptimizerRun)))
    && (Number(value.schemaVersion) < 7 || (Array.isArray(value.equippedLoadouts) && value.equippedLoadouts.every(isEquippedLoadout)))
    && (Number(value.schemaVersion) < 7 || (Array.isArray(value.theorycraftBuilds) && value.theorycraftBuilds.every(isTheorycraftBuild)))
    && isSettings(value.settings)
}

export function accountBackupError(value: unknown): string | null {
  if (!isRecord(value)) return 'This file does not contain a Tacet Lab account.'
  if (![1, 2, 3, 4, 5, 6, 7].includes(Number(value.schemaVersion))) return `Backup version ${String(value.schemaVersion ?? 'missing')} is not supported.`
  if (typeof value.gameDataVersion !== 'string' || typeof value.exportedAt !== 'string') return 'The backup is missing its game data version or export date.'
  const collections: Array<[string, (item: unknown) => boolean, boolean]> = [
    ['echoes', isEcho, true], ['characters', isOwnedCharacter, value.schemaVersion !== 1],
    ['weapons', isOwnedWeapon, value.schemaVersion !== 1], ['builds', isBuild, true], ['teams', isTeam, true],
    ['optimizerProfiles', isOptimizerProfile, false],
    ['optimizerRuns', isOptimizerRun, false],
    ['equippedLoadouts', isEquippedLoadout, Number(value.schemaVersion) >= 7],
    ['theorycraftBuilds', isTheorycraftBuild, Number(value.schemaVersion) >= 7]
  ]
  for (const [key, valid, required] of collections) {
    const rows = value[key]
    if (!required && rows === undefined) continue
    if (!Array.isArray(rows)) return `The backup is missing its ${key} list.`
    const index = rows.findIndex((row) => !valid(row))
    if (index < 0) continue
    if (key === 'teams' && isRecord(rows[index]) && Array.isArray(rows[index].actions)) {
      const actionIndex = rows[index].actions.findIndex((action) => isRecord(action) && (!isFiniteNumber(action.timestamp) || (action.duration !== undefined && (!isFiniteNumber(action.duration) || action.duration <= 0))))
      if (actionIndex >= 0) return `Team ${index + 1}, rotation action ${actionIndex + 1} has missing or invalid timing. Check its timestamp and duration.`
    }
    return `The ${key} list has an invalid record at position ${index + 1}. Review that record in the backup.`
  }
  return isSettings(value.settings) ? null : 'The backup settings are missing or invalid.'
}

export function prepareAccountBackup(value: unknown): { document: AccountDocument; repairs: string[] } {
  if (!isRecord(value)) throw new Error(accountBackupError(value) ?? 'Invalid backup.')
  const repairs: string[] = []
  const teams = Array.isArray(value.teams) ? value.teams.map((entry, teamIndex) => {
    if (!isRecord(entry) || !Array.isArray(entry.actions) || !isFiniteNumber(entry.rotationDuration) || entry.rotationDuration <= 0) return entry
    const rotationDuration = entry.rotationDuration
    const sourceActions = entry.actions
    const actions = sourceActions.map((action, actionIndex) => {
      if (!isRecord(action)) return action
      if (isFiniteNumber(action.timestamp) && action.duration === undefined) {
        return { ...action, duration: Math.min(0.8, Math.max(0.1, rotationDuration - action.timestamp)) }
      }
      if (isFiniteNumber(action.timestamp) && isFiniteNumber(action.duration)) return action
      const previous = sourceActions[actionIndex - 1]
      const previousEnd = isRecord(previous) && isFiniteNumber(previous.timestamp)
        ? previous.timestamp + (isFiniteNumber(previous.duration) ? previous.duration : 0) : 0
      const timestamp = isFiniteNumber(action.timestamp) ? action.timestamp : Math.max(0, Math.min(rotationDuration - 0.1, previousEnd))
      const duration = isFiniteNumber(action.duration) ? action.duration : Math.min(0.8, Math.max(0.1, rotationDuration - timestamp))
      repairs.push(`Team ${teamIndex + 1}, rotation action ${actionIndex + 1}: missing timing restored to ${Number(timestamp.toFixed(2))}s and ${Number(duration.toFixed(2))}s. Review this action after import.`)
      return { ...action, timestamp, duration }
    })
    return { ...entry, actions }
  }) : value.teams
  const document: Record<string, unknown> = { ...value, teams }
  delete document.optimizerProfiles
  delete document.optimizerRuns
  const error = accountBackupError(document)
  if (error) throw new Error(error)
  if (!validateAccount(document)) throw new Error('The backup contains unsupported account data.')
  return { document: document as unknown as AccountDocument, repairs }
}

export type AccountImportCollectionKey = 'echoes' | 'characters' | 'weapons' | 'builds' | 'equippedLoadouts' | 'theorycraftBuilds' | 'teams'

export interface AccountImportCollectionSummary {
  key: AccountImportCollectionKey
  label: string
  current: number
  incoming: number
  added: number
  updated: number
  duplicates: number
  removed: number
  result: number
}

export interface AccountImportPreview {
  schemaVersion: AccountDocument['schemaVersion']
  gameDataVersion: string
  exportedAt: string
  collections: AccountImportCollectionSummary[]
  added: number
  updated: number
  duplicates: number
  removed: number
}

export interface AccountImportOptions {
  updateExisting: boolean
  deleteMissingGear: boolean
  deleteMissingCharacters: boolean
  overwrite: boolean
}

const defaultAccountImportOptions: AccountImportOptions = { updateExisting: true, deleteMissingGear: false, deleteMissingCharacters: false, overwrite: false }

type ImportEntity = Echo | OwnedCharacter | OwnedWeapon | Build | EquippedLoadout | TheorycraftBuild | Team
type ImportEntityWithId = ImportEntity & { id: string }
type ImportIdMaps = Record<AccountImportCollectionKey, Map<string, string>>
interface PlannedCollection<T extends ImportEntityWithId> {
  summary: AccountImportCollectionSummary
  records: T[]
  incomingRecords: T[]
}

const importCollectionLabels: Record<AccountImportCollectionKey, string> = {
  echoes: 'Echoes',
  characters: 'Characters',
  weapons: 'Weapons',
  builds: 'Builds',
  equippedLoadouts: 'Equipped loadouts',
  theorycraftBuilds: 'Theorycraft builds',
  teams: 'Teams'
}

function canonicalImportValue(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(canonicalImportValue)
  if (!isRecord(value)) return value
  return Object.fromEntries(Object.keys(value).sort().flatMap((key) => value[key] === undefined ? [] : [[key, canonicalImportValue(value[key])]]))
}

function importFingerprint(value: ImportEntityWithId, ignoredKeys: string[] = ['id']) {
  const filtered = Object.fromEntries(Object.entries(value).filter(([key]) => !ignoredKeys.includes(key)))
  return JSON.stringify(canonicalImportValue(filtered))
}

function resolveImportIds<T extends ImportEntityWithId>(
  current: T[],
  incoming: T[],
  identity: (record: T) => string
) {
  const ids = new Map<string, string>()
  const byId = new Map(current.map((record) => [record.id, record]))
  const byIdentity = new Map(current.map((record) => [identity(record), record.id]))
  for (const record of incoming) {
    const targetId = byId.has(record.id) ? record.id : byIdentity.get(identity(record)) ?? record.id
    ids.set(record.id, targetId)
    if (!byId.has(targetId)) {
      const targetRecord = { ...record, id: targetId }
      byId.set(targetId, targetRecord)
      byIdentity.set(identity(targetRecord), targetId)
    }
  }
  return ids
}

function planImportCollection<T extends ImportEntityWithId>(
  key: AccountImportCollectionKey,
  current: T[],
  incoming: T[],
  ids: Map<string, string>,
  remap: (record: T) => T,
  comparisonIgnoredKeys: string[] = ['id'],
  updateExisting = true
): PlannedCollection<T> {
  const working = new Map(current.map((record) => [record.id, record]))
  const records: T[] = []
  const incomingRecords: T[] = []
  let added = 0
  let updated = 0
  let duplicates = 0

  for (const source of incoming) {
    const record = { ...remap(source), id: ids.get(source.id) ?? source.id }
    incomingRecords.push(record)
    const existing = working.get(record.id)
    if (!existing) {
      added += 1
      records.push(record)
      working.set(record.id, record)
      continue
    }
    if (importFingerprint(existing, comparisonIgnoredKeys) === importFingerprint(record, comparisonIgnoredKeys)) {
      duplicates += 1
      continue
    }
    if (updateExisting) {
      updated += 1
      records.push(record)
      working.set(record.id, record)
    } else duplicates += 1
  }

  return {
    summary: { key, label: importCollectionLabels[key], current: current.length, incoming: incoming.length, added, updated, duplicates, removed: 0, result: current.length + added },
    records, incomingRecords
  }
}

function remapOptionalId(map: Map<string, string>, id?: string) {
  return id ? map.get(id) ?? id : undefined
}

function remapTeam(team: Team, buildIds: Map<string, string>): Team {
  const remapBuildId = (id: string) => buildIds.get(id) ?? id
  const scenario = team.scenario ? {
    ...team.scenario,
    memberConditions: Object.fromEntries(Object.entries(team.scenario.memberConditions).map(([id, value]) => [remapBuildId(id), value])),
    selectedTargetByBuild: Object.fromEntries(Object.entries(team.scenario.selectedTargetByBuild).map(([id, value]) => [remapBuildId(id), value])),
    compareBuildId: remapOptionalId(buildIds, team.scenario.compareBuildId)
  } : undefined
  return {
    ...team,
    buildIds: team.buildIds.map(remapBuildId),
    actions: team.actions.map((action) => ({ ...action, buildId: remapBuildId(action.buildId) })),
    buffs: team.buffs?.map((buff) => ({ ...buff, sourceBuildId: remapBuildId(buff.sourceBuildId) })),
    scenario
  }
}

async function createAccountImportPlan(document: AccountDocument, requested: Partial<AccountImportOptions> = {}) {
  const options = { ...defaultAccountImportOptions, ...requested }
  const overwrite = options.overwrite
  const stored = await exportAccount()
  const current = overwrite ? { ...stored, echoes: [], characters: [], weapons: [], builds: [], equippedLoadouts: [], theorycraftBuilds: [], teams: [] } : stored
  const incomingEchoes = document.echoes.map((echo) => ({ ...echo, mainStat: normalizeEchoMainStat(echo), subStats: dedupeBySubstatKey(effectiveSubStats(echo), (stat) => stat.key).values, source: 'import' as const }))
  const incomingCharacters = document.characters ?? []
  const incomingWeapons = document.weapons ?? []
  const incomingBuilds = document.builds
  const incomingEquippedLoadouts = document.equippedLoadouts ?? []
  const incomingTheorycraftBuilds = document.theorycraftBuilds ?? []
  const incomingTeams = document.teams

  const maps = {} as ImportIdMaps
  maps.echoes = resolveImportIds(current.echoes, incomingEchoes, (echo) => importFingerprint(echo, ['id', 'source', 'equippedBy', 'equippedByName']))
  maps.characters = resolveImportIds(current.characters, incomingCharacters, (character) => character.catalogId)
  maps.weapons = resolveImportIds(current.weapons, incomingWeapons, (weapon) => importFingerprint(weapon, ['id', 'equippedBy']))

  const remapBuild = (build: Build): Build => ({
    ...build,
    characterId: remapOptionalId(maps.characters, build.characterId),
    weaponId: remapOptionalId(maps.weapons, build.weaponId) ?? '',
    echoIds: build.echoIds.map((id) => maps.echoes.get(id) ?? id),
    source: build.source ?? (Number(document.schemaVersion) < 7 ? 'import' : undefined)
  })
  maps.builds = resolveImportIds(current.builds, incomingBuilds.map(remapBuild), (build) => importFingerprint(build))
  const remapTheorycraft = (build: TheorycraftBuild): TheorycraftBuild => ({ ...build, characterId: maps.characters.get(build.characterId) ?? build.characterId })
  maps.equippedLoadouts = new Map(incomingEquippedLoadouts.map((loadout) => [loadout.id, `equipped:${maps.characters.get(loadout.characterId) ?? loadout.characterId}`]))
  maps.theorycraftBuilds = resolveImportIds(current.theorycraftBuilds ?? [], incomingTheorycraftBuilds.map(remapTheorycraft), (build) => importFingerprint(build))
  const remapSource = (source: LoadoutSourceRef): LoadoutSourceRef => source.type === 'equipped'
    ? { type: 'equipped', characterId: maps.characters.get(source.characterId) ?? source.characterId }
    : source.type === 'saved' ? { type: 'saved', buildId: maps.builds.get(source.buildId) ?? source.buildId }
      : { type: 'theorycraft', theorycraftBuildId: maps.theorycraftBuilds.get(source.theorycraftBuildId) ?? source.theorycraftBuildId }
  const remappedTeams = incomingTeams.map((team) => ({ ...remapTeam(team, maps.builds), members: team.members?.map((member) => ({ ...member, characterId: maps.characters.get(member.characterId) ?? member.characterId, loadoutSource: remapSource(member.loadoutSource), compareSource: member.compareSource ? remapSource(member.compareSource) : undefined })) }))
  maps.teams = resolveImportIds(current.teams, remappedTeams, (team) => importFingerprint(team))

  const echoes = planImportCollection('echoes', current.echoes, incomingEchoes, maps.echoes, (echo) => ({
    ...echo,
    equippedBy: Number(document.schemaVersion) >= 7
      ? remapOptionalId(maps.characters, echo.equippedBy)
      : (() => {
          const ownerBuild = incomingBuilds.find((build) => build.id === echo.equippedBy)
          const owner = incomingCharacters.find((character) => character.catalogId === ownerBuild?.resonatorId)
          return owner ? maps.characters.get(owner.id) ?? owner.id : undefined
        })()
  }), ['id', 'source'], options.updateExisting)
  const characters = planImportCollection('characters', current.characters, incomingCharacters, maps.characters, (character) => character, ['id'], options.updateExisting)
  const weapons = planImportCollection('weapons', current.weapons, incomingWeapons, maps.weapons, (weapon) => ({
    ...weapon,
    equippedBy: remapOptionalId(maps.characters, weapon.equippedBy)
  }), ['id'], options.updateExisting)
  const builds = planImportCollection('builds', current.builds, incomingBuilds, maps.builds, remapBuild, ['id'], options.updateExisting)
  const equippedLoadouts = planImportCollection('equippedLoadouts', current.equippedLoadouts ?? [], incomingEquippedLoadouts, maps.equippedLoadouts, (loadout) => ({ ...loadout, characterId: maps.characters.get(loadout.characterId) ?? loadout.characterId, weaponId: maps.weapons.get(loadout.weaponId) ?? loadout.weaponId, echoIds: loadout.echoIds.map((id) => maps.echoes.get(id) ?? id) }), ['id'], options.updateExisting)
  const theorycraftBuilds = planImportCollection('theorycraftBuilds', current.theorycraftBuilds ?? [], incomingTheorycraftBuilds, maps.theorycraftBuilds, remapTheorycraft, ['id'], options.updateExisting)
  const teams = planImportCollection('teams', current.teams, remappedTeams, maps.teams, (team) => team, ['id'], options.updateExisting)
  const collections = [echoes, characters, weapons, builds, equippedLoadouts, theorycraftBuilds, teams]
  const incomingIds = Object.fromEntries(collections.map((collection) => [collection.summary.key, new Set(collection.incomingRecords.map((record) => record.id))])) as Record<AccountImportCollectionKey, Set<string>>
  const removedCharacterIds = options.deleteMissingCharacters ? stored.characters.filter((record) => !incomingIds.characters.has(record.id)).map((record) => record.id) : []
  const removedEchoIds = options.deleteMissingGear ? stored.echoes.filter((record) => !incomingIds.echoes.has(record.id)).map((record) => record.id) : []
  const removedWeaponIds = options.deleteMissingGear ? stored.weapons.filter((record) => !incomingIds.weapons.has(record.id)).map((record) => record.id) : []
  const removedCharacterCatalogIds = new Set(stored.characters.filter((record) => removedCharacterIds.includes(record.id)).map((record) => record.catalogId))
  const removedBuildIds = stored.builds.filter((record) => !incomingIds.builds.has(record.id) && (removedCharacterIds.includes(record.characterId ?? '') || removedCharacterCatalogIds.has(record.resonatorId) || removedWeaponIds.includes(record.weaponId) || record.echoIds.some((id) => removedEchoIds.includes(id)))).map((record) => record.id)
  const removedLoadoutIds = (stored.equippedLoadouts ?? []).filter((record) => !incomingIds.equippedLoadouts.has(record.id) && removedCharacterIds.includes(record.characterId)).map((record) => record.id)
  const removedTheorycraftIds = (stored.theorycraftBuilds ?? []).filter((record) => !incomingIds.theorycraftBuilds.has(record.id) && removedCharacterIds.includes(record.characterId)).map((record) => record.id)
  const sourceWasRemoved = (source?: LoadoutSourceRef) => source?.type === 'saved' ? removedBuildIds.includes(source.buildId)
    : source?.type === 'theorycraft' ? removedTheorycraftIds.includes(source.theorycraftBuildId) : false
  const removedTeamIds = stored.teams.filter((record) => !incomingIds.teams.has(record.id) && (record.members?.some((member) => removedCharacterIds.includes(member.characterId) || sourceWasRemoved(member.loadoutSource) || sourceWasRemoved(member.compareSource)) || record.buildIds.some((id) => removedBuildIds.includes(id)))).map((record) => record.id)
  const removedTeamMemberIds = stored.teams.filter((record) => removedTeamIds.includes(record.id)).flatMap((record) => record.members?.map((member) => member.memberId) ?? record.buildIds)
  const removedIds: Record<AccountImportCollectionKey, string[]> = { echoes: removedEchoIds, characters: removedCharacterIds, weapons: removedWeaponIds, builds: removedBuildIds, equippedLoadouts: removedLoadoutIds, theorycraftBuilds: removedTheorycraftIds, teams: removedTeamIds }
  for (const collection of collections) {
    collection.summary.removed = removedIds[collection.summary.key].length
    collection.summary.result -= collection.summary.removed
  }
  if (overwrite) {
    const currentCounts: Record<AccountImportCollectionKey, number> = {
      echoes: stored.echoes.length, characters: stored.characters.length, weapons: stored.weapons.length,
      builds: stored.builds.length, equippedLoadouts: stored.equippedLoadouts?.length ?? 0,
      theorycraftBuilds: stored.theorycraftBuilds?.length ?? 0, teams: stored.teams.length
    }
    for (const collection of collections) {
      collection.summary.current = currentCounts[collection.summary.key]
      collection.summary.removed = collection.summary.current
      collection.summary.result = collection.records.length
    }
  }
  const preview: AccountImportPreview = {
    schemaVersion: document.schemaVersion,
    gameDataVersion: document.gameDataVersion,
    exportedAt: document.exportedAt,
    collections: collections.map((collection) => collection.summary),
    added: collections.reduce((sum, collection) => sum + collection.summary.added, 0),
    updated: collections.reduce((sum, collection) => sum + collection.summary.updated, 0),
    duplicates: collections.reduce((sum, collection) => sum + collection.summary.duplicates, 0),
    removed: collections.reduce((sum, collection) => sum + collection.summary.removed, 0)
  }
  return { preview, echoes, characters, weapons, builds, equippedLoadouts, theorycraftBuilds, teams, removedIds, removedProfileReferences: [...removedBuildIds, ...removedCharacterIds, ...removedTheorycraftIds, ...removedTeamMemberIds] }
}

export async function previewAccountImport(document: AccountDocument, options: Partial<AccountImportOptions> = {}): Promise<AccountImportPreview> {
  if (!validateAccount(document)) throw new Error(accountBackupError(document) ?? 'The account backup is invalid.')
  return (await createAccountImportPlan(document, options)).preview
}

export async function importAccount(document: AccountDocument, options: Partial<AccountImportOptions> = {}): Promise<AccountImportPreview> {
  if (!validateAccount(document)) throw new Error(accountBackupError(document) ?? 'The account backup is invalid.')
  const settings = { ...defaultAccountImportOptions, ...options }
  const plan = await createAccountImportPlan(document, settings)
  await db.transaction('rw', [db.echoes, db.characters, db.weapons, db.builds, db.equippedLoadouts, db.theorycraftBuilds, db.teams, db.optimizerProfiles, db.optimizerRuns, db.settings], async () => {
    if (settings.overwrite) await Promise.all([db.echoes.clear(), db.characters.clear(), db.weapons.clear(), db.builds.clear(), db.equippedLoadouts.clear(), db.theorycraftBuilds.clear(), db.teams.clear(), db.optimizerProfiles.clear(), db.optimizerRuns.clear(), db.settings.clear()])
    else {
      await Promise.all([db.echoes.bulkDelete(plan.removedIds.echoes), db.characters.bulkDelete(plan.removedIds.characters), db.weapons.bulkDelete(plan.removedIds.weapons), db.builds.bulkDelete(plan.removedIds.builds), db.equippedLoadouts.bulkDelete(plan.removedIds.equippedLoadouts), db.theorycraftBuilds.bulkDelete(plan.removedIds.theorycraftBuilds), db.teams.bulkDelete(plan.removedIds.teams)])
      if (plan.removedProfileReferences.length) {
        const profileIds = await db.optimizerProfiles.where('buildId').anyOf(plan.removedProfileReferences).primaryKeys()
        await db.optimizerProfiles.bulkDelete(profileIds)
        await Promise.all([db.optimizerRuns.where('buildId').anyOf(plan.removedProfileReferences).delete(), profileIds.length ? db.optimizerRuns.where('profileId').anyOf(profileIds).delete() : Promise.resolve(0)])
      }
    }
    await db.echoes.bulkPut(plan.echoes.records)
    await db.characters.bulkPut(plan.characters.records)
    await db.weapons.bulkPut(plan.weapons.records)
    await db.builds.bulkPut(plan.builds.records)
    await db.equippedLoadouts.bulkPut(plan.equippedLoadouts.records)
    await db.theorycraftBuilds.bulkPut(plan.theorycraftBuilds.records)
    await db.teams.bulkPut(plan.teams.records)
    if (settings.overwrite) await db.settings.put({ id: 'settings', ...document.settings })
  })
  await ensureSchemaSevenRelations()
  await removeRedundantImportedBuilds()
  await repairEchoAssignmentConsistency()
  await repairWeaponAssignmentConsistency()
  return plan.preview
}

async function ensureSchemaSevenRelations() {
  await db.transaction('rw', [db.characters, db.weapons, db.echoes, db.builds, db.equippedLoadouts, db.teams, db.optimizerProfiles], async () => {
    const [characters, weapons, echoes, builds, loadouts, teams, profiles] = await Promise.all([
      db.characters.toArray(), db.weapons.toArray(), db.echoes.toArray(), db.builds.toArray(), db.equippedLoadouts.toArray(), db.teams.toArray(), db.optimizerProfiles.toArray()
    ])
    for (const character of characters) {
      if (loadouts.some((entry) => entry.characterId === character.id)) continue
      const candidates = builds.filter((entry) => entry.characterId === character.id || (!entry.characterId && entry.resonatorId === character.catalogId))
      const selected = candidates.sort((left, right) => {
        const score = (build: Build) => build.echoIds.filter((id) => echoes.some((echo) => echo.id === id && echo.equippedBy === character.id)).length
          + (weapons.some((weapon) => weapon.id === build.weaponId && weapon.equippedBy === character.id) ? 10 : 0)
        return score(right) - score(left) || left.id.localeCompare(right.id)
      })[0]
      await db.equippedLoadouts.add({ id: `equipped:${character.id}`, characterId: character.id, weaponId: selected?.weaponId ?? '', echoIds: trimEmptyEchoSlots(selected?.echoIds.map((id) => echoes.some((echo) => echo.id === id) ? id : '') ?? []), updatedAt: Date.now() })
    }
    const memberIdByBuild = new Map<string, string>()
    for (const team of teams) {
      if (team.members?.length || !team.buildIds.length) continue
      const ids = new Map<string, string>()
      const members: TeamMember[] = team.buildIds.flatMap((buildId, slot) => {
        const build = builds.find((entry) => entry.id === buildId)
        const character = characters.find((entry) => entry.id === build?.characterId || entry.catalogId === build?.resonatorId)
        if (!build || !character) return []
        const memberId = `member:${team.id}:${slot + 1}`; ids.set(buildId, memberId); if (!memberIdByBuild.has(buildId)) memberIdByBuild.set(buildId, memberId)
        return [{ memberId, characterId: character.id, loadoutSource: { type: 'saved', buildId } }]
      })
      const remapId = (id?: string) => id ? ids.get(id) ?? id : id
      const remapRecord = <T,>(record: Record<string, T> = {}) => Object.fromEntries(Object.entries(record).map(([id, value]) => [remapId(id)!, value]))
      await db.teams.put({ ...team, members, buildIds: members.map((entry) => entry.memberId),
        actions: team.actions.map((entry) => ({ ...entry, buildId: remapId(entry.buildId)! })), buffs: team.buffs?.map((entry) => ({ ...entry, sourceBuildId: remapId(entry.sourceBuildId)! })),
        scenario: team.scenario ? { ...team.scenario, memberConditions: remapRecord(team.scenario.memberConditions), selectedTargetByBuild: remapRecord(team.scenario.selectedTargetByBuild), compareBuildId: remapId(team.scenario.compareBuildId) } : undefined })
    }
    for (const profile of profiles) {
      const buildId = memberIdByBuild.get(profile.buildId)
      if (buildId) await db.optimizerProfiles.update(profile.id, { buildId })
    }
  })
}

function isOwnedCharacter(value: unknown) {
  return isRecord(value) && typeof value.id === 'string' && typeof value.catalogId === 'string'
    && isFiniteNumber(value.level) && value.level >= 1 && value.level <= 90
    && isFiniteNumber(value.sequence) && value.sequence >= 0 && value.sequence <= 6
    && typeof value.locked === 'boolean'
    && (value.favorite === undefined || typeof value.favorite === 'boolean')
    && (value.skillLevels === undefined || (Array.isArray(value.skillLevels) && value.skillLevels.length === 5 && value.skillLevels.every((level) => isFiniteNumber(level) && level >= 1 && level <= 10)))
    && (value.enabledSkillTreeBonusIds === undefined || (Array.isArray(value.enabledSkillTreeBonusIds) && value.enabledSkillTreeBonusIds.every((id) => typeof id === 'string') && new Set(value.enabledSkillTreeBonusIds).size === value.enabledSkillTreeBonusIds.length))
    && isFiniteNumber(value.createdAt)
}

function isOwnedWeapon(value: unknown) {
  return isRecord(value) && typeof value.id === 'string' && typeof value.catalogId === 'string'
    && isFiniteNumber(value.level) && value.level >= 1 && value.level <= 90
    && isFiniteNumber(value.rank) && value.rank >= 1 && value.rank <= 5
    && typeof value.locked === 'boolean' && (value.equippedBy === undefined || typeof value.equippedBy === 'string')
    && isFiniteNumber(value.createdAt)
}

export async function clearAccount() {
  await clearCharacterArtwork()
  await db.delete()
  await db.open()
  await ensureSeedData()
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value)
}

function isFiniteNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value)
}

function isStatLine(value: unknown) {
  return isRecord(value) && typeof value.key === 'string' && value.key in statLabels && isFiniteNumber(value.value)
}

function isEcho(value: unknown) {
  if (!isRecord(value)) return false
  return typeof value.id === 'string' && typeof value.name === 'string'
    && [1, 3, 4].includes(Number(value.cost)) && [1, 2, 3, 4, 5].includes(Number(value.rarity))
    && isFiniteNumber(value.level) && value.level >= 0 && value.level <= 25
    && typeof value.sonata === 'string' && isStatLine(value.mainStat)
    && Array.isArray(value.subStats) && value.subStats.length <= maxSubStatsForLevel(value.level) && value.subStats.every(isStatLine)
    && typeof value.locked === 'boolean' && typeof value.excluded === 'boolean'
    && (value.equippedBy === undefined || typeof value.equippedBy === 'string')
    && (value.equippedByName === undefined || typeof value.equippedByName === 'string')
    && isFiniteNumber(value.createdAt) && ['scan', 'screenshot', 'manual', 'import'].includes(String(value.source))
}

function isBuild(value: unknown) {
  return isRecord(value) && typeof value.id === 'string' && typeof value.name === 'string'
    && typeof value.resonatorId === 'string' && typeof value.weaponId === 'string'
    && (value.description === undefined || typeof value.description === 'string')
    && (value.characterId === undefined || typeof value.characterId === 'string')
    && Array.isArray(value.echoIds) && value.echoIds.length <= 5 && value.echoIds.every((id) => typeof id === 'string')
    && new Set(value.echoIds.filter(Boolean)).size === value.echoIds.filter(Boolean).length
    && isFiniteNumber(value.level) && value.level >= 1 && value.level <= 90
    && isFiniteNumber(value.skillLevel) && value.skillLevel >= 1 && value.skillLevel <= 10
}

function isLoadoutSource(value: unknown): value is LoadoutSourceRef {
  return isRecord(value) && (
    (value.type === 'equipped' && typeof value.characterId === 'string')
    || (value.type === 'saved' && typeof value.buildId === 'string')
    || (value.type === 'theorycraft' && typeof value.theorycraftBuildId === 'string')
  )
}

function isEquippedLoadout(value: unknown) {
  return isRecord(value) && typeof value.id === 'string' && typeof value.characterId === 'string' && typeof value.weaponId === 'string'
    && Array.isArray(value.echoIds) && value.echoIds.length <= 5 && value.echoIds.every((id) => typeof id === 'string')
    && new Set(value.echoIds.filter(Boolean)).size === value.echoIds.filter(Boolean).length && isFiniteNumber(value.updatedAt)
}

function isTheorycraftBuild(value: unknown) {
  if (!isRecord(value) || typeof value.id !== 'string' || typeof value.name !== 'string' || typeof value.description !== 'string' || typeof value.characterId !== 'string') return false
  if (!isRecord(value.weapon) || typeof value.weapon.catalogId !== 'string' || !isFiniteNumber(value.weapon.level) || !isFiniteNumber(value.weapon.rank)) return false
  if (typeof value.mainEchoName !== 'string' || !Array.isArray(value.slots) || value.slots.length !== 5) return false
  if (!value.slots.every((slot) => isRecord(slot) && [1, 3, 4].includes(Number(slot.cost)) && [1, 2, 3, 4, 5].includes(Number(slot.rarity)) && isFiniteNumber(slot.level) && typeof slot.mainStatKey === 'string' && slot.mainStatKey in statLabels)) return false
  if (!Array.isArray(value.sonatas) || !value.sonatas.every((entry) => isRecord(entry) && typeof entry.name === 'string' && isFiniteNumber(entry.pieces))) return false
  if (!isRecord(value.substats) || !['slots', 'values', 'rolls'].includes(String(value.substats.mode))) return false
  if (value.substats.mode === 'slots' && (!Array.isArray(value.substats.slots) || value.substats.slots.length !== 5 || !value.substats.slots.every((slot) => Array.isArray(slot) && slot.length <= 5 && slot.every(isStatLine)))) return false
  if (value.substats.mode === 'values' && (!isRecord(value.substats.values) || !Object.entries(value.substats.values).every(([key, amount]) => key in statLabels && isFiniteNumber(amount)))) return false
  if (value.substats.mode === 'rolls' && (!['low', 'mid', 'high'].includes(String(value.substats.quality)) || !isRecord(value.substats.rolls) || !Object.entries(value.substats.rolls).every(([key, amount]) => key in statLabels && isFiniteNumber(amount)))) return false
  return isFiniteNumber(value.createdAt) && isFiniteNumber(value.updatedAt)
}

function isRotationPreset(value: unknown) {
  if (!isRecord(value) || value.schemaVersion !== 1 || typeof value.id !== 'string' || typeof value.name !== 'string') return false
  if (value.description !== undefined && typeof value.description !== 'string') return false
  if (!isFiniteNumber(value.duration) || value.duration <= 0 || !isFiniteNumber(value.createdAt) || !['bundled', 'user'].includes(String(value.source))) return false
  if (!Array.isArray(value.characters) || !value.characters.every((entry) => isRecord(entry) && Number.isInteger(entry.slot) && Number(entry.slot) >= 0 && Number(entry.slot) < 3 && typeof entry.catalogId === 'string' && typeof entry.name === 'string')) return false
  const slots = value.characters.map((entry) => Number((entry as Record<string, unknown>).slot))
  if (new Set(slots).size !== slots.length) return false
  const duration = Number(value.duration)
  return Array.isArray(value.actions) && value.actions.every((action) => isRecord(action) && Number.isInteger(action.slot) && Number(action.slot) >= 0 && Number(action.slot) < 3
    && slots.includes(Number(action.slot)) && typeof action.attackId === 'string' && isFiniteNumber(action.timestamp) && action.timestamp >= 0 && action.timestamp <= duration
    && (action.duration === undefined || (isFiniteNumber(action.duration) && action.duration > 0 && action.timestamp + action.duration <= duration))
    && (action.multiplier === undefined || (isFiniteNumber(action.multiplier) && action.multiplier >= 1 && action.multiplier <= 99 && Number.isInteger(action.multiplier)))
    && (action.inputs === undefined || (isRecord(action.inputs) && Object.values(action.inputs).every((input) => isFiniteNumber(input) || typeof input === 'string' || typeof input === 'boolean'))))
}

function isTeam(value: unknown) {
  if (!isRecord(value) || !isRecord(value.enemy)) return false
  return typeof value.id === 'string' && typeof value.name === 'string'
    && Array.isArray(value.buildIds) && value.buildIds.length <= 3 && value.buildIds.every((id) => typeof id === 'string')
    && new Set(value.buildIds).size === value.buildIds.length
    && (value.members === undefined || (Array.isArray(value.members) && value.members.length <= 3 && value.members.every((member) => isRecord(member) && typeof member.memberId === 'string' && typeof member.characterId === 'string' && isLoadoutSource(member.loadoutSource) && (member.compareSource === undefined || isLoadoutSource(member.compareSource)))))
    && isFiniteNumber(value.rotationDuration) && value.rotationDuration > 0
    && (value.loop === undefined || (isRecord(value.loop) && isFiniteNumber(value.loop.start) && isFiniteNumber(value.loop.end) && value.loop.start >= 0 && value.loop.start < value.loop.end && value.loop.end <= value.rotationDuration))
    && isFiniteNumber(value.enemy.level) && value.enemy.level >= 1
    && (value.enemy.defenseLevel === undefined || isEnemyDefenseLevel(value.enemy.defenseLevel))
    && isFiniteNumber(value.enemy.resistance) && value.enemy.resistance >= -100 && value.enemy.resistance <= 100
    && isFiniteNumber(value.enemy.damageReduction) && value.enemy.damageReduction >= 0 && value.enemy.damageReduction <= 100
    && Array.isArray(value.actions) && value.actions.every((action) => isRecord(action) && typeof action.id === 'string'
      && typeof action.buildId === 'string' && typeof action.attackId === 'string' && isFiniteNumber(action.timestamp)
      && (action.label === undefined || typeof action.label === 'string')
      && (action.duration === undefined || (isFiniteNumber(action.duration) && action.duration > 0))
      && (action.multiplier === undefined || (isFiniteNumber(action.multiplier) && action.multiplier >= 1 && action.multiplier <= 99 && Number.isInteger(action.multiplier)))
      && (action.formulaTargetId === undefined || typeof action.formulaTargetId === 'string')
      && (action.inputs === undefined || (isRecord(action.inputs) && Object.values(action.inputs).every((input) => isFiniteNumber(input) || typeof input === 'string' || typeof input === 'boolean'))))
    && (value.rotationPresets === undefined || (Array.isArray(value.rotationPresets) && value.rotationPresets.every(isRotationPreset)))
    && (value.buffs === undefined || (Array.isArray(value.buffs) && value.buffs.every((buff) => isRecord(buff)
      && typeof buff.id === 'string' && typeof buff.sourceBuildId === 'string' && typeof buff.triggerAttackId === 'string'
      && ['self', 'next', 'team'].includes(String(buff.target))
      && typeof buff.stat === 'string' && (buff.stat === 'amplify' || buff.stat in statLabels)
      && typeof buff.stackingGroup === 'string' && isFiniteNumber(buff.duration) && buff.duration >= 0 && isFiniteNumber(buff.value))))
    && (value.scenario === undefined || isTeamScenario(value.scenario))
}

function isOptimizerProfile(value: unknown) {
  if (!isRecord(value)) return false
  const validStats = (entry: unknown) => isRecord(entry) && Object.entries(entry).every(([key, amount]) => key in statLabels && isFiniteNumber(amount))
  const mainStatsByCost = value.mainStatsByCost
  return typeof value.id === 'string' && typeof value.buildId === 'string'
    && (value.targetId === undefined || typeof value.targetId === 'string')
    && isFiniteNumber(value.levelLow) && isFiniteNumber(value.levelHigh)
    && Array.isArray(value.rarities) && value.rarities.every((rarity) => [1, 2, 3, 4, 5].includes(Number(rarity)))
    && isRecord(mainStatsByCost) && ['1', '3', '4'].every((cost) => Array.isArray(mainStatsByCost[cost]) && (mainStatsByCost[cost] as unknown[]).every((key) => typeof key === 'string' && key in statLabels))
    && Array.isArray(value.excludedEchoIds) && value.excludedEchoIds.every((id) => typeof id === 'string')
    && ['current', 'team', 'all'].includes(String(value.equippedPolicy))
    && Array.isArray(value.teamBuildIds) && value.teamBuildIds.every((id) => typeof id === 'string')
    && ['current', 'any', 'selected'].includes(String(value.mainEchoPolicy))
    && (value.selectedMainEchoId === undefined || typeof value.selectedMainEchoId === 'string')
    && Array.isArray(value.allowedSonatas) && value.allowedSonatas.every((name) => typeof name === 'string')
    && ['any', 'highest', 'dual', 'custom'].includes(String(value.sonataMode))
    && typeof value.allowNoSonata === 'boolean'
    && Array.isArray(value.requiredSonataEffects) && value.requiredSonataEffects.every((entry) => isRecord(entry) && typeof entry.sonata === 'string' && isFiniteNumber(entry.pieces))
    && validStats(value.minimumStats) && validStats(value.maximumStats)
    && (value.minimumScore === undefined || isFiniteNumber(value.minimumScore))
    && (value.maximumScore === undefined || isFiniteNumber(value.maximumScore))
    && isFiniteNumber(value.resultLimit) && typeof value.plotStat === 'string' && value.plotStat in statLabels
    && (value.workerCount === 'auto' || isFiniteNumber(value.workerCount))
    && ['exact', 'fast'].includes(String(value.searchMode)) && isFiniteNumber(value.maxEvaluations)
    && typeof value.allowPartial === 'boolean' && isFiniteNumber(value.updatedAt)
}

function isOptimizerRun(value: unknown) {
  return isRecord(value) && typeof value.id === 'string' && typeof value.buildId === 'string'
    && typeof value.profileId === 'string' && typeof value.requestId === 'string'
    && isFiniteNumber(value.createdAt) && typeof value.gameDataVersion === 'string'
    && typeof value.inventoryFingerprint === 'string' && typeof value.profileFingerprint === 'string' && typeof value.contextFingerprint === 'string'
    && Array.isArray(value.results) && value.results.every(isOptimizerResult)
    && Array.isArray(value.plot) && value.plot.every(isOptimizerPlotPoint)
    && (value.highlightedBuildKeys === undefined || (Array.isArray(value.highlightedBuildKeys) && value.highlightedBuildKeys.every((key) => typeof key === 'string')))
    && typeof value.complete === 'boolean' && isOptimizerProgress(value.progress)
}

function isOptimizerResult(value: unknown) {
  return isRecord(value) && typeof value.requestId === 'string'
    && Array.isArray(value.echoIds) && value.echoIds.every((id) => typeof id === 'string')
    && (value.mainEchoId === undefined || typeof value.mainEchoId === 'string')
    && isFiniteNumber(value.score) && isRecord(value.stats) && Object.values(value.stats).every(isFiniteNumber)
    && isRecord(value.damage) && isFiniteNumber(value.damage.normal) && isFiniteNumber(value.damage.critical) && isFiniteNumber(value.damage.expected)
    && isFiniteNumber(value.damage.hits) && typeof value.damage.attackId === 'string'
}

function isOptimizerPlotPoint(value: unknown) {
  return isRecord(value) && isFiniteNumber(value.x) && isFiniteNumber(value.y)
    && Array.isArray(value.echoIds) && value.echoIds.every((id) => typeof id === 'string')
    && typeof value.mainEchoId === 'string'
    && (value.stats === undefined || (isRecord(value.stats) && Object.values(value.stats).every(isFiniteNumber)))
}

function isOptimizerProgress(value: unknown) {
  return isRecord(value) && typeof value.requestId === 'string'
    && ['total', 'processed', 'tested', 'rejected', 'skipped', 'elapsedMs', 'testedPerSecond'].every((key) => isFiniteNumber(value[key]))
}

function isTeamScenario(value: unknown) {
  if (!isRecord(value) || !['normal', 'expected', 'critical'].includes(String(value.resultMode))) return false
  const validValue = (entry: unknown) => isFiniteNumber(entry) || typeof entry === 'string' || typeof entry === 'boolean'
  return isRecord(value.memberConditions) && Object.values(value.memberConditions).every((conditions) => isRecord(conditions) && Object.values(conditions).every(validValue))
    && isRecord(value.enemyConditions) && Object.values(value.enemyConditions).every(validValue)
    && isRecord(value.selectedTargetByBuild) && Object.values(value.selectedTargetByBuild).every((target) => typeof target === 'string')
    && (value.compareBuildId === undefined || typeof value.compareBuildId === 'string')
}

function validCustomTheme(value: unknown): value is AppSettings['customTheme'] {
  return isRecord(value) && Object.keys(defaultCustomTheme).every((key) => typeof value[key] === 'string' && /^#[0-9a-f]{6}$/i.test(value[key]))
}

function isSettings(value: unknown) {
  return isRecord(value) && typeof value.displayName === 'string' && typeof value.privacyMode === 'boolean'
    && (value.uid === undefined || typeof value.uid === 'string')
    && ['signal', 'tacet', 'plain'].includes(String(value.background))
    && (value.theme === undefined || ['spectro', 'glacio', 'fusion', 'electro', 'aero', 'havoc', 'light', 'custom', 'classic', 'ocean', 'ember'].includes(String(value.theme)))
    && (value.customTheme === undefined || validCustomTheme(value.customTheme))
    && (value.roverGender === undefined || ['male', 'female'].includes(String(value.roverGender)))
    && isFiniteNumber(value.scanIntervalMs) && value.scanIntervalMs >= 250 && value.scanIntervalMs <= 10_000
    && isRecord(value.scoreWeights) && Object.values(value.scoreWeights).every((weights) => isRecord(weights)
      && Object.entries(weights).every(([key, weight]) => key in statLabels && isFiniteNumber(weight)))
    && (value.characterSubstatWeights === undefined || (isRecord(value.characterSubstatWeights)
      && Object.values(value.characterSubstatWeights).every((weights) => isRecord(weights)
        && Object.entries(weights).every(([key, weight]) => key in statLabels && isFiniteNumber(weight) && weight >= 0 && weight <= 4))))
    && (value.characterEnergyRegenMinimums === undefined || (isRecord(value.characterEnergyRegenMinimums)
      && Object.values(value.characterEnergyRegenMinimums).every((minimum) => isFiniteNumber(minimum) && minimum >= 0 && minimum <= 500)))
}
