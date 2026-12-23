import { useEffect, useState, type ReactNode } from 'react'
import { isSignatureWeapon, prioritizeSignatureWeapons } from '../game-data/signature-weapons'
import { createPortal } from 'react-dom'
import type { GeneratedCharacterSummary, GeneratedWeaponSummary } from '../game-data/catalog-types.generated'
import { generatedCharacterSummaries } from '../game-data/character-summaries.generated'
import { generatedWeaponSummaries } from '../game-data/weapon-summaries.generated'
import { ElementFilterIcon, FilterChips, Icon } from './components'
import { statIconSource, weaponStatIconSource } from './stat-icons'
import { weaponTypeIconSource } from './weapon-type-icons'

const elements = [...new Set(generatedCharacterSummaries.map((item) => item.element))]
const weaponTypes = [...new Set(generatedWeaponSummaries.map((item) => item.type))]
const characterRarities = [5, 4]
const weaponRarities = [5, 4, 3, 2, 1]
const secondaryStats = ['Crit. Rate', 'Crit. DMG', 'ATK', 'DEF', 'HP', 'Energy Regen'].filter((stat) => generatedWeaponSummaries.some((item) => item.secondaryStat === stat))

export function Picker({ title, query, setQuery, filters, children, onClose, weapon = false, eyebrow, feedback, closeDisabled = false }: {
  title: string; query: string; setQuery: (value: string) => void; filters?: ReactNode
  children: ReactNode; onClose: () => void; weapon?: boolean; eyebrow?: string; feedback?: ReactNode; closeDisabled?: boolean
}) {
  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose() }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [onClose])
  return createPortal(<div className={'catalog-picker-backdrop' + (weapon ? '' : ' character-catalog-picker-backdrop')}
    onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
    <section className={'catalog-picker ' + (weapon ? 'weapon-catalog-picker' : 'character-catalog-picker')} role="dialog" aria-modal="true" aria-label={title}>
      <header>{eyebrow ? <div><span className="eyebrow">{eyebrow}</span><h2>{title}</h2></div> : <h2>{title}</h2>}
        <button type="button" className="close" aria-label={weapon ? 'Close' : 'Close character picker'} disabled={closeDisabled} onClick={onClose}>×</button>
      </header>
      <div className="catalog-picker-tools">
        <div data-live-tutorial-host=""/>
        <label className="search search-field"><Icon name="scan"/>
          <input data-search="" autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder={weapon ? 'Search weapons...' : 'Search by name...'}/><kbd>Ctrl K</kbd>
        </label>
        {filters}
        {feedback}
      </div>
      <div className="catalog-picker-grid">{children}</div>
    </section>
  </div>, document.body)
}

type CatalogPickerProps<Item> = { entries: readonly Item[]; onSelect: (id: string) => void; onClose: () => void; eyebrow?: string }

export function CharacterCatalogPicker({ entries, onSelect, onClose, eyebrow, selectionPending = false, selectionError }: CatalogPickerProps<GeneratedCharacterSummary> & { selectionPending?: boolean; selectionError?: string }) {
  const [query, setQuery] = useState('')
  const [selectedElements, setElements] = useState(elements)
  const [types, setTypes] = useState(weaponTypes)
  const [rarities, setRarities] = useState(characterRarities)
  const search = query.toLowerCase()
  const visible = entries.filter((item) => selectedElements.includes(item.element) && types.includes(item.weaponType)
    && rarities.includes(item.rarity) && [item.name, item.element, item.weaponType].join(' ').toLowerCase().includes(search))
  return <Picker title="Choose a character" closeDisabled={selectionPending} feedback={selectionError ? <div className="notice error" role="alert">{selectionError}</div> : selectionPending ? <div className="notice" role="status">Adding character…</div> : undefined} eyebrow={eyebrow} query={query} setQuery={setQuery} onClose={onClose} filters={<div className="catalog-picker-filters">
    <FilterChips label="Element" values={elements} selected={selectedElements} onChange={setElements} renderValue={(value) => <ElementFilterIcon element={value}/>}/>
    <FilterChips label="Weapon type" values={weaponTypes} selected={types} onChange={setTypes} renderValue={(value) => <img className="weapon-type-filter-icon" src={weaponTypeIconSource(value)} alt={value} title={value}/>}/>
    <FilterChips label="Rarity" values={characterRarities} selected={rarities} onChange={setRarities} renderValue={(value) => value + ' ★'}/>
  </div>}>
    {visible.map((item) => <button type="button" className={'catalog-choice character-choice rarity-' + item.rarity} key={item.id} disabled={selectionPending} onClick={() => onSelect(item.id)}>
      <img src={item.iconSourceUrl} alt=""/><span><strong>{item.name}</strong><small>{item.element} · {item.weaponType}</small><span className={item.rarity === 4 ? 'rarity-stars four-star' : 'rarity-stars'}>{'★'.repeat(item.rarity)}</span></span>
    </button>)}
    {!visible.length && <p>No characters match these filters.</p>}
  </Picker>
}

export function WeaponCatalogPicker({ entries, onSelect, onClose, signatureCharacterIds = [], eyebrow = 'Add to local inventory' }: CatalogPickerProps<GeneratedWeaponSummary> & { signatureCharacterIds?: readonly string[] }) {
  const [query, setQuery] = useState('')
  const [types, setTypes] = useState(weaponTypes)
  const [stats, setStats] = useState(secondaryStats)
  const [rarities, setRarities] = useState(weaponRarities)
  const search = query.trim().toLowerCase()
  const matchingWeapons = entries.filter((item) => types.includes(item.type) && rarities.includes(item.rarity)
    && stats.includes(item.secondaryStat) && item.name.toLowerCase().includes(search))
    .sort((left, right) => right.rarity - left.rarity || left.name.localeCompare(right.name))
  const visible = prioritizeSignatureWeapons(matchingWeapons, signatureCharacterIds, (weapon) => weapon.id)
  return <Picker title="Choose a weapon" weapon eyebrow={eyebrow} query={query} setQuery={setQuery} onClose={onClose} filters={<div className="catalog-picker-filters">
    <FilterChips label="Type" hideLabel values={weaponTypes} selected={types} onChange={setTypes} renderValue={(value) => <img className="weapon-type-filter-icon" src={weaponTypeIconSource(value)} alt={value} title={value}/>}/>
    <FilterChips label="Secondary stat" hideLabel values={secondaryStats} selected={stats} onChange={setStats}/>
    <FilterChips label="Rarity" hideLabel values={weaponRarities} selected={rarities} onChange={setRarities} renderValue={(value) => value + ' ★'}/>
  </div>}>
    {visible.map((item) => <button type="button" className={'catalog-choice weapon-choice rarity-' + item.rarity} key={item.id} onClick={() => onSelect(item.id)}>
      <img src={item.iconSourceUrl} alt=""/><span><strong>{item.name}</strong><small>{item.type} · {'★'.repeat(item.rarity)}</small>
        {isSignatureWeapon(item.id, signatureCharacterIds) && <span className="weapon-signature-chip">Signature</span>}
        <span className="picker-weapon-stats"><b><img className="weapon-stat-icon" src={statIconSource('atk')} alt="" aria-hidden="true"/>ATK {item.baseAtk}</b>
          <b><img className="weapon-stat-icon" src={weaponStatIconSource(item.secondaryStat)} alt="" aria-hidden="true"/>{item.secondaryStat} {item.secondaryStatValue}</b></span>
      </span>
    </button>)}
    {!visible.length && <p>No weapons match these filters.</p>}
  </Picker>
}
