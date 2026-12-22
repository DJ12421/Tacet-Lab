import type { ReviewedEffectSource, ReviewedMechanicsCatalog, SonataMechanics } from '../../domain/combat'
import { reviewedMechanicsCatalog as prior } from './reviewed-mechanics.generated'
import { reviewedCharacters40, reviewedEchoes40 } from './reviewed-actions-4.0.generated'
import { reviewedCharacterEffects40, reviewedEchoEffects40, reviewedExtraActions40, reviewedSonataEffects40, reviewedWeaponEffects40 } from './reviewed-effects-4.0'

export const reviewedMechanicsCatalog: ReviewedMechanicsCatalog = {
  dataVersion: '4.0',
  characters: {
    ...prior.characters,
    ...Object.fromEntries(Object.entries(reviewedCharacters40).map(([id, entry]) => [id, {
      ...entry,
      actions:{ ...entry.actions, ...Object.fromEntries((reviewedExtraActions40[id] ?? []).map(action => [action.id, action])) },
      effects:reviewedCharacterEffects40[id] ?? []
    }]))
  },
  weapons: {
    ...prior.weapons,
    ...Object.fromEntries(Object.entries(reviewedWeaponEffects40).map(([id, effects]): [string, ReviewedEffectSource] => [id, {
      id, sourceId:`weapon:${id}`, reviewFingerprint:effects[0].reviewFingerprint, effects
    }]))
  },
  echoes: {
    ...prior.echoes,
    ...Object.fromEntries(Object.entries(reviewedEchoes40).map(([id, entry]) => [id, { ...entry, effects:reviewedEchoEffects40[id] ?? [] }]))
  },
  sonatas: {
    ...prior.sonatas,
    ...Object.fromEntries(Object.entries(reviewedSonataEffects40).map(([id, effects]): [string, SonataMechanics] => [id, {
      id, sourceId:`sonata:${id}`, reviewFingerprint:effects[0].reviewFingerprint, effects
    }]))
  }
}
