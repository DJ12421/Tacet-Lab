import { afterAll, beforeEach, describe, expect, it, vi } from 'vitest'
import type { OptimizerRun, TheorycraftBuild } from '../domain/types'
import { characterCatalog, weaponCatalog } from '../game-data'
import { accountBackupError, addAscensionPlan, db, ensureSeedData, exportAccount, importAccount, prepareAccountBackup, previewAccountImport, repairEchoAssignmentConsistency, requestPersistentStorage, setOwnedWeaponOwner, validateAccount } from './database'
import { createOwnedCharacterWithDefaultWeapon, ensureAllEquippedLoadouts, setEquippedEchoIds } from './loadouts'
import { defaultOptimizerProfile } from './optimizer-profiles'

describe('local account persistence', () => {
  beforeEach(async () => {
    db.close()
    await db.delete()
    await db.open()
  })

  afterAll(() => db.close())

  it('keeps ascension plans and their progress after reopening the database', async () => {
    const plan = {
      id: 'plan', createdAt: 1, choiceKey: 'resonator:Aemeath',
      current: { point: { level: 20, ascended: true }, skillLevels: {}, unlockedUpgrades: [] },
      target: { point: { level: 90 }, skillLevels: { 'Basic Attack': 10 }, unlockedUpgrades: ['4'] },
      collectedMaterials: { 2: 15000 }
    }
    await db.ascensionPlans.add(plan)
    db.close()
    await db.open()
    expect(await db.ascensionPlans.get(plan.id)).toEqual(plan)
  })

  it('rejects concurrent duplicate character plans but allows multiple copies of a weapon', async () => {
    const setup = { point: { level: 1 }, skillLevels: {}, unlockedUpgrades: [] }
    const character = { createdAt: 1, choiceKey: 'resonator:Rover: Spectro', current: setup, target: setup }
    const results = await Promise.all([
      addAscensionPlan({ ...character, id: 'first' }),
      addAscensionPlan({ ...character, id: 'second' })
    ])
    expect(results.filter(Boolean)).toHaveLength(1)

    const weapon = { ...character, choiceKey: 'weapon:21010015' }
    expect(await addAscensionPlan({ ...weapon, id: 'weapon-first' })).toBe(true)
    expect(await addAscensionPlan({ ...weapon, id: 'weapon-second' })).toBe(true)
  })

  it('creates settings without seeding fabricated builds or teams', async () => {
    await ensureSeedData()
    await db.builds.clear()
    await ensureSeedData()
    expect(await db.builds.count()).toBe(0)
    expect(await db.teams.count()).toBe(0)
  })

  it.each(['Lucy', 'Anna', 'Aalto'])('creates a matching one-star Training weapon for %s', async (name) => {
    const catalog = characterCatalog.find((entry) => entry.name === name)!
    const character = await createOwnedCharacterWithDefaultWeapon(catalog.id)
    const loadout = await db.equippedLoadouts.where('characterId').equals(character.id).first()
    const weapon = await db.weapons.get(loadout?.weaponId ?? '')
    const weaponEntry = weaponCatalog.find((entry) => entry.id === weapon?.catalogId)

    expect(weapon).toMatchObject({ level: 1, rank: 1, equippedBy: character.id })
    expect(weaponEntry).toMatchObject({ rarity: 1, type: catalog.weaponType })
    expect(weaponEntry?.name).toMatch(/^Training /)
  })

  it('rolls back the character and weapon if the loadout write fails', async () => {
    const catalog = characterCatalog.find((entry) => entry.name === 'Anna')!
    const fail = () => { throw new Error('Injected loadout write failure') }
    db.equippedLoadouts.hook('creating', fail)
    try {
      await expect(createOwnedCharacterWithDefaultWeapon(catalog.id)).rejects.toThrow('Injected loadout write failure')
      expect(await db.characters.count()).toBe(0)
      expect(await db.weapons.count()).toBe(0)
      expect(await db.equippedLoadouts.count()).toBe(0)
    } finally {
      db.equippedLoadouts.hook('creating').unsubscribe(fail)
    }
    await createOwnedCharacterWithDefaultWeapon(catalog.id)
    expect(await db.characters.count()).toBe(1)
    expect(await db.weapons.count()).toBe(1)
    expect(await db.equippedLoadouts.count()).toBe(1)
  })

  it('backfills the displaced owner when an equipped weapon moves to another character', async () => {
    const catalog = characterCatalog.find((entry) => entry.name === 'Lucy')!
    const first = await createOwnedCharacterWithDefaultWeapon(catalog.id)
    const second = await createOwnedCharacterWithDefaultWeapon(catalog.id)
    const firstLoadout = await db.equippedLoadouts.where('characterId').equals(first.id).first()

    await setOwnedWeaponOwner(firstLoadout!.weaponId, second.id)

    const repairedFirst = await db.equippedLoadouts.where('characterId').equals(first.id).first()
    expect(repairedFirst?.weaponId).not.toBe(firstLoadout?.weaponId)
    expect((await db.weapons.get(repairedFirst?.weaponId ?? ''))?.equippedBy).toBe(first.id)
  })

  it('repairs an existing character whose equipped loadout has no weapon', async () => {
    const catalog = characterCatalog.find((entry) => entry.name === 'Lucy')!
    await db.characters.add({ id: 'legacy-lucy', catalogId: catalog.id, level: 1, sequence: 0, locked: false, createdAt: 1 })
    await db.equippedLoadouts.add({ id: 'equipped:legacy-lucy', characterId: 'legacy-lucy', weaponId: '', echoIds: [], updatedAt: 1 })

    await ensureAllEquippedLoadouts()

    const loadout = await db.equippedLoadouts.get('equipped:legacy-lucy')
    expect((await db.weapons.get(loadout?.weaponId ?? ''))?.equippedBy).toBe('legacy-lucy')
  })

  it('repairs main stats saved with the old nearest-rounding rule', async () => {
    await db.echoes.add({ id: 'old-rounded-main', name: 'Fusion Warrior', cost: 3, rarity: 5, level: 1, sonata: 'Molten Rift', mainStat: { key: 'fusionDamage', value: 7 }, subStats: [], locked: false, excluded: false, createdAt: 1, source: 'scan' })
    await ensureSeedData()
    expect((await db.echoes.get('old-rounded-main'))?.mainStat.value).toBe(6.9)
  })

  it('repairs theorycraft roll mode saved without a rolls map', async () => {
    await db.theorycraftBuilds.add({
      id: 'missing-rolls', name: 'Legacy theorycraft', description: '', characterId: 'character',
      weapon: { catalogId: 'weapon', level: 90, rank: 1 }, mainEchoName: '', slots: [], sonatas: [],
      substats: { mode: 'rolls', quality: 'mid' }, createdAt: 1, updatedAt: 1
    } as unknown as TheorycraftBuild)

    await ensureSeedData()

    expect((await db.theorycraftBuilds.get('missing-rolls'))?.substats).toEqual({ mode: 'rolls', quality: 'mid', rolls: {} })
  })

  it('preserves imported rotation gear after a page reload', async () => {
    const substats = { mode: 'slots' as const, slots: [[{ key: 'critRate' as const, value: 7.5 }], [], [], [], []] }
    await db.theorycraftBuilds.add({
      id: 'rotation-build', name: 'Imported rotation', description: '', characterId: 'character',
      weapon: { catalogId: 'weapon', level: 90, rank: 1 }, mainEchoName: '',
      slots: Array.from({ length: 5 }, () => ({ cost: 1 as const, rarity: 5 as const, level: 25, mainStatKey: 'atkPercent' as const })),
      sonatas: [], substats, createdAt: 1, updatedAt: 1
    })

    db.close()
    await db.open()
    await ensureSeedData()

    expect(await db.theorycraftBuilds.get('rotation-build')).toMatchObject({ name: 'Imported rotation', substats })
  })

  it('round-trips a versioned account document atomically', async () => {
    await ensureSeedData()
    const exported = await exportAccount()
    expect(exported.schemaVersion).toBe(7)
    expect(exported.equippedLoadouts).toEqual([])
    expect(exported.theorycraftBuilds).toEqual([])
    expect(exported.optimizerProfiles).toBeUndefined()
    expect(exported.optimizerRuns).toBeUndefined()
    expect(validateAccount(exported)).toBe(true)
    await importAccount(exported)
    expect((await exportAccount()).builds).toHaveLength(0)
  })

  it('keeps one Echo equipped by multiple characters through repair and unequip', async () => {
    const catalog = characterCatalog.find((entry) => entry.name === 'Lucy')!
    const first = await createOwnedCharacterWithDefaultWeapon(catalog.id)
    const second = await createOwnedCharacterWithDefaultWeapon(catalog.id)
    await db.echoes.add({ id: 'shared-echo', name: 'Fusion Warrior', cost: 1, rarity: 5, level: 0, sonata: 'Molten Rift', mainStat: { key: 'atkPercent', value: 18 }, subStats: [], locked: false, excluded: false, createdAt: 1, source: 'manual' })

    await setEquippedEchoIds(first.id, ['shared-echo'])
    await setEquippedEchoIds(second.id, ['shared-echo'])
    await repairEchoAssignmentConsistency()
    expect((await db.equippedLoadouts.where('characterId').equals(first.id).first())?.echoIds).toEqual(['shared-echo'])
    expect((await db.equippedLoadouts.where('characterId').equals(second.id).first())?.echoIds).toEqual(['shared-echo'])

    await setEquippedEchoIds(first.id, [])
    expect((await db.equippedLoadouts.where('characterId').equals(second.id).first())?.echoIds).toEqual(['shared-echo'])
    expect((await db.echoes.get('shared-echo'))?.equippedBy).toBe(second.id)
  })

  it('keeps an empty Echo slot through repair and account export', async () => {
    const catalog = characterCatalog.find((entry) => entry.name === 'Lucy')!
    const character = await createOwnedCharacterWithDefaultWeapon(catalog.id)
    await db.echoes.bulkAdd(['first', 'second'].map((id) => ({ id, name: 'Fusion Warrior', cost: 1 as const, rarity: 5 as const, level: 0, sonata: 'Molten Rift', mainStat: { key: 'atkPercent' as const, value: 18 }, subStats: [], locked: false, excluded: false, createdAt: 1, source: 'manual' as const })))

    await setEquippedEchoIds(character.id, ['first', '', 'second'])

    expect((await db.equippedLoadouts.where('characterId').equals(character.id).first())?.echoIds).toEqual(['first', '', 'second'])
    const backup = await exportAccount()
    expect(validateAccount(backup)).toBe(true)
    expect(backup.equippedLoadouts?.[0]?.echoIds).toEqual(['first', '', 'second'])
    await importAccount(backup)
    expect((await db.equippedLoadouts.where('characterId').equals(character.id).first())?.echoIds).toEqual(['first', '', 'second'])
  })

  it('keeps optimizer profiles and runs out of backups and ignores them in older imports', async () => {
    await ensureSeedData()
    const profile = defaultOptimizerProfile('saved-build')
    const run: OptimizerRun = {
      id: 'old-run', buildId: 'saved-build', profileId: profile.id, requestId: 'request', createdAt: 1,
      gameDataVersion: 'test', inventoryFingerprint: 'inventory', profileFingerprint: 'profile', contextFingerprint: 'context',
      results: [], plot: [], complete: true,
      progress: { requestId: 'request', total: 0, processed: 0, tested: 0, rejected: 0, skipped: 0, elapsedMs: 0, testedPerSecond: 0 }
    }
    const backup = await exportAccount()
    expect(validateAccount({ ...backup, optimizerProfiles: [profile], optimizerRuns: [run] })).toBe(true)
    expect((await previewAccountImport({ ...backup, optimizerProfiles: [profile], optimizerRuns: [run] })).collections.map((entry) => entry.key)).not.toContain('optimizerRuns')
    await importAccount({ ...backup, optimizerProfiles: [profile], optimizerRuns: [run] })
    expect(await db.optimizerProfiles.count()).toBe(0)
    expect(await db.optimizerRuns.count()).toBe(0)

    await db.optimizerProfiles.put(profile)
    await db.optimizerRuns.put(run)
    const exported = await exportAccount()
    expect('optimizerProfiles' in exported).toBe(false)
    expect('optimizerRuns' in exported).toBe(false)
  })

  it('recovers missing rotation timing from an old export and preserves it on the next export', async () => {
    await ensureSeedData()
    const base = await exportAccount()
    const action = { id: 'status', buildId: 'member', attackId: 'status:aero-erosion', timestamp: null, duration: null }
    const team = { id: 'team', name: 'Team', buildIds: [], enemy: { level: 90, resistance: 10, damageReduction: 0 }, rotationDuration: 20, actions: [
      { id: 'first', buildId: 'member', attackId: 'skill', timestamp: 1, duration: 0.2 }, action,
      { id: 'legacy', buildId: 'member', attackId: 'skill', timestamp: 2 }
    ] }
    const oldBackup = { ...base, teams: [team] }

    expect(accountBackupError(oldBackup)).toContain('Team 1, rotation action 2')
    const { document, repairs } = prepareAccountBackup(oldBackup)
    expect(repairs).toHaveLength(1)
    expect(document.teams[0].actions[1]).toMatchObject({ timestamp: 1.2, duration: 0.8 })
    expect(document.teams[0].actions[2]).toMatchObject({ timestamp: 2, duration: 0.8 })
    expect(validateAccount(document)).toBe(true)

    await importAccount(document)
    expect((await exportAccount()).teams[0].actions[1]).toMatchObject({ timestamp: 1.2, duration: 0.8 })
  })

  it('merges by default and replaces all account data when requested', async () => {
    await ensureSeedData()
    const echo = (id: string, locked = false) => ({
      id, name: 'Fusion Drake', cost: 1 as const, rarity: 5 as const, level: 25, sonata: 'Windward Pilgrimage',
      mainStat: { key: 'atkPercent' as const, value: 18 }, subStats: [{ key: 'critRate' as const, value: 6.3 }],
      locked, excluded: false, createdAt: id.length, source: 'manual' as const
    })
    await db.echoes.bulkAdd([echo('duplicate'), echo('update'), echo('local-only')])
    const base = await exportAccount()
    const incoming = {
      ...base,
      echoes: [echo('duplicate'), echo('update', true), echo('new-echo')],
      settings: { ...base.settings, displayName: 'Imported name' }
    }

    const preview = await previewAccountImport(incoming)
    expect(preview.collections.find((entry) => entry.key === 'echoes')).toMatchObject({ added: 1, updated: 1, duplicates: 1, result: 4 })

    await importAccount(incoming)
    expect(await db.echoes.count()).toBe(4)
    expect(await db.echoes.get('local-only')).toBeDefined()
    expect((await db.echoes.get('update'))?.locked).toBe(true)
    expect((await exportAccount()).settings.displayName).not.toBe('Imported name')

    expect((await previewAccountImport(incoming, { overwrite: true })).collections.find((entry) => entry.key === 'echoes')).toMatchObject({ current: 4, incoming: 3, result: 3 })
    await importAccount(incoming, { overwrite: true })
    expect(await db.echoes.count()).toBe(3)
    expect(await db.echoes.get('local-only')).toBeUndefined()
    expect((await exportAccount()).settings.displayName).toBe('Imported name')

    await db.echoes.add(echo('local-only'))
    expect((await previewAccountImport(incoming, { deleteMissingGear: true })).removed).toBe(1)
    await importAccount(incoming, { deleteMissingGear: true })
    expect(await db.echoes.get('local-only')).toBeUndefined()

    await db.echoes.update('update', { locked: false })
    await importAccount(incoming, { updateExisting: false })
    expect((await db.echoes.get('update'))?.locked).toBe(false)

    const [keptCatalog, removedCatalog] = characterCatalog
    const keptCharacter = { id: 'kept-character', catalogId: keptCatalog.id, level: 90, sequence: 0, locked: false, createdAt: 1 }
    const removedCharacter = { id: 'removed-character', catalogId: removedCatalog.id, level: 90, sequence: 0, locked: false, createdAt: 2 }
    await db.characters.bulkAdd([keptCharacter, removedCharacter])
    await db.equippedLoadouts.add({ id: 'equipped:removed-character', characterId: removedCharacter.id, weaponId: '', echoIds: [], updatedAt: 2 })
    const characterImport = { ...await exportAccount(), characters: [keptCharacter], equippedLoadouts: [] }
    expect((await previewAccountImport(characterImport, { deleteMissingCharacters: true })).removed).toBe(2)
    await importAccount(characterImport, { deleteMissingCharacters: true })
    expect(await db.characters.get(removedCharacter.id)).toBeUndefined()
    expect(await db.equippedLoadouts.get('equipped:removed-character')).toBeUndefined()
  })

  it('accepts schema-2 teams and preserves calculation scenarios in the current schema', async () => {
    await ensureSeedData()
    const base = await exportAccount()
    const legacy = { ...base, schemaVersion: 2 as const, teams: [{ id: 'legacy', name: 'Legacy', buildIds: [], enemy: { level: 90, resistance: 10, damageReduction: 0 }, rotationDuration: 20, actions: [], buffs: [] }] }
    expect(validateAccount(legacy)).toBe(true)
    await importAccount(legacy)
    await db.teams.update('legacy', { scenario: { resultMode: 'critical', memberConditions: {}, enemyConditions: { staggered: true }, selectedTargetByBuild: {} } })
    const roundTrip = await exportAccount()
    expect(roundTrip.schemaVersion).toBe(7)
    expect(roundTrip.teams[0].scenario?.resultMode).toBe('critical')
  })

  it('rejects malformed nested records', () => {
    expect(validateAccount({ schemaVersion: 1, gameDataVersion: 'x', exportedAt: '', echoes: [{ id: 'broken' }], builds: [], teams: [], settings: {} })).toBe(false)
  })

  it('validates versioned rotation presets inside account imports', async () => {
    await ensureSeedData()
    const base = await exportAccount()
    const team = { id:'team', name:'Team', buildIds:[], enemy:{ level:90, resistance:10, damageReduction:0 }, rotationDuration:20, actions:[], rotationPresets:[{
      schemaVersion:1 as const, id:'preset', name:'Preset', duration:20, characters:[], actions:[], source:'user' as const, createdAt:1
    }] }
    expect(validateAccount({ ...base, teams:[team] })).toBe(true)
    expect(validateAccount({ ...base, teams:[{ ...team, rotationPresets:[{ ...team.rotationPresets[0], schemaVersion:2 }] }] })).toBe(false)
  })

  it('requests persistent browser storage when it is not already granted', async () => {
    const persisted = vi.fn().mockResolvedValue(false)
    const persist = vi.fn().mockResolvedValue(true)
    vi.stubGlobal('navigator', { storage: { persisted, persist } })

    await expect(requestPersistentStorage()).resolves.toBe(true)
    expect(persisted).toHaveBeenCalledOnce()
    expect(persist).toHaveBeenCalledOnce()
    vi.unstubAllGlobals()
  })
})
