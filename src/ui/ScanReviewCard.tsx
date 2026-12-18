import { useCallback, useMemo, useRef, useState } from 'react'
import { EchoRange } from './EchoRange'
import { isSignatureWeapon, prioritizeSignatureWeapons } from '../game-data/signature-weapons'
import { generatedCharacterSummaries as characterCatalog } from '../game-data/character-summaries.generated'
import { statLabels } from '../game-data/core'
import { echoCatalog } from '../game-data/echoes'
import { generatedWeaponSummaries as weaponCatalog } from '../game-data/weapon-summaries.generated'
import { candidateErrors } from '../scanner/parser'
import type { Echo, ScanCandidate, StatKey } from '../domain/types'
import { tunableRolls } from '../game-data/tunable-rolls'
import { fixedSecondaryMainStat, mainStatKeysByCost, maxLevelByRarity, maxSubStatsForLevel, normalizeEchoMainStat } from '../game-data/echo-main-stats'
import { Confidence, formatStat, Icon, Panel } from './components'
import { SonataPicker } from './SonataPicker'
import type { DiagnosticScanCandidate, ScanEvidence } from '../scanner/types'
import { actionableEvidenceWarning } from '../scanner/review-images'
import { useDismissableLayer } from './useDismissableLayer'
import { availableSubstatKeys } from '../domain/echo-substats'
import { buildCardFormat, type BuildCardFormatId } from '../scanner/build-card-formats'
import { BoundedNumberInput } from './BoundedNumberInput'

const subStatKeys = Object.keys(tunableRolls) as StatKey[]
const manualSubStatDefaults: StatKey[] = ['critRate', 'critDamage', 'atkPercent', 'liberationDamage', 'atk']
const levelStops = [0, 5, 10, 15, 20, 25]

function evidenceText(evidence: ScanEvidence) {
  const parsed = evidence.parsedValue
  return evidence.rawOcr.trim() || (typeof parsed === 'string' || typeof parsed === 'number' ? String(parsed) : '') || 'Visual classifier'
}

function EchoPicker({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const ref = useRef<HTMLDivElement>(null)
  const close = useCallback(() => setOpen(false), [])
  const selected = echoCatalog.find((entry) => entry.name === value)
  const options = useMemo(() => echoCatalog.filter((entry) => `${entry.name} ${entry.cost} ${entry.sonatas.join(' ')}`.toLowerCase().includes(query.toLowerCase())), [query])
  useDismissableLayer(open, ref, close)
  return <div className="echo-search-picker scan-echo-picker" ref={ref}>
    <button type="button" className="echo-search-trigger" aria-label={`Name ${value}`} aria-expanded={open} onClick={() => { setOpen((current) => !current); setQuery('') }}>{selected?.iconSourceUrl ? <img src={selected.iconSourceUrl} alt=""/> : <span>◇</span>}<b>{value}</b><i>⌄</i></button>
    {open && <div className="echo-search-menu"><span className="search-field"><Icon name="scan"/><input data-search="" autoFocus aria-label="Filter Echo names" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Filter Echoes by name, cost, or Sonata..."/><kbd>Ctrl K</kbd></span><div>{options.map((entry) => <button type="button" className={entry.name === value ? 'active' : ''} key={entry.id ?? entry.name} onClick={() => { onChange(entry.name); setOpen(false) }}>{entry.iconSourceUrl ? <img src={entry.iconSourceUrl} alt=""/> : <span>◇</span>}<b>{entry.name}</b><small>{entry.cost} cost · {entry.sonatas.join(' / ')}</small></button>)}</div></div>}
  </div>
}

function CharacterPicker({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const ref = useRef<HTMLDivElement>(null)
  const close = useCallback(() => setOpen(false), [])
  const selected = characterCatalog.find((entry) => entry.name === value)
  const options = useMemo(() => characterCatalog
    .filter((entry, index, entries) => entries.findIndex((candidate) => candidate.name === entry.name) === index)
    .filter((entry) => `${entry.name} ${entry.element} ${entry.weaponType}`.toLowerCase().includes(query.toLowerCase())), [query])
  useDismissableLayer(open, ref, close)
  return <div className="echo-search-picker scan-character-picker" ref={ref}>
    <button type="button" className="echo-search-trigger" aria-label={`Equipped by ${value || 'Unassigned'}`} aria-expanded={open} onClick={() => { setOpen((current) => !current); setQuery('') }}>{selected ? <img src={selected.iconSourceUrl} alt=""/> : <span>—</span>}<b>{value || 'Unassigned'}</b><i>⌄</i></button>
    {open && <div className="echo-search-menu"><span className="search-field"><Icon name="scan"/><input data-search="" autoFocus aria-label="Filter characters" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Filter characters..."/><kbd>Ctrl K</kbd></span><div><button type="button" className={!value ? 'active' : ''} onClick={() => { onChange(''); setOpen(false) }}><span>—</span><b>Unassigned</b><small>No character</small></button>{options.map((entry) => <button type="button" className={entry.name === value ? 'active' : ''} key={entry.name} onClick={() => { onChange(entry.name); setOpen(false) }}><img src={entry.iconSourceUrl} alt=""/><b>{entry.name}</b><small>{entry.element} · {entry.weaponType}</small></button>)}</div></div>}
  </div>
}

export function ScanReviewCard({ candidate, reviewSection = 'echo', onReviewSectionChange, onChange, onDiscard, onSave, selected, onSelect, onRerunField, onCopyDiagnostic }: {
  candidate: DiagnosticScanCandidate
  reviewSection?: 'character' | 'weapon' | 'echo'
  onReviewSectionChange?: (section: 'character' | 'weapon' | 'echo') => void
  onChange: (candidate: DiagnosticScanCandidate) => void
  onDiscard: () => void
  onSave: () => void
  selected?: boolean
  onSelect?: (selected: boolean) => void
  onRerunField?: (regionId: string) => void
  onCopyDiagnostic?: (includeImages: boolean) => void
}) {
  const signatureCharacterIds = candidate.buildCard?.characterCatalogId ? [candidate.buildCard.characterCatalogId] : []
  const errors = candidateErrors(candidate)
  const selectedEcho = echoCatalog.find((entry) => entry.name === candidate.fields.name.value)
  const rarityOptions = selectedEcho?.rarities?.filter((value): value is Echo['rarity'] => [2, 3, 4, 5].includes(value)) ?? [2, 3, 4, 5] as Echo['rarity'][]
  const maxLevel = maxLevelByRarity[candidate.fields.rarity.value]
  const maxSubStats = maxSubStatsForLevel(candidate.fields.level.value)
  const secondary = fixedSecondaryMainStat({ cost: candidate.fields.cost.value, rarity: candidate.fields.rarity.value, level: candidate.fields.level.value })
  const updateFields = (fields: Partial<ScanCandidate['fields']>) => onChange({ ...candidate, fields: { ...candidate.fields, ...fields } })
  const updateBuildCard = (patch: Partial<NonNullable<ScanCandidate['buildCard']>>) => {
    if (candidate.buildCard) onChange({ ...candidate, buildCard: { ...candidate.buildCard, ...patch } })
  }
  const normalizedMain = (cost: Echo['cost'], rarity: Echo['rarity'], level: number, key = candidate.fields.mainStat.value.key) => normalizeEchoMainStat({ cost, rarity, level, mainStat: { key, value: candidate.fields.mainStat.value.value } })
  const selectEcho = (name: string) => {
    const entry = echoCatalog.find((item) => item.name === name)
    if (!entry) return
    const sonata = entry.sonatas.includes(candidate.fields.sonata.value) ? candidate.fields.sonata.value : entry.sonatas[0] ?? candidate.fields.sonata.value
    const supportedRarities = entry.rarities?.filter((value): value is Echo['rarity'] => [2, 3, 4, 5].includes(value)) ?? [2, 3, 4, 5] as Echo['rarity'][]
    const rarity = supportedRarities.includes(candidate.fields.rarity.value) ? candidate.fields.rarity.value : Math.max(...supportedRarities) as Echo['rarity']
    const level = Math.min(candidate.fields.level.value, maxLevelByRarity[rarity])
    updateFields({
      name: { value: name, confidence: 1 },
      cost: { value: entry.cost, confidence: 1 },
      rarity: { value: rarity, confidence: 1 },
      level: { value: level, confidence: 1 },
      sonata: { value: sonata, confidence: 1 },
      mainStat: { value: normalizedMain(entry.cost, rarity, level), confidence: 1 },
      subStats: candidate.fields.subStats.slice(0, maxSubStatsForLevel(level))
    })
  }
  const setRarity = (rarity: Echo['rarity']) => {
    const level = Math.min(candidate.fields.level.value, maxLevelByRarity[rarity])
    updateFields({ rarity: { value: rarity, confidence: 1 }, level: { value: level, confidence: 1 }, mainStat: { value: normalizedMain(candidate.fields.cost.value, rarity, level), confidence: 1 }, subStats: candidate.fields.subStats.slice(0, maxSubStatsForLevel(level)) })
  }
  const setLevel = (level: number) => updateFields({ level: { value: level, confidence: 1 }, mainStat: { value: normalizedMain(candidate.fields.cost.value, candidate.fields.rarity.value, level), confidence: 1 }, subStats: candidate.fields.subStats.slice(0, maxSubStatsForLevel(level)) })
  const setMainStat = (key: StatKey) => updateFields({ mainStat: { value: normalizedMain(candidate.fields.cost.value, candidate.fields.rarity.value, candidate.fields.level.value, key), confidence: 1 } })
  const setSubStat = (index: number, key: StatKey, rollIndex?: number) => updateFields({ subStats: candidate.fields.subStats.map((field, fieldIndex) => {
    if (fieldIndex !== index) return field
    const rolls = tunableRolls[key] ?? []
    const currentIndex = rolls.findIndex((roll) => Math.abs(roll.value - field.value.value) < .001)
    return { value: { key, value: rolls[Math.max(0, rollIndex ?? currentIndex)]?.value ?? 0 }, confidence: 1 }
  }) })
  const setState = (field: 'locked' | 'excluded', value: boolean) => updateFields({ [field]: { value, confidence: 1 }, ...(value ? { [field === 'locked' ? 'excluded' : 'locked']: { value: false, confidence: 1 } } : {}) })
  const lowConfidenceCount = Object.values(candidate.evidence ?? {}).filter((entry) => actionableEvidenceWarning(candidate, entry)).length
  const lowConfidence = lowConfidenceCount > 0
  const hasImageEvidence = Boolean(candidate.imageDataUrl || candidate.buildCard?.sourceImageDataUrl || Object.values(candidate.evidence ?? {}).some((entry) => entry.originalCrop || entry.processedCrop))
  const [evidenceOpen, setEvidenceOpen] = useState(false)
  const sonataMissing = !candidate.fields.sonata.value.trim() || candidate.fields.sonata.value === 'Unknown Sonata'
  const sonataMismatch = Boolean(selectedEcho && !sonataMissing && !selectedEcho.sonatas.includes(candidate.fields.sonata.value))

  return <Panel className={`review-card ${candidate.buildCard ? 'build-card-review ' : ''}${errors.length === 0 && !lowConfidence && !evidenceOpen ? 'valid-compact' : ''}`}>
    <div className="review-topbar">
      <div>{onSelect && <label className="review-select"><input type="checkbox" checked={Boolean(candidate.selected)} onChange={(event) => onSelect(event.target.checked)}/>Select</label>}<button className="text-button" type="button" onClick={() => setEvidenceOpen((open) => !open)}>{evidenceOpen ? 'Hide field evidence' : 'Show field evidence'}</button></div>
      <div className="review-actions"><button className="review-discard" onClick={onDiscard}>Discard</button><button className="primary" disabled={errors.length > 0} onClick={onSave}>Approve & save</button></div>
    </div>
    <section className={`review-attention ${errors.length ? 'needs-attention' : 'is-ready'}`}>
      <div><strong>{errors.length ? `${errors.length} required ${errors.length === 1 ? 'fix' : 'fixes'}` : 'Required fields are ready'}</strong><small>{errors.length ? 'Resolve these before this Echo can be saved.' : hasImageEvidence ? 'Review the values below, then approve when they match the image.' : 'Review the recognized values below before approving.'}</small></div>
      {errors.length > 0 && <ul>{errors.map((message) => <li key={message}>{message}</li>)}</ul>}
      {lowConfidenceCount > 0 && <button type="button" className="text-button" onClick={() => setEvidenceOpen(true)}>{lowConfidenceCount} low-confidence {lowConfidenceCount === 1 ? 'field' : 'fields'} — inspect evidence</button>}
    </section>
    <div className="review-fields">
      {candidate.buildCard && <section className="scan-build-card-summary">
        <header><div><span className="eyebrow">{buildCardFormat((candidate.buildCard.formatId ?? 'landscape-card') as BuildCardFormatId).label} build card</span><h3>{reviewSection === 'character' ? 'Character details' : reviewSection === 'weapon' ? 'Weapon details' : 'Echo details'}</h3></div>{candidate.buildCard.sourceImageDataUrl && <img src={candidate.buildCard.sourceImageDataUrl} alt="Scanned build card"/>}</header>
        <div className="scan-build-card-tabs" role="group" aria-label="Review build card fields">{(['character', 'weapon', 'echo'] as const).map((section) => <button type="button" key={section} className={reviewSection === section ? 'active' : ''} aria-pressed={reviewSection === section} onClick={() => onReviewSectionChange?.(section)}>{section === 'echo' ? candidate.fields.name.value : section === 'character' ? 'Character' : 'Weapon'}</button>)}</div>
        {reviewSection === 'character' && <div className="scan-build-card-fields">
          <label>Character <Confidence value={candidate.buildCard.character.confidence}/><select value={candidate.buildCard.characterCatalogId ?? ''} onChange={(event) => { const entry = characterCatalog.find((item) => item.id === event.target.value); if (entry) updateBuildCard({ characterCatalogId: entry.id, character: { value: entry.name, confidence: 1 } }) }}><option value="">Choose character</option>{characterCatalog.map((entry) => <option value={entry.id} key={entry.id}>{entry.name}</option>)}</select></label>
          <label>Character level <Confidence value={candidate.buildCard.characterLevel.confidence}/><BoundedNumberInput min={1} max={90} value={candidate.buildCard.characterLevel.value} onChange={(value) => updateBuildCard({ characterLevel: { value, confidence: 1 } })}/></label>
          <label>Sequence <Confidence value={candidate.buildCard.sequence.confidence}/><select value={candidate.buildCard.sequence.value} onChange={(event) => updateBuildCard({ sequence: { value: Number(event.target.value), confidence: 1 } })}>{[0, 1, 2, 3, 4, 5, 6].map((value) => <option value={value} key={value}>S{value}</option>)}</select></label>
        </div>}
        {reviewSection === 'weapon' && <div className="scan-build-card-fields">
          <label>Weapon <Confidence value={candidate.buildCard.weapon.confidence}/><select value={candidate.buildCard.weaponCatalogId ?? ''} onChange={(event) => { const entry = weaponCatalog.find((item) => item.id === event.target.value); if (entry) updateBuildCard({ weaponCatalogId: entry.id, weapon: { value: entry.name, confidence: 1 } }) }}><option value="">Choose weapon</option>{prioritizeSignatureWeapons(weaponCatalog, signatureCharacterIds, (weapon) => weapon.id).map((entry) => <option value={entry.id} key={entry.id}>{entry.name}{isSignatureWeapon(entry.id, signatureCharacterIds) ? ' (Signature)' : ''}</option>)}</select></label>
          <label>Weapon level <Confidence value={candidate.buildCard.weaponLevel.confidence}/><BoundedNumberInput min={1} max={90} value={candidate.buildCard.weaponLevel.value} onChange={(value) => updateBuildCard({ weaponLevel: { value, confidence: 1 } })}/></label>
          <label>Weapon rank <Confidence value={candidate.buildCard.weaponRank.confidence}/><select value={candidate.buildCard.weaponRank.value} onChange={(event) => updateBuildCard({ weaponRank: { value: Number(event.target.value), confidence: 1 } })}>{[1, 2, 3, 4, 5].map((value) => <option value={value} key={value}>R{value}</option>)}</select></label>
        </div>}
        {reviewSection === 'character' && <div className="scan-build-card-skills"><span>Skills</span>{['Normal', 'Skill', 'Forte', 'Liberation', 'Intro'].map((label, index) => <label key={label}>{label}<Confidence value={candidate.buildCard!.skillLevels[index]?.confidence ?? 0}/><BoundedNumberInput min={1} max={10} value={candidate.buildCard!.skillLevels[index]?.value ?? 1} onChange={(value) => updateBuildCard({ skillLevels: candidate.buildCard!.skillLevels.map((field, fieldIndex) => fieldIndex === index ? { value, confidence: 1 } : field) })}/></label>)}</div>}
      </section>}
      {(!candidate.buildCard || reviewSection === 'echo') && <>
      <label className="scan-name-field">Name <Confidence value={candidate.fields.name.confidence}/><EchoPicker value={candidate.fields.name.value} onChange={selectEcho}/></label>
      <label className={sonataMissing || sonataMismatch ? 'field-needs-attention' : ''}>Sonata {(sonataMissing || sonataMismatch) && <b className="required-field-badge">{sonataMismatch ? 'Mismatch' : 'Required'}</b>}<Confidence value={candidate.fields.sonata.confidence}/><SonataPicker id={`sonata-options-${candidate.id}`} value={candidate.fields.sonata.value} allowedNames={selectedEcho?.sonatas} onChange={(value) => updateFields({ sonata: { value, confidence: 1 } })}/></label>
      <label>Rarity <Confidence value={candidate.fields.rarity.confidence}/><select value={candidate.fields.rarity.value} onChange={(event) => setRarity(Number(event.target.value) as Echo['rarity'])}>{rarityOptions.map((value) => <option key={value} value={value}>{value} star</option>)}</select></label>
      <label>Cost <Confidence value={candidate.fields.cost.confidence}/><div className="scan-readonly-field"><b>{candidate.fields.cost.value}</b><small>From Echo catalog</small></div></label>
      <label>Equipped by <Confidence value={candidate.fields.equippedBy.confidence}/><CharacterPicker value={candidate.fields.equippedBy.value} onChange={(value) => updateFields({ equippedBy: { value, confidence: 1 } })}/></label>
      <div className="echo-level-editor scan-level-editor"><div className="echo-level-heading">Level <Confidence value={candidate.fields.level.confidence}/><strong>+{candidate.fields.level.value}</strong></div>
        <EchoRange label="Level" max={maxLevel} value={candidate.fields.level.value}
          stops={levelStops.filter((level) => level <= maxLevel).map((level) => ({ value: level, label: '+' + level }))}
          onChange={setLevel}/>
      </div>
      <div className="echo-state-review"><span>In-game state</span><label><input type="checkbox" checked={candidate.fields.locked.value} onChange={(event) => setState('locked', event.target.checked)}/>Locked <Confidence value={candidate.fields.locked.confidence}/></label><label><input type="checkbox" checked={candidate.fields.excluded.value} onChange={(event) => setState('excluded', event.target.checked)}/>Discarded <Confidence value={candidate.fields.excluded.confidence}/></label><small>Read independently from the C lock and Z discard icons. Confidence now reflects the captured icon pixels.</small></div>
      <div className="echo-main-stat-group scan-main-stat-group">
        <div className="echo-stat-line main"><span>Primary <Confidence value={candidate.fields.mainStat.confidence}/></span><select value={candidate.fields.mainStat.value.key} onChange={(event) => setMainStat(event.target.value as StatKey)}>{mainStatKeysByCost[candidate.fields.cost.value].map((key) => <option key={key} value={key}>{statLabels[key]}</option>)}</select><div className="echo-fixed-stat"><span>Level value</span><strong>{formatStat(candidate.fields.mainStat.value.key, candidate.fields.mainStat.value.value)}</strong></div></div>
        <div className="echo-stat-line secondary-main"><span>Secondary</span><div className="echo-readonly-name">{statLabels[secondary.key]}</div><div className="echo-fixed-stat"><span>Fixed value</span><strong>{formatStat(secondary.key, secondary.value)}</strong></div></div>
      </div>
      <div className="echo-editor-substats scan-substats"><header><div><span className="eyebrow">Fixed roll values</span><h3>Substats</h3></div><b>{candidate.fields.subStats.length}/{maxSubStats}</b></header>{candidate.fields.subStats.map((field, index) => { const rolls = tunableRolls[field.value.key] ?? []; const rollIndex = Math.max(0, rolls.findIndex((roll) => Math.abs(roll.value - field.value.value) < .001)); const keys = availableSubstatKeys(subStatKeys, candidate.fields.subStats.map((entry) => entry.value), index); return <div className="echo-substat-row" key={`${candidate.id}-${index}`}><div className="echo-stat-line"><span>#{index + 1} <Confidence value={field.confidence}/></span><select value={field.value.key} onChange={(event) => setSubStat(index, event.target.value as StatKey, 0)}>{keys.map((key) => <option key={key} value={key}>{statLabels[key]}</option>)}</select><strong>{formatStat(field.value.key, rolls[rollIndex]?.value ?? field.value.value)}</strong><button type="button" className="text-button" onClick={() => updateFields({ subStats: candidate.fields.subStats.filter((_, fieldIndex) => fieldIndex !== index) })}>Remove</button></div><div className="echo-roll-slider"><EchoRange label={`Substat ${index + 1} roll`} max={Math.max(0, rolls.length - 1)} value={rollIndex}
        stops={rolls.map((roll, point) => ({ value: point, label: roll.value }))} clickStops={false}
        onChange={(point) => setSubStat(index, field.value.key, point)}/></div></div> })}{(() => { const keys = availableSubstatKeys(subStatKeys, candidate.fields.subStats.map((entry) => entry.value)); const key = candidate.source === 'manual' ? manualSubStatDefaults.find((preferred) => keys.includes(preferred)) ?? keys[0] : keys[0]; return <button type="button" className="secondary add-substat" disabled={candidate.fields.subStats.length >= maxSubStats || !key} onClick={() => key && updateFields({ subStats: [...candidate.fields.subStats, { value: { key, value: tunableRolls[key]?.[0].value ?? 0 }, confidence: 1 }] })}>+ Add substat</button> })()}</div>
      {candidate.duplicateOf && <div className="notice warning">Possible duplicate. Saving creates a separate inventory item.</div>}
      {errors.length > 0 && <div className="notice error">{errors.join(' ')}</div>}
      </>}
      {evidenceOpen && candidate.evidence && <div className="scan-evidence-drawer"><header><div><span className="eyebrow">Local diagnostics</span><h3>Field evidence</h3></div><div>{onCopyDiagnostic && <><button type="button" className="text-button" onClick={() => onCopyDiagnostic(false)}>Copy report</button>{hasImageEvidence && <button type="button" className="text-button" onClick={() => onCopyDiagnostic(true)}>Copy with images</button>}</>}</div></header>{!hasImageEvidence && <small>Image evidence was released to save memory.</small>}<div className="scan-evidence-grid">{Object.values(candidate.evidence).map((evidence) => <article className={evidence.validation.valid ? '' : 'invalid'} key={evidence.region.id}><header><b>{evidence.region.label}</b><span>{Math.round(evidence.confidence * 100)}%</span></header>{(evidence.originalCrop || evidence.processedCrop) && <div>{evidence.originalCrop && <figure><img src={evidence.originalCrop} alt={`${evidence.region.label} original crop`}/><figcaption>Original</figcaption></figure>}{evidence.processedCrop && <figure><img src={evidence.processedCrop} alt={`${evidence.region.label} processed crop`}/><figcaption>{evidence.preprocessing}</figcaption></figure>}</div>}<code>{evidenceText(evidence)}</code><small>{evidence.workerId} · {Math.round(evidence.processingMs)} ms</small>{evidence.validation.messages.map((message) => <p key={message}>{message}</p>)}{onRerunField && !candidate.buildCard && candidate.imageDataUrl && <footer><button type="button" className="text-button" onClick={() => onRerunField(evidence.region.id)}>Re-run field</button></footer>}</article>)}</div></div>}
    </div>
  </Panel>
}
