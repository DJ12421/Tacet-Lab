import { useEffect, useId, useRef, useState } from 'react'
import {
  ascensionMaterials, progressionPoints, requiredExperience, shellCreditId, summarizeResourcePlan, toggleUpgradeNode, upgradeMaterials,
  type LevelCosts, type MaterialCost, type ProgressPoint
} from '../domain/resource-calculator'
import { generatedCharacterSummaries } from '../game-data/character-summaries.generated'
import type { GeneratedCharacterSummary, GeneratedWeaponSummary } from '../game-data/catalog-types.generated'
import { characterResources, resourceDataVersion, resourceItems, weaponLevelExp, weaponResources, type CharacterResources } from '../game-data/resources'
import { generatedWeaponSummaries } from '../game-data/weapon-summaries.generated'
import { ArchiveCharacterCard, ArchiveWeaponCard } from './ArchiveEntryCard'
import { BoundedNumberInput } from './BoundedNumberInput'
import { Icon, PageHeader, Panel } from './primitives'
import './resource-calculator.css'

const modes = ['Resonator', 'Weapon'] as const
type Mode = typeof modes[number]
const formatCount = new Intl.NumberFormat('en')
const expMaterials = {
  Resonator: { id: 43010004, exp: 20000, creditPercent: 35 },
  Weapon: { id: 43020004, exp: 20000, creditPercent: 40 }
}

type PlanChoice = {
  key: string
  name: string
  subtitle: string
  rarity: number
  icon?: string
  exp: readonly number[]
  points: readonly ProgressPoint[]
  ascensions: LevelCosts
} & (
  | { mode: 'Resonator'; item: GeneratedCharacterSummary; character: CharacterResources }
  | { mode: 'Weapon'; item: GeneratedWeaponSummary }
)

type UpgradeSetup = {
  point: number
  skillLevels: Partial<Record<string, number>>
  unlockedUpgrades: string[]
}

type PlanEntry = { id: number; choiceKey: string; current: UpgradeSetup; target: UpgradeSetup }

const resonatorChoices = generatedCharacterSummaries.flatMap((item) => {
  const character = characterResources[item.id]
  if (!character) return []
  const choice: PlanChoice = {
    key: 'resonator:' + item.name,
    mode: 'Resonator',
    name: item.name,
    subtitle: item.element + ' · ' + item.weaponType,
    rarity: item.rarity,
    item,
    icon: item.iconSourceUrl,
    exp: character.exp.slice(1),
    points: progressionPoints(90, character.ascensions),
    ascensions: character.ascensions,
    character
  }
  return [{ choice, gender: item.name.startsWith('Rover:') ? item.gender : null }]
})
const weaponChoices = generatedWeaponSummaries.flatMap((item): PlanChoice[] => {
  const ascensions = weaponResources[item.id]
  if (!ascensions) return []
  return [{
    key: 'weapon:' + item.id, mode: 'Weapon', name: item.name, subtitle: item.type, rarity: item.rarity,
    item, icon: item.iconSourceUrl, exp: weaponLevelExp(item.rarity),
    points: progressionPoints(item.rarity <= 2 ? 70 : 90, ascensions), ascensions
  }]
})

function pointLabel({ level, ascended }: ProgressPoint) {
  return 'Lv. ' + level + (ascended ? ' (ascended)' : '')
}

function estimateEntry(choice: PlanChoice, entry: PlanEntry) {
  const { current, target } = entry
  const from = choice.points[current.point]
  const to = choice.points[target.point]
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
  costs.push([shellCreditId, credits])
  return { kind: choice.mode, experience, costs }
}

type MaterialRow = { name: string; quantity: number; iconSourceUrl?: string }

function itemRow(id: number, quantity: number): MaterialRow {
  const item = resourceItems[id]
  return { name: item?.name ?? 'Item ' + id, quantity, iconSourceUrl: item?.iconSourceUrl }
}

function MaterialGroup({ title, rows }: { title: string; rows: readonly MaterialRow[] }) {
  if (!rows.length) return null
  return <section className="resource-summary-group">
    <h3>{title}</h3>
    <dl className="resource-material-grid">
      {rows.map(({ name, quantity, iconSourceUrl }) => <div className="panel resource-material-card" key={name}>
        <dt>{iconSourceUrl ? <img src={iconSourceUrl} alt="" loading="lazy" decoding="async"/> : <Icon name="backpack"/>}{name}</dt>
        <dd>{formatCount.format(quantity)}</dd>
      </div>)}
    </dl>
  </section>
}

function ResourceTotals({ estimates, entryCount }: { estimates: readonly ReturnType<typeof estimateEntry>[]; entryCount: number }) {
  const { materials, experience } = summarizeResourcePlan(estimates)
  const currency = materials.get(shellCreditId)
  const sourceGroups = new Map<string, MaterialRow[]>()
  for (const [id, quantity] of materials) {
    if (id === shellCreditId) continue
    const source = resourceItems[id]?.source ?? 'Other materials'
    const rows = sourceGroups.get(source) ?? []
    rows.push(itemRow(id, quantity))
    sourceGroups.set(source, rows)
  }
  const expRows = modes.flatMap((mode) => {
    const quantity = experience.get(mode)
    if (!quantity) return []
    const material = expMaterials[mode]
    const equivalent = itemRow(material.id, Math.ceil(quantity / material.exp))
    return [
      { name: mode + ' EXP', quantity, iconSourceUrl: equivalent.iconSourceUrl },
      { ...equivalent, name: equivalent.name + ' equivalent' }
    ]
  })
  return <Panel className="resource-totals" aria-labelledby="resource-totals-heading">
    <div className="resource-section-heading">
      <h2 id="resource-totals-heading">Total materials</h2>
      <span>{entryCount} {entryCount === 1 ? 'card' : 'cards'}</span>
    </div>
    {materials.size > 0 || experience.size > 0 ? <>
      {[...sourceGroups].sort(([left], [right]) => left.localeCompare(right)).map(([source, rows]) =>
        <MaterialGroup key={source} title={source} rows={rows.sort((left, right) => left.name.localeCompare(right.name))}/>)}
      <MaterialGroup title="Currency" rows={currency ? [itemRow(shellCreditId, currency)] : []}/>
      <MaterialGroup title="Experience" rows={expRows}/>
      {experience.size > 0 && <p className="resource-note">Premium item equivalents are rounded up. Shell Credit totals use the required EXP before item rounding.</p>}
    </> : <p className="resource-note">{entryCount ? 'Your selected upgrades do not require any materials.' : 'Add a card to see the combined cost here.'}</p>}
  </Panel>
}

function ForteSetup({ character, value, minimum, onChange }: {
  character: CharacterResources
  value: UpgradeSetup
  minimum?: UpgradeSetup
  onChange: (setup: UpgradeSetup) => void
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
  entry: PlanEntry
  onApply: (entry: PlanEntry) => void
  onClose: () => void
}) {
  const [step, setStep] = useState<'current' | 'target'>('current')
  const [draft, setDraft] = useState(entry)
  const editor = useRef<HTMLDialogElement>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const scrollArea = useRef<HTMLDivElement>(null)
  const titleId = useId()
  const isTarget = step === 'target'
  const setup = draft[step]
  const character = choice.mode === 'Resonator' ? choice.character : undefined
  const update = (value: UpgradeSetup) => setDraft((previous) => ({ ...previous, [step]: value }))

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
      point: Math.max(current.point, target.point),
      skillLevels,
      unlockedUpgrades: [...new Set([...current.unlockedUpgrades, ...target.unlockedUpgrades])]
    } })
    setStep('target')
  }

  return <dialog className="catalog-picker resource-editor" ref={editor} aria-labelledby={titleId} onClose={onClose}>
    <header>
      <div>
        <span className="eyebrow">{isTarget ? 'Step 2 of 2' : 'Step 1 of 2'} · {choice.name}</span>
        <h2 ref={heading} tabIndex={-1} id={titleId}>{isTarget ? 'Target setup' : 'Current setup'}</h2>
      </div>
      <button className="close" type="button" aria-label="Cancel upgrade editor" onClick={() => editor.current?.close()}>×</button>
    </header>
    <div className="resource-editor-body" ref={scrollArea}>
      <section className="resource-editor-section">
        <label className="resource-level-field">{isTarget ? 'Target level' : 'Current level'}
          <select value={setup.point} onChange={(event) => update({ ...setup, point: Number(event.target.value) })}>
            {choice.points.map((point, index) => <option key={index} value={index} disabled={isTarget && index < draft.current.point}>{pointLabel(point)}</option>)}
          </select>
        </label>
        <p className="resource-note">{isTarget
          ? 'Choose “ascended” if you want to include the ascension at that level.'
          : 'At a level cap, choose “ascended” if you have already completed that ascension.'}</p>
      </section>
      {character && <ForteSetup character={character} value={setup} minimum={isTarget ? draft.current : undefined} onChange={update}/>}
    </div>
    <footer className="resource-editor-actions">
      {isTarget && <button type="button" className="secondary" onClick={() => setStep('current')}>Back</button>}
      {isTarget ? <button type="button" className="primary" onClick={() => {
        editor.current?.close()
        onApply(draft)
      }}>Apply plan</button> : <button type="button" className="primary" onClick={next}>Set target</button>}
    </footer>
  </dialog>
}

function UpgradeCard({ choice, entry, costs, edit, remove }: {
  choice: PlanChoice
  entry: PlanEntry
  costs: readonly MaterialCost[]
  edit: () => void
  remove: () => void
}) {
  const materialCount = new Set(costs.filter(([id, quantity]) => id !== shellCreditId && quantity > 0).map(([id]) => id)).size
  const editButton = { 'aria-label': 'Edit upgrades for ' + choice.name, 'aria-haspopup': 'dialog' as const, onClick: edit }
  return <Panel className="resource-card" aria-label={choice.name}>
    {choice.mode === 'Resonator' ? <ArchiveCharacterCard item={choice.item} {...editButton}/>
      : <ArchiveWeaponCard item={choice.item} {...editButton}/>}
    <div className="resource-card-body">
      <div className="resource-card-meta">
        <div><strong>{pointLabel(choice.points[entry.current.point])} → {pointLabel(choice.points[entry.target.point])}</strong>
          {materialCount > 0 && <span>{materialCount} {materialCount === 1 ? 'material' : 'materials'}</span>}
        </div>
        <button type="button" className="wv-icon-action remove" aria-label={'Remove ' + choice.name} onClick={remove}><Icon name="trash"/></button>
      </div>
    </div>
  </Panel>
}

export function ResourceCalculatorView({ roverGender }: { roverGender: 'male' | 'female' }) {
  const [entries, setEntries] = useState<PlanEntry[]>([])
  const [editing, setEditing] = useState<{ choice: PlanChoice; entry: PlanEntry } | null>(null)
  const [mode, setMode] = useState<Mode>('Resonator')
  const [query, setQuery] = useState('')
  const nextId = useRef(0)
  const picker = useRef<HTMLDialogElement>(null)
  const pickerSearch = useRef<HTMLInputElement>(null)
  const choices = [
    ...resonatorChoices.filter(({ gender }) => !gender || gender === roverGender).map(({ choice }) => choice),
    ...weaponChoices
  ]
  const choicesByKey = new Map(choices.map((choice) => [choice.key, choice]))
  const search = query.trim().toLowerCase()
  const visibleChoices = choices.filter((choice) => choice.mode === mode && choice.name.toLowerCase().includes(search))
  const cards = entries.flatMap((entry) => {
    const choice = choicesByKey.get(entry.choiceKey)
    return choice ? [{ entry, choice, estimate: estimateEntry(choice, entry) }] : []
  })

  function add(choice: PlanChoice) {
    const character = choice.mode === 'Resonator' ? choice.character : undefined
    const entry: PlanEntry = {
      id: nextId.current++,
      choiceKey: choice.key,
      current: { point: 0, skillLevels: {}, unlockedUpgrades: [] },
      target: {
        point: choice.points.length - 1,
        skillLevels: Object.fromEntries((character?.skills ?? []).map(({ name }) => [name, 10])),
        unlockedUpgrades: character?.upgrades.map(({ id }) => id) ?? []
      }
    }
    picker.current?.close()
    setEditing({ choice, entry })
  }

  function apply(entry: PlanEntry) {
    setEntries((current) => current.some((item) => item.id === entry.id)
      ? current.map((item) => item.id === entry.id ? entry : item)
      : [...current, entry])
  }

  return <div className="resource-calculator">
    <PageHeader eyebrow="Upgrade planning" title="Resource Calculator"
      description="Plan Resonator and weapon upgrades and see the combined costs by source."
      actions={<button type="button" className="primary" aria-haspopup="dialog" onClick={() => {
        setQuery('')
        picker.current?.showModal()
        pickerSearch.current?.focus()
      }}><Icon name="plus"/> Add</button>}/>
    <section className="resource-plan" aria-labelledby="resource-plan-heading">
      <h2 id="resource-plan-heading">Upgrade plan</h2>
      {cards.length > 0 && <p className="resource-note">Select a card to edit its upgrades.</p>}
      {cards.length ? <div className="resource-card-grid">
        {cards.map(({ entry, choice, estimate }) => <UpgradeCard key={entry.id} entry={entry} choice={choice} costs={estimate.costs}
          edit={() => setEditing({ choice, entry })}
          remove={() => setEntries((current) => current.filter((item) => item.id !== entry.id))}
        />)}
      </div> : <Panel className="resource-empty"><p>Add a Resonator or weapon to start your plan.</p></Panel>}
    </section>
    <ResourceTotals entryCount={cards.length} estimates={cards.map(({ estimate }) => estimate)}/>
    <p className="resource-note">Version {resourceDataVersion} catalog. EXP starts at the beginning of the selected current level.</p>

    <dialog className="catalog-picker resource-picker" ref={picker} aria-labelledby="resource-picker-title"
      onClick={(event) => { if (event.target === event.currentTarget) picker.current?.close() }}>
      <header>
        <h2 id="resource-picker-title">Add to upgrade plan</h2>
        <button className="close" type="button" aria-label="Close picker" onClick={() => picker.current?.close()}>×</button>
      </header>
      <div className="catalog-picker-tools">
        <div className="segmented" role="group" aria-label="Upgrade type">
          {modes.map((option) => <button type="button" key={option} className={mode === option ? 'active' : ''}
            aria-pressed={mode === option} onClick={() => { if (mode !== option) { setMode(option); setQuery('') } }}>{option}</button>)}
        </div>
        <label className="search search-field"><Icon name="scan"/>
          <input ref={pickerSearch} aria-label="Search catalog" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={'Search ' + mode.toLowerCase() + 's'}/>
        </label>
      </div>
      <div className="catalog-picker-grid">
        {visibleChoices.map((choice) => <button className={`catalog-choice ${choice.mode === 'Resonator' ? 'character-choice' : 'weapon-choice'} rarity-${choice.rarity}`} type="button" key={choice.key} onClick={() => add(choice)}>
          <img src={choice.icon} alt="" loading="lazy" decoding="async"/>
          <span><strong>{choice.name}</strong><small>{choice.subtitle}</small><b>{'★'.repeat(choice.rarity)}</b></span>
        </button>)}
        {!visibleChoices.length && <p className="resource-note">No matches.</p>}
      </div>
    </dialog>
    {editing && <UpgradeEditor key={editing.entry.id} {...editing} onApply={apply} onClose={() => setEditing(null)}/>}
  </div>
}
