import { useEffect, useId, useRef, useState } from 'react'
import { liveQuery } from 'dexie'
import {
  ascensionMaterials, materialTotals, progressionPoints, requiredExperience, shellCreditId, summarizeMaterialProgress, toggleUpgradeNode, upgradeMaterials,
  type AscensionPlan, type AscensionSetup, type LevelCosts, type MaterialProgress, type ProgressPoint
} from '../domain/resource-calculator'
import { createLocalId } from '../domain/id'
import { addAscensionPlan, db } from '../storage/database'
import { generatedCharacterSummaries } from '../game-data/character-summaries.generated'
import type { GeneratedCharacterSummary, GeneratedWeaponSummary } from '../game-data/catalog-types.generated'
import { characterResources, resourceItems, weaponLevelExp, weaponResources, type CharacterResources } from '../game-data/resources'
import { generatedWeaponSummaries } from '../game-data/weapon-summaries.generated'
import { ArchiveCharacterCard, ArchiveWeaponCard } from './ArchiveEntryCard'
import { BoundedNumberInput } from './BoundedNumberInput'
import { CharacterCatalogPicker, WeaponCatalogPicker } from './InventoryCatalogPickers'
import { Icon, PageHeader, Panel } from './primitives'
import './resource-calculator.css'

const modes = ['Resonator', 'Weapon'] as const
const formatCount = new Intl.NumberFormat('en')
const expMaterials = {
  Resonator: { id: 43010004, exp: 20000, creditPercent: 35 },
  Weapon: { id: 43020004, exp: 20000, creditPercent: 40 }
}

type PlanChoice = {
  key: string
  name: string
  exp: readonly number[]
  points: readonly ProgressPoint[]
  ascensions: LevelCosts
} & (
  | { mode: 'Resonator'; item: GeneratedCharacterSummary; character: CharacterResources }
  | { mode: 'Weapon'; item: GeneratedWeaponSummary }
)

const resonatorChoices = generatedCharacterSummaries.flatMap((item) => {
  const character = characterResources[item.id]
  if (!character) return []
  const choice = {
    key: 'resonator:' + (item.name.startsWith('Rover:') ? item.name : item.id),
    mode: 'Resonator',
    name: item.name,
    item,
    exp: character.exp.slice(1),
    points: progressionPoints(90, character.ascensions),
    ascensions: character.ascensions,
    character
  } satisfies PlanChoice
  return [{ choice, gender: item.name.startsWith('Rover:') ? item.gender : null }]
})
const weaponChoices = generatedWeaponSummaries.flatMap((item): Extract<PlanChoice, { mode: 'Weapon' }>[] => {
  const ascensions = weaponResources[item.id]
  if (!ascensions) return []
  return [{
    key: 'weapon:' + item.id, mode: 'Weapon', name: item.name,
    item, exp: weaponLevelExp(item.rarity),
    points: progressionPoints(item.rarity <= 2 ? 70 : 90, ascensions), ascensions
  }]
})

function pointLabel({ level, ascended }: ProgressPoint) {
  return 'Lv. ' + level + (ascended ? ' (ascended)' : '')
}

function pointOrder({ level, ascended }: ProgressPoint) {
  return level * 2 + Number(Boolean(ascended))
}

function estimateEntry(choice: PlanChoice, entry: AscensionPlan) {
  const { current, target } = entry
  const from = current.point
  const to = target.point
  const experience = requiredExperience(choice.exp, { from: from.level - 1, to: to.level - 1 })
  const costs = ascensionMaterials(choice.ascensions, from, to)
  const credits = Math.ceil(experience * expMaterials[choice.mode].creditPercent / 100)
  const character = choice.mode === 'Resonator' ? choice.character : undefined

  for (const skill of character?.skills ?? []) {
    costs.push(...upgradeMaterials(skill.costs, { from: current.skillLevels[skill.name] ?? 1, to: target.skillLevels[skill.name] ?? 1 }))
  }
  for (const upgrade of character?.upgrades ?? []) {
    if (target.unlockedUpgrades.includes(upgrade.id) && !current.unlockedUpgrades.includes(upgrade.id)) costs.push(...upgrade.costs)
  }
  costs.push([shellCreditId, credits], [expMaterials[choice.mode].id, experience])
  return materialTotals(costs)
}

type MaterialRow = MaterialProgress & { id: number; name: string; iconSourceUrl?: string }

function itemRow(id: number, progress: MaterialProgress): MaterialRow {
  const item = resourceItems[id]
  return { ...progress, id, name: item?.name ?? 'Item ' + id, iconSourceUrl: item?.iconSourceUrl }
}

function MaterialGroup({ title, rows, onToggle }: { title: string; rows: readonly MaterialRow[]; onToggle: (id: number) => void }) {
  if (!rows.length) return null
  return <section className="resource-summary-group">
    <h3>{title}</h3>
    <div className="resource-material-grid">
      {rows.map(({ id, name, quantity, collected, iconSourceUrl }) => <button type="button" className="panel resource-material-card" key={name}
        aria-pressed={collected === quantity ? true : collected ? 'mixed' : false}
        aria-label={`${name}, ${formatCount.format(collected)} of ${formatCount.format(quantity)} collected`} onClick={() => onToggle(id)}>
        <span className="resource-material-name">{iconSourceUrl ? <img src={iconSourceUrl} alt="" loading="lazy" decoding="async"/> : <Icon name="backpack"/>}{name}</span>
        <strong className="resource-material-count">{formatCount.format(collected)} / {formatCount.format(quantity)}</strong>
      </button>)}
    </div>
  </section>
}

function ResourceTotals({ materials, entryCount, filteredName, clearFilter, toggleMaterial }: {
  materials: ReadonlyMap<number, MaterialProgress>
  entryCount: number
  filteredName?: string
  clearFilter: () => void
  toggleMaterial: (id: number) => void
}) {
  const currency = materials.get(shellCreditId)
  const sourceGroups = new Map<string, MaterialRow[]>()
  for (const [id, progress] of materials) {
    if (id === shellCreditId || modes.some((mode) => expMaterials[mode].id === id)) continue
    const source = resourceItems[id]?.source ?? 'Other materials'
    const rows = sourceGroups.get(source) ?? []
    rows.push(itemRow(id, progress))
    sourceGroups.set(source, rows)
  }
  const expRows = modes.flatMap((mode) => {
    const material = expMaterials[mode]
    const progress = materials.get(material.id)
    if (!progress) return []
    const { quantity, collected } = progress
    const equivalent = itemRow(material.id, {
      quantity: Math.ceil(quantity / material.exp),
      collected: collected === quantity ? Math.ceil(quantity / material.exp) : Math.floor(collected / material.exp)
    })
    return [
      { id: material.id, name: mode + ' EXP', ...progress, iconSourceUrl: equivalent.iconSourceUrl },
      { ...equivalent, name: equivalent.name + ' equivalent' }
    ]
  })
  return <Panel className="resource-totals" id="resource-totals" role="region" tabIndex={0} aria-labelledby="resource-totals-heading">
    <div className="resource-section-heading">
      <h2 id="resource-totals-heading">Total materials</h2>
      {filteredName ? <button type="button" className="secondary" onClick={clearFilter}>Show all plans</button>
        : <span>{entryCount} {entryCount === 1 ? 'card' : 'cards'}</span>}
    </div>
    {filteredName && <p className="resource-note">Showing materials for {filteredName}.</p>}
    {materials.size > 0 ? <>
      <p className="resource-note">Check the in-game item details for material locations.</p>
      {[...sourceGroups].sort(([left], [right]) => left.localeCompare(right)).map(([source, rows]) => {
        // Catalog IDs keep each enemy drop and forgery family together in tier order.
        const sortByFamily = source === 'Enemy drops' || source === 'Forgery Challenges'
        const sortedRows = rows.sort((left, right) => sortByFamily ? left.id - right.id : left.name.localeCompare(right.name))
        return <MaterialGroup key={source} title={source} rows={sortedRows} onToggle={toggleMaterial}/>
      })}
      <MaterialGroup title="Currency" rows={currency ? [itemRow(shellCreditId, currency)] : []} onToggle={toggleMaterial}/>
      <MaterialGroup title="Experience" rows={expRows} onToggle={toggleMaterial}/>
    </> : <p className="resource-note">{entryCount ? 'Your selected upgrades do not require any materials.' : 'Add a card to see the combined cost here.'}</p>}
  </Panel>
}

function ForteSetup({ character, value, minimum, onChange }: {
  character: CharacterResources
  value: AscensionSetup
  minimum?: AscensionSetup
  onChange: (setup: AscensionSetup) => void
}) {
  return <section className="resource-editor-section">
    <h3>Forte tree</h3>
    <p className="resource-note">{minimum
      ? 'Choose your target skills and bonus nodes. Include any required ascensions above.'
      : 'Set your skill levels and select the bonus nodes you have unlocked.'}</p>
    <div className="resource-forte-grid">
      {character.skills.map((skill) => {
        const level = value.skillLevels[skill.name] ?? 1
        const min = minimum?.skillLevels[skill.name] ?? 1
        const max = Math.max(...Object.keys(skill.costs).map(Number))
        const nodes = character.upgrades.filter((node) => node.skill === skill.name).sort((left, right) => right.tier - left.tier)
        const setLevel = (next: number) => onChange({ ...value, skillLevels: { ...value.skillLevels, [skill.name]: next } })
        return <div className="resource-forte-branch" role="group" aria-label={skill.name} key={skill.name}>
          <div className="resource-forte-nodes">
            {nodes.map((node) => {
              const unlocked = value.unlockedUpgrades.includes(node.id)
              const owned = minimum?.unlockedUpgrades.includes(node.id)
              const label = node.name + ' · Tier ' + node.tier
              return <button type="button" key={node.id} className="resource-forte-node" aria-pressed={unlocked}
                aria-label={label + (owned ? ' · Already unlocked' : '')} title={label} disabled={owned}
                onClick={() => onChange({ ...value, unlockedUpgrades: toggleUpgradeNode(character.upgrades, value.unlockedUpgrades, node.id) })}>
                <span>{node.iconSourceUrl ? <img src={node.iconSourceUrl} alt=""/> : <Icon name="plus"/>}</span>
              </button>
            })}
          </div>
          <span className="resource-forte-skill-icon">{skill.iconSourceUrl ? <img src={skill.iconSourceUrl} alt=""/> : <Icon name="build"/>}</span>
          <strong>{skill.name}</strong>
          <div className="resource-skill-stepper">
            <button type="button" className="secondary" aria-label={'Lower ' + skill.name + ' level'} disabled={level <= min} onClick={() => setLevel(level - 1)}>−</button>
            <BoundedNumberInput key={minimum ? 'target' : 'current'} aria-label={skill.name + ' level'} min={min} max={max} step="1"
              value={level} onChange={(next) => { if (Number.isInteger(next)) setLevel(next) }}/>
            <button type="button" className="secondary" aria-label={'Raise ' + skill.name + ' level'} disabled={level >= max} onClick={() => setLevel(level + 1)}>+</button>
          </div>
        </div>
      })}
    </div>
  </section>
}

function UpgradeEditor({ choice, entry, onApply, onClose }: {
  choice: PlanChoice
  entry: AscensionPlan
  onApply: (entry: AscensionPlan) => Promise<boolean>
  onClose: () => void
}) {
  const [step, setStep] = useState<'current' | 'target'>('current')
  const [draft, setDraft] = useState(entry)
  const [saving, setSaving] = useState(false)
  const [saveError, setSaveError] = useState('')
  const editor = useRef<HTMLDialogElement>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const scrollArea = useRef<HTMLDivElement>(null)
  const titleId = useId()
  const isTarget = step === 'target'
  const setup = draft[step]
  const character = choice.mode === 'Resonator' ? choice.character : undefined
  const update = (value: AscensionSetup) => setDraft((previous) => ({ ...previous, [step]: value }))

  useEffect(() => {
    if (editor.current && !editor.current.open) editor.current.showModal()
  }, [])

  useEffect(() => {
    if (scrollArea.current) scrollArea.current.scrollTop = 0
    heading.current?.focus()
  }, [step])

  function next() {
    const { current, target } = draft
    const skillLevels = { ...target.skillLevels }
    for (const skill of character?.skills ?? []) {
      skillLevels[skill.name] = Math.max(current.skillLevels[skill.name] ?? 1, target.skillLevels[skill.name] ?? 1)
    }
    setDraft({ ...draft, target: {
      point: pointOrder(current.point) > pointOrder(target.point) ? current.point : target.point,
      skillLevels,
      unlockedUpgrades: [...new Set([...current.unlockedUpgrades, ...target.unlockedUpgrades])]
    } })
    setStep('target')
  }

  async function apply() {
    setSaving(true)
    setSaveError('')
    try {
      if (await onApply(draft)) editor.current?.close()
      else setSaveError('This character already has a plan.')
    } catch {
      setSaveError('Couldn’t save the plan. Try again.')
    } finally {
      setSaving(false)
    }
  }

  return <dialog className="catalog-picker resource-editor" ref={editor} data-setup={step} aria-labelledby={titleId} onClose={onClose}
    onCancel={(event) => { if (saving) event.preventDefault() }}>
    <header>
      <div>
        <span className="eyebrow">{isTarget ? 'Step 2 of 2' : 'Step 1 of 2'} · {choice.name}</span>
        <h2 ref={heading} tabIndex={-1} id={titleId}>{isTarget ? 'Target setup' : 'Current setup'}</h2>
      </div>
      <button className="close" type="button" aria-label="Cancel upgrade editor" disabled={saving} onClick={() => editor.current?.close()}>×</button>
    </header>
    <div className="resource-editor-body" ref={scrollArea}>
      <div data-live-tutorial-host=""/>
      <section className="resource-editor-section">
        <label className="resource-level-field">{isTarget ? 'Target level' : 'Current level'}
          <select value={pointOrder(setup.point)} onChange={(event) => {
            const point = choice.points.find((option) => pointOrder(option) === Number(event.target.value))
            if (point) update({ ...setup, point })
          }}>
            {choice.points.map((point) => <option key={pointOrder(point)} value={pointOrder(point)}
              disabled={isTarget && pointOrder(point) < pointOrder(draft.current.point)}>{pointLabel(point)}</option>)}
          </select>
        </label>
        <p className="resource-note">{isTarget
          ? 'Choose “ascended” if you want to include the ascension at that level.'
          : 'At a level cap, choose “ascended” if you have already completed that ascension.'}</p>
      </section>
      {character && <ForteSetup character={character} value={setup} minimum={isTarget ? draft.current : undefined} onChange={update}/>}
    </div>
    <footer className="resource-editor-actions">
      {saveError && <p className="resource-note" role="alert">{saveError}</p>}
      {isTarget && <button type="button" className="secondary" disabled={saving} onClick={() => setStep('current')}>Back</button>}
      {isTarget ? <button type="button" className="primary" disabled={saving} onClick={() => void apply()}>{saving ? 'Saving…' : 'Apply plan'}</button>
        : <button type="button" className="primary" onClick={next}>Set target</button>}
    </footer>
  </dialog>
}

function UpgradeCard({ choice, entry, requirements, selected, select, edit, remove }: {
  choice: PlanChoice
  entry: AscensionPlan
  requirements: ReadonlyMap<number, number>
  selected: boolean
  select: () => void
  edit: () => void
  remove: () => void
}) {
  const materialCount = requirements.size - Number(requirements.has(shellCreditId)) - Number(requirements.has(expMaterials[choice.mode].id))
  const filterButton = { 'aria-label': 'Filter materials for ' + choice.name, 'aria-pressed': selected, 'aria-controls': 'resource-totals', onClick: select }
  return <Panel className={'resource-card' + (selected ? ' is-selected' : '')} aria-label={choice.name}>
    {choice.mode === 'Resonator' ? <ArchiveCharacterCard item={choice.item} {...filterButton}/>
      : <ArchiveWeaponCard item={choice.item} {...filterButton}/>}
    <div className="resource-card-body">
      <div className="resource-card-meta">
        <div><strong>{pointLabel(entry.current.point)} → {pointLabel(entry.target.point)}</strong>
          {materialCount > 0 && <span>{materialCount} {materialCount === 1 ? 'material' : 'materials'}</span>}
        </div>
        <div className="resource-card-actions">
          <button type="button" className="wv-icon-action" aria-label={'Edit upgrades for ' + choice.name} aria-haspopup="dialog" title="Edit upgrades" onClick={edit}><Icon name="edit"/></button>
          <button type="button" className="wv-icon-action remove" aria-label={'Remove ' + choice.name} title="Remove plan" onClick={remove}><Icon name="trash"/></button>
        </div>
      </div>
    </div>
  </Panel>
}

export function ResourceCalculatorView({ roverGender }: { roverGender: 'male' | 'female' }) {
  const [entries, setEntries] = useState<AscensionPlan[]>()
  const [filterId, setFilterId] = useState<string | null>(null)
  const [editing, setEditing] = useState<{ choice: PlanChoice; entry: AscensionPlan; isNew: boolean } | null>(null)
  const [picker, setPicker] = useState<'Resonator' | 'Weapon' | null>(null)
  const [storageError, setStorageError] = useState('')
  useEffect(() => {
    const subscription = liveQuery(() => db.ascensionPlans.orderBy('createdAt').toArray()).subscribe({
      next: setEntries,
      error: () => setStorageError('Couldn’t load saved plans.')
    })
    return () => subscription.unsubscribe()
  }, [])
  const characters = resonatorChoices.filter(({ gender }) => !gender || gender === roverGender).map(({ choice }) => choice)
  const savedChoiceKeys = new Set(entries?.map(({ choiceKey }) => choiceKey))
  const availableCharacters = characters.filter(({ key }) => !savedChoiceKeys.has(key))
  const choicesByKey = new Map<string, PlanChoice>([...characters, ...weaponChoices].map((choice) => [choice.key, choice]))
  const cards = (entries ?? []).flatMap((entry) => {
    const choice = choicesByKey.get(entry.choiceKey)
    return choice ? [{ entry, choice, requirements: estimateEntry(choice, entry) }] : []
  })
  const filteredCard = cards.find(({ entry }) => entry.id === filterId)
  const signatureCharacterIds = [
    ...(filteredCard?.choice.mode === 'Resonator' ? [filteredCard.choice.item.id] : []),
    ...cards.flatMap(({ choice }) => choice.mode === 'Resonator' ? [choice.item.id] : [])
  ]
  const shownCards = filteredCard ? [filteredCard] : cards
  const materials = summarizeMaterialProgress(shownCards.map(({ entry, requirements }) => ({ requirements, collectedMaterials: entry.collectedMaterials })))

  async function toggleMaterial(id: number) {
    setStorageError('')
    try {
      await db.transaction('rw', db.ascensionPlans, async () => {
        const saved = await db.ascensionPlans.bulkGet(shownCards.map(({ entry }) => entry.id))
        const affected = saved.flatMap((entry) => {
          if (!entry) return []
          const choice = choicesByKey.get(entry.choiceKey)
          const quantity = choice && estimateEntry(choice, entry).get(id)
          return quantity ? [{ entry, quantity }] : []
        })
        const complete = affected.every(({ entry, quantity }) => (entry.collectedMaterials?.[id] ?? 0) >= quantity)
        await Promise.all(affected.map(({ entry, quantity }) => db.ascensionPlans.update(entry.id, {
          collectedMaterials: { ...entry.collectedMaterials, [id]: complete ? 0 : Math.max(quantity, entry.collectedMaterials?.[id] ?? 0) }
        })))
      })
    } catch {
      setStorageError('Couldn’t save collection progress. Try again.')
    }
  }

  function add(choice: PlanChoice) {
    const character = choice.mode === 'Resonator' ? choice.character : undefined
    const entry: AscensionPlan = {
      id: createLocalId(),
      createdAt: Date.now(),
      choiceKey: choice.key,
      current: { point: choice.points[0], skillLevels: {}, unlockedUpgrades: [] },
      target: {
        point: choice.points[choice.points.length - 1],
        skillLevels: Object.fromEntries((character?.skills ?? []).map(({ name }) => [name, 10])),
        unlockedUpgrades: character?.upgrades.map(({ id }) => id) ?? []
      }
    }
    setPicker(null)
    setEditing({ choice, entry, isNew: true })
  }

  async function remove(id: string) {
    setStorageError('')
    try {
      await db.ascensionPlans.delete(id)
    } catch {
      setStorageError('Couldn’t remove the plan. Try again.')
    }
  }

  return <div className="resource-calculator">
    <PageHeader eyebrow="Upgrade planning" title="Ascension Planner"
      description="Plan Resonator and weapon upgrades and see the combined costs by source."/>
    <div className="resource-workspace">
      <section className="resource-plan" tabIndex={0} aria-labelledby="resource-plan-heading">
        <header className="resource-section-heading">
          <h2 id="resource-plan-heading">Upgrade plan</h2>
          <div className="resource-plan-actions">
            <button type="button" className="primary" aria-haspopup="dialog" disabled={!entries} onClick={() => setPicker('Resonator')}><Icon name="plus"/> Add character</button>
            <button type="button" className="secondary" aria-haspopup="dialog" onClick={() => setPicker('Weapon')}><Icon name="plus"/> Add weapon</button>
          </div>
        </header>
        {storageError && <p className="resource-note" role="alert">{storageError}</p>}
        {cards.length > 0 && <p className="resource-note">Select a card to filter materials. Select a material to mark it as collected.</p>}
        {cards.length ? <div className="resource-card-grid">
          {cards.map(({ entry, choice, requirements }) => <UpgradeCard key={entry.id} entry={entry} choice={choice} requirements={requirements}
            selected={filteredCard?.entry.id === entry.id}
            select={() => setFilterId((current) => current === entry.id ? null : entry.id)}
            edit={() => setEditing({ choice, entry, isNew: false })}
            remove={() => void remove(entry.id)}
          />)}
        </div> : <Panel className="resource-empty"><p>{entries ? 'Add a character or weapon to start your plan.' : storageError ? 'Saved plans are unavailable.' : 'Loading saved plans…'}</p></Panel>}
      </section>
      <ResourceTotals materials={materials} entryCount={shownCards.length} filteredName={filteredCard?.choice.name}
        clearFilter={() => setFilterId(null)} toggleMaterial={(id) => void toggleMaterial(id)}/>
    </div>

    {picker === 'Resonator' && <CharacterCatalogPicker entries={availableCharacters.map(({ item }) => item)} eyebrow="Add to ascension plan"
      onSelect={(id) => { const choice = availableCharacters.find(({ item }) => item.id === id); if (choice) add(choice) }} onClose={() => setPicker(null)}/>}
    {picker === 'Weapon' && <WeaponCatalogPicker entries={weaponChoices.map(({ item }) => item)} signatureCharacterIds={signatureCharacterIds} eyebrow="Add to ascension plan"
      onSelect={(id) => { const choice = choicesByKey.get('weapon:' + id); if (choice) add(choice) }} onClose={() => setPicker(null)}/>}
    {editing && <UpgradeEditor key={editing.entry.id} choice={editing.choice} entry={editing.entry} onClose={() => setEditing(null)}
      onApply={async (entry) => {
        if (editing.isNew) return addAscensionPlan(entry)
        if (!(await db.ascensionPlans.update(entry.id, { current: entry.current, target: entry.target }))) throw new Error('Plan was removed')
        return true
      }}/>}
  </div>
}
