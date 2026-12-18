import type { ReactNode } from 'react'
import type { Build, OwnedCharacter, OwnedWeapon } from '../domain/types'
import { characterCatalog, weaponCatalog } from '../game-data'
import { weaponStatsAtLevel } from './character-showcase-model'
import { statIconSource, weaponStatIconSource } from './stat-icons'

type WeaponCatalogEntry = (typeof weaponCatalog)[number]

export function weaponBuildLabels(builds: Build[], characters: OwnedCharacter[]) {
  const labels = new Map<string, string[]>()
  for (const build of builds) {
    if (!/^Build \d+$/.test(build.name) || !build.weaponId) continue
    const character = build.characterId
      ? characters.find((entry) => entry.id === build.characterId)
      : characters.find((entry) => entry.catalogId === build.resonatorId)
    const name = characterCatalog.find((entry) => entry.id === character?.catalogId)?.name
    if (!name) continue
    const label = `${name} · ${build.name}`
    if (!labels.get(build.weaponId)?.includes(label)) labels.set(build.weaponId, [...(labels.get(build.weaponId) ?? []), label])
  }
  return labels
}

export function weaponBuildCharacterIds(builds: Build[], characters: OwnedCharacter[]) {
  const owners = new Map<string, string[]>()
  for (const build of builds) {
    if (!/^Build \d+$/.test(build.name) || !build.weaponId) continue
    const character = build.characterId
      ? characters.find((entry) => entry.id === build.characterId)
      : characters.find((entry) => entry.catalogId === build.resonatorId)
    if (character && !owners.get(build.weaponId)?.includes(character.id)) owners.set(build.weaponId, [...(owners.get(build.weaponId) ?? []), character.id])
  }
  return owners
}

export function WeaponInventoryCard({ weapon, catalog, onClick, ariaLabel, footer, className = '', signature = false }: { weapon: OwnedWeapon; catalog: WeaponCatalogEntry; onClick: () => void; ariaLabel?: string; footer?: ReactNode; className?: string; signature?: boolean }) {
  const stats = weaponStatsAtLevel(catalog, weapon.level)
  return <article className={`wv-card rarity-${catalog.rarity}${className ? ` ${className}` : ''}`}>
    <button className="wv-card-main" type="button" onClick={onClick} aria-label={(ariaLabel ?? `Open ${catalog.name}`) + (signature ? ', signature weapon' : '')}>
      <div className="wv-card-art"><img src={catalog.iconSourceUrl} alt=""/><span>{'★'.repeat(catalog.rarity)}</span></div>
      <div className="wv-card-copy"><h2>{catalog.name}</h2><small>{catalog.type}</small>{signature && <span className="weapon-signature-chip">Signature</span>}<div className="wv-card-level"><b>Lv. {weapon.level}</b><span>R{weapon.rank}</span></div><div className="wv-card-stats"><span><span className="weapon-stat-label"><img className="weapon-stat-icon" src={statIconSource('atk')} alt="" aria-hidden="true"/>ATK</span><b>{stats.baseAtk}</b></span><span><span className="weapon-stat-label"><img className="weapon-stat-icon" src={weaponStatIconSource(catalog.secondaryStat)} alt="" aria-hidden="true"/>{catalog.secondaryStat}</span><b>{stats.secondaryStatValue}</b></span></div></div>
    </button>
    {footer && <div className="wv-card-footer" onClick={(event) => event.stopPropagation()}>{footer}</div>}
  </article>
}
