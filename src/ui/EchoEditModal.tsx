import { useCallback, useMemo, useRef, useState } from 'react'
import { EchoRange } from './EchoRange'
import { createPortal } from 'react-dom'
import { statLabels } from '../game-data/core'
import { echoCatalog } from '../game-data/echoes'
import { generatedSonataCatalog, generatedSonataIconSources } from '../game-data/sonatas.generated'
import { effectiveSubStats, fixedSecondaryMainStat, mainStatError, mainStatKeysByCost, maxLevelByRarity, maxSubStatsForLevel, normalizeEchoMainStat } from '../game-data/echo-main-stats'
import { tunableRolls } from '../game-data/tunable-rolls'
import { echoRollRating } from '../domain/echo-grade'
import type { Echo, StatKey } from '../domain/types'
import { EchoMiniCard, formatStat, Icon, Panel } from './components'
import { statIconSource } from './stat-icons'
import { useDismissableLayer } from './useDismissableLayer'
import { availableSubstatKeys, duplicateSubstatKeys } from '../domain/echo-substats'
import { confirmDiscardChanges, useUnsavedChanges } from './useUnsavedChanges'

const sonataOptions = generatedSonataCatalog.map(({ name }) => ({ value: name, icon: generatedSonataIconSources[name] }))
const subStatKeys = Object.keys(tunableRolls) as StatKey[]
const levelStops = [0, 5, 10, 15, 20, 25]

function SearchablePicker({ label, value, options, onChange, inline = false, searchable = true }: { label: string; value: string; options: Array<{ value: string; label?: string; icon?: string; symbol?: string; detail?: string; suffix?: string }>; onChange: (value: string) => void; inline?: boolean; searchable?: boolean }) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const ref = useRef<HTMLDivElement>(null)
  const close = useCallback(() => setOpen(false), [])
  const selected = options.find((option) => option.value === value)
  const search = query.toLowerCase()
  const visible = open ? options.filter((option) => `${option.label ?? option.value} ${option.detail ?? ''}`.toLowerCase().includes(search)) : []
  useDismissableLayer(open, ref, close)
  return <label className={inline ? 'echo-inline-picker' : undefined}>{inline ? <span className="sr-only">{label}</span> : label}<div className="echo-search-picker" ref={ref} onKeyDown={(event) => { if (event.key === 'Escape' && open) { close(); ref.current?.querySelector<HTMLButtonElement>('.echo-search-trigger')?.focus() } }}>
    <button type="button" className="echo-search-trigger" aria-label={label} aria-haspopup="true" aria-expanded={open} onClick={() => { setOpen((current) => !current); setQuery('') }}>{selected?.suffix ? <span className="echo-picker-suffix-value"><b>{selected.label ?? value}</b><span aria-hidden="true">{selected.suffix}</span></span> : <>{selected?.icon ? <img src={selected.icon} alt=""/> : <span>{selected?.symbol ?? '◇'}</span>}<b>{selected?.label ?? value}</b></>}<i>⌄</i></button>
    {open && <div className="echo-search-menu">{searchable && <span className="search-field"><Icon name="scan"/><input data-search="" autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder={`Filter ${label.toLowerCase()}...`}/><kbd>Ctrl K</kbd></span>}<div>{visible.map((option) => <button type="button" className={option.value === value ? 'active' : ''} aria-label={option.suffix ? `${option.label ?? option.value} star` : undefined} key={option.value} onClick={() => { onChange(option.value); close(); ref.current?.querySelector<HTMLButtonElement>('.echo-search-trigger')?.focus() }}>{option.suffix ? <span className="echo-picker-suffix-value"><b>{option.label ?? option.value}</b><span aria-hidden="true">{option.suffix}</span></span> : <>{option.icon ? <img src={option.icon} alt=""/> : <span>{option.symbol ?? '◇'}</span>}<b>{option.label ?? option.value}</b>{option.detail && <small>{option.detail}</small>}</>}</button>)}</div></div>}
  </div></label>
}

export function EchoEditModal({ echo, onClose, onSave, theorycraft = false, fixedCost = false }: { echo: Echo; onClose: () => void; onSave: (echo: Echo) => Promise<void>; theorycraft?: boolean; fixedCost?: boolean }) {
  const [draft, setDraft] = useState<Echo>(() => {
    const catalogEcho = echoCatalog.find((item) => item.name === echo.name)
    const canonicalEcho = catalogEcho && !theorycraft ? { ...structuredClone(echo), cost: catalogEcho.cost } : structuredClone(echo)
    return { ...canonicalEcho, mainStat: normalizeEchoMainStat(canonicalEcho), subStats: effectiveSubStats(canonicalEcho) }
  })
  const initialDraft = useRef(JSON.stringify(draft))
  const dirty = JSON.stringify(draft) !== initialDraft.current
  useUnsavedChanges(dirty)
  const requestClose = () => { if (confirmDiscardChanges(dirty)) onClose() }
  const [error, setError] = useState('')
  const selectedEcho = echoCatalog.find((item) => item.name === draft.name)
  const canonicalCost = theorycraft ? draft.cost : selectedEcho?.cost ?? draft.cost
  const echoOptions = useMemo(() => echoCatalog
    .filter((item) => item.sonatas.includes(draft.sonata))
    .map((item) => ({ value: item.name, icon: item.iconSourceUrl, detail: `${item.cost} cost` })), [draft.sonata])
  const previousRating = useMemo(() => echoRollRating(echo), [echo])
  const secondary = fixedSecondaryMainStat(draft)
  const maxLevel = maxLevelByRarity[draft.rarity]
  const maxSubStats = maxSubStatsForLevel(draft.level)
  const updateCore = (patch: Partial<Pick<Echo, 'rarity' | 'level'>>, key = draft.mainStat.key) => setDraft((current) => {
    const next = { ...current, ...patch }
    return { ...next, mainStat: normalizeEchoMainStat({ ...next, mainStat: { ...next.mainStat, key } }), subStats: current.subStats.slice(0, maxSubStatsForLevel(next.level)) }
  })
  const setSubStat = (index: number, key: StatKey, rollIndex?: number) => setDraft((current) => ({ ...current, subStats: current.subStats.map((stat, statIndex) => {
    if (statIndex !== index) return stat
    const rolls = tunableRolls[key] ?? []
    const currentIndex = rolls.findIndex((roll) => Math.abs(roll.value - stat.value) < 0.001)
    return { key, value: rolls[Math.max(0, rollIndex ?? currentIndex)]?.value ?? 0 }
  }) }))
  const submit = async () => {
    if (!theorycraft && (!draft.name.trim() || !draft.sonata.trim())) { setError('Name and Sonata are required.'); return }
    if (!theorycraft && !selectedEcho?.sonatas.includes(draft.sonata)) { setError('Choose an Echo available for the selected Sonata.'); return }
    if (duplicateSubstatKeys(draft.subStats).length) { setError('Each substat type can only appear once.'); return }
    const normalizedDraft = draft.cost === canonicalCost
      ? draft
      : { ...draft, cost: canonicalCost, mainStat: normalizeEchoMainStat({ ...draft, cost: canonicalCost }) }
    const invalidMainStat = mainStatError(normalizedDraft.cost, normalizedDraft.rarity, normalizedDraft.level, normalizedDraft.mainStat)
    if (invalidMainStat) { setError(invalidMainStat); return }
    await onSave(normalizedDraft)
  }

  return createPortal(<div className="modal-backdrop echo-editor-backdrop" onMouseDown={requestClose}>
    <Panel className="echo-edit-modal" onMouseDown={(event) => event.stopPropagation()}>
      <header className="echo-editor-header"><div><span className="eyebrow">{theorycraft ? 'Edit hypothetical Echo' : 'Edit Echo'}</span><h2>{draft.name}</h2></div><button className="close" aria-label="Close Echo editor" onClick={requestClose}>×</button></header>
      <div className="echo-editor-layout">
        <section className="echo-editor-fields">
          <div className="echo-editor-identity">
            {theorycraft ? <><label>Name<div className="echo-readonly-name">{draft.name}</div></label><label>Sonata<div className="echo-readonly-name">{draft.sonata || 'Set in Sonata composition'}</div></label>{fixedCost ? <label>Cost<div className="echo-readonly-name echo-canonical-cost"><b>{canonicalCost}</b></div></label> : <SearchablePicker label="Cost" searchable={false} value={String(draft.cost)} options={[1, 3, 4].map((cost) => ({ value: String(cost), label: String(cost) }))} onChange={(value) => setDraft((current) => { const next = { ...current, cost: Number(value) as Echo['cost'] }; return { ...next, mainStat: normalizeEchoMainStat(next) } })}/>}</> : <><SearchablePicker label="Name" value={draft.name} options={echoOptions} onChange={(name) => { const entry = echoCatalog.find((item) => item.name === name); if (!entry) return; setDraft((current) => { const next = { ...current, name, cost: entry.cost }; return { ...next, mainStat: normalizeEchoMainStat(next) } }) }}/><SearchablePicker label="Sonata" value={draft.sonata} options={sonataOptions} onChange={(sonata) => setDraft({ ...draft, sonata })}/><label>Cost<div className="echo-readonly-name echo-canonical-cost"><b>{canonicalCost}</b></div></label></>}
            <SearchablePicker label="Rarity" searchable={false} value={String(draft.rarity)} options={[2, 3, 4, 5].map((value) => ({ value: String(value), label: String(value), suffix: '★' }))} onChange={(value) => { const rarity = Number(value) as Echo['rarity']; updateCore({ rarity, level: Math.min(draft.level, maxLevelByRarity[rarity]) }) }}/>
          </div>
          {!theorycraft && selectedEcho && !selectedEcho.sonatas.includes(draft.sonata) && <div className="notice warning">Choose an Echo available for {draft.sonata}.</div>}
          <div className="echo-level-editor"><div className="echo-level-heading">Level <strong>+{draft.level}</strong></div>
            <EchoRange label="Level" max={maxLevel} value={draft.level}
              stops={levelStops.filter((level) => level <= maxLevel).map((level) => ({ value: level, label: '+' + level }))}
              onChange={(level) => updateCore({ level })}/>
          </div>
          <div className="echo-main-stat-group">
            <div className="echo-stat-line main"><span>Primary</span><SearchablePicker inline label="Primary stat" value={draft.mainStat.key} options={mainStatKeysByCost[draft.cost].map((key) => ({ value: key, label: statLabels[key], icon: statIconSource(key) }))} onChange={(value) => updateCore({}, value as StatKey)}/><strong className="echo-main-value">{formatStat(draft.mainStat.key, draft.mainStat.value)}</strong></div>
            <div className="echo-stat-line secondary-main"><span>Secondary</span><div className="echo-readonly-name">{statLabels[secondary.key]}</div><strong className="echo-main-value">{formatStat(secondary.key, secondary.value)}</strong></div>
          </div>
          <div className="echo-editor-substats"><header><h3>Substats</h3><span>{draft.subStats.length}/{maxSubStats} tuned</span></header>{draft.subStats.map((stat, index) => { const rolls = tunableRolls[stat.key] ?? []; const rollIndex = Math.max(0, rolls.findIndex((roll) => Math.abs(roll.value - stat.value) < 0.001)); const keys = availableSubstatKeys(subStatKeys, draft.subStats, index); return <div className="echo-substat-row" key={index}><div className="echo-stat-line"><button type="button" className="echo-remove-substat" aria-label={`Remove substat ${index + 1}`} title="Remove substat" onClick={() => setDraft({ ...draft, subStats: draft.subStats.filter((_, statIndex) => statIndex !== index) })}>×</button><SearchablePicker inline label={`Substat ${index + 1}`} value={stat.key} options={keys.map((key) => ({ value: key, label: statLabels[key], icon: statIconSource(key) }))} onChange={(value) => setSubStat(index, value as StatKey, 0)}/><strong className="echo-substat-value">{formatStat(stat.key, rolls[rollIndex]?.value ?? stat.value)}</strong></div><div className="echo-roll-slider"><EchoRange label={`Substat ${index + 1} roll`} max={Math.max(0, rolls.length - 1)} value={rollIndex}
            stops={rolls.map((roll, point) => ({ value: point, label: roll.value, ariaLabel: `Set ${statLabels[stat.key]} to ${formatStat(stat.key, roll.value)}` }))}
            onChange={(point) => setSubStat(index, stat.key, point)}/></div></div> })}{(() => { const keys = availableSubstatKeys(subStatKeys, draft.subStats); const key = keys[0]; return <button type="button" className="secondary add-substat" disabled={draft.subStats.length >= maxSubStats || !key} onClick={() => key && setDraft({ ...draft, subStats: [...draft.subStats, { key, value: tunableRolls[key]?.[0].value ?? 0 }] })}><span aria-hidden="true">+</span> Add substat</button> })()}</div>
          {!theorycraft && <div className="echo-editor-states"><label><input type="checkbox" checked={draft.locked} onChange={(event) => setDraft({ ...draft, locked: event.target.checked, excluded: event.target.checked ? false : draft.excluded })}/>Locked</label><label><input type="checkbox" checked={draft.excluded} onChange={(event) => setDraft({ ...draft, excluded: event.target.checked, locked: event.target.checked ? false : draft.locked })}/>Discarded</label></div>}
          {error && <div className="notice error">{error}</div>}
        </section>
        <aside className="echo-editor-previews"><div><span className="eyebrow">Before edit</span><EchoMiniCard echo={echo} rollRating={previousRating} staticWaveform placeholderIcon={theorycraft ? statIconSource(echo.mainStat.key) : undefined}/></div><div><span className="eyebrow">Live preview</span><EchoMiniCard echo={draft} rollRating={echoRollRating(draft)} staticWaveform placeholderIcon={theorycraft ? statIconSource(draft.mainStat.key) : undefined}/></div></aside>
      </div>
      <footer className="echo-editor-actions"><button className="text-button" onClick={requestClose}>Cancel</button><button className="primary" onClick={() => void submit()}>{theorycraft ? 'Apply to build' : 'Save Echo'}</button></footer>
    </Panel>
  </div>, document.body)
}
