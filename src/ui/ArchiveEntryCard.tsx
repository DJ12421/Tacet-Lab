import type { ComponentPropsWithoutRef, ReactNode } from 'react'
import type { GeneratedCharacterSummary, GeneratedWeaponSummary } from '../game-data/catalog-types.generated'
import { generatedSonataIconSources } from '../game-data/sonatas.generated'
import { statIconSource, weaponStatIconSource } from './stat-icons'
import { weaponTypeIconSource } from './weapon-type-icons'

export const elementSonatas: Record<string, string> = {
  Glacio: 'Freezing Frost', Fusion: 'Molten Rift', Electro: 'Void Thunder',
  Aero: 'Sierra Gale', Spectro: 'Celestial Light', Havoc: 'Havoc Eclipse'
}

export function ElementIcon({ element }: { element: string }) {
  const source = generatedSonataIconSources[elementSonatas[element]]
  return <span className={`element-icon element-${element.toLowerCase()}`} title={element}>{source && <img src={source} alt=""/>}</span>
}

export function CatalogImage({ src, alt }: { src?: string; alt: string }) {
  return src ? <img src={src} alt={alt} loading="lazy" decoding="async"/> : null
}

type CardButtonProps = Omit<ComponentPropsWithoutRef<'button'>, 'children' | 'className' | 'type'>

export function ArchiveEntryCard({ kind, art, children, ...button }: CardButtonProps & {
  kind: 'character' | 'weapon' | 'echo'
  art: ReactNode
  children: ReactNode
}) {
  return <button {...button} type="button" className={`archive-entry-card archive-${kind}-card`}>
    <div className="archive-entry-art">{art}</div>
    <div className="archive-entry-copy">{children}</div>
  </button>
}

function CatalogRarity({ rarity }: { rarity: number }) {
  return <b className={`rarity-${rarity}`} aria-label={`${rarity} stars`}>{'★'.repeat(rarity)}</b>
}

export function ArchiveCharacterCard({ item, tba, ...button }: CardButtonProps & { item: GeneratedCharacterSummary; tba?: boolean }) {
  return <ArchiveEntryCard {...button} kind="character" art={<CatalogImage src={item.iconSourceUrl} alt={item.name}/>}>
    <div><h2>{item.name}</h2><ElementIcon element={item.element}/></div>
    <p>{item.title}</p>
    <footer><span>{item.weaponType}</span>{tba && <em className="archive-tba">TBA</em>}<CatalogRarity rarity={item.rarity}/></footer>
  </ArchiveEntryCard>
}

export function ArchiveWeaponCard({ item, tba, ...button }: CardButtonProps & { item: GeneratedWeaponSummary; tba?: boolean }) {
  return <ArchiveEntryCard {...button} kind="weapon" art={<>
    <CatalogImage src={item.iconSourceUrl} alt={item.name}/>
    <span className="archive-weapon-type-icon"><img src={weaponTypeIconSource(item.type)} alt=""/></span>
  </>}>
    <h2>{item.name}</h2>
    <dl>
      <div><dt><img className="weapon-stat-icon" src={statIconSource('atk')} alt="" aria-hidden="true"/>ATK</dt><dd>{item.baseAtk}</dd></div>
      <div><dt><img className="weapon-stat-icon" src={weaponStatIconSource(item.secondaryStat)} alt="" aria-hidden="true"/>{item.secondaryStat}</dt><dd>{item.secondaryStatValue}</dd></div>
    </dl>
    <footer><span>{item.type}</span>{tba && <em className="archive-tba">TBA</em>}<CatalogRarity rarity={item.rarity}/></footer>
  </ArchiveEntryCard>
}
