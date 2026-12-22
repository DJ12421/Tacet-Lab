import type { CharacterActionMechanics, EffectMechanics, EffectOperation, Stat, SupportFormula } from '../../domain/combat'

const reviewFingerprint = 'catalog-4.0:combat-review'
const always = { kind:'always' } as const
const toggle = (input: string): EffectMechanics['activation'] => ({ kind:'toggle', input })
const stacks = (input: string, maximum: number): EffectMechanics['activation'] => ({ kind:'stacks', input, minimum:0, maximum })
const actions = (...actionIds: string[]) => ({ actionIds })
const basic = { damageTypes:['basic'] } as const
const liberation = { damageTypes:['liberation'] } as const
const attributes = ['fusionDamage','glacioDamage','electroDamage','aeroDamage','spectroDamage','havocDamage'] as const

function effect(id: string, name: string, description: string, operations: readonly EffectOperation[], options: Partial<EffectMechanics> = {}): EffectMechanics {
  return { id, name, description, sourceId:id, reviewFingerprint, activation:always, operations, ...options }
}

const flat = (stat: Stat, value: number): EffectOperation => ({ kind:'add-flat-stat', stat, value })
const percent = (stat: 'atk' | 'hp', value: number): EffectOperation => ({ kind:'add-percent-stat', stat, value })
const derived = (stat: Stat, value: number, maximumValue: number, threshold = 100): EffectOperation => ({
  kind:'add-derived-stat', stat, mode:stat === 'atk' ? 'percent' : 'flat', sourceStat:'energyRegen', threshold, value, maximumValue
})

const waltz = actions('1213:1:4','1213:1:5','1213:1:6','1213:1:7','1213:1:8','1213:1:9')
const eclipse = actions('1213:7:3')
const voracity = actions('1213:7:3','1213:7:4')
const moonlitKiss = actions('1213:3:0')
const reel = actions('1513:3:0')
const waveChaser = actions('1513:7:0','1513:7:1','1513:7:2')
const bloodthirst = 'character:1213:eclipse-bloodthirst'
const bloodbathed = 'character:1213:bloodbathed'
const annaOutro = 'anna-lingering-scent'

export const reviewedCharacterEffects40: Record<string, readonly EffectMechanics[]> = {
  '1213': [
    effect('character:1213:abloom-tune', 'Abloom · Tune Break Boost', 'Moonlit Kiss and Eclipse Phantom activate the Tune Break Boost for 30s.', [{ kind:'add-tune-break-boost', value:40 }], { activation:toggle('character:1213:abloom-tune') }),
    effect('character:1213:abloom-basic', 'Abloom · Basic Attack Bonus', 'The Basic Attack bonus from Abloom lasts 8s.', [flat('basicDamage', .4)], { activation:toggle('character:1213:abloom-basic') }),
    effect(bloodthirst, 'Voracity: Eclipse · Bloodthirst', 'Enter the number of stacks consumed by Voracity: Eclipse, up to 100.', [{ kind:'add-damage-bonus', value:.02 }], { activation:stacks(bloodthirst, 100), filter:eclipse }),
    effect(bloodbathed, 'Bloodbathed · Bloodthirst', 'Enter the stacks consumed by Crescent Moon Waltz Stage 4 when Bloodbathed is active on the incoming Resonator.', [{ kind:'add-damage-bonus', value:.01, recipient:'ally' }], { activation:stacks(bloodbathed, 40) }),
    effect('character:1213:bloodbathed-tune', 'Bloodbathed · Tune Break Boost', 'After the matching Shifting trigger, enter the incoming Resonator’s Off-Tune Buildup Rate above 100%, capped at 50 percentage points.', [{ kind:'add-tune-break-boost', value:.8, maximumValue:40, recipient:'ally' }], { activation:{ kind:'value', input:'character:1213:bloodbathed-tune', minimum:0, maximum:50 } }),
    effect('character:1213:outro-concord', 'Lingering Scent · Concord', 'Applies to the incoming Resonator during Anna’s Concord Outro window.', [
      { kind:'amplify-damage', value:.15, recipient:'ally' }, { kind:'amplify-damage', value:.25, recipient:'ally', filter:basic }
    ], { activation:toggle('character:1213:outro-concord'), exclusiveGroup:annaOutro }),
    effect('character:1213:outro-rupture', 'Lingering Scent · Rupture', 'Use during the Rupture Outro window before the incoming Resonator inflicts Rupture Shifting.', [{ kind:'amplify-damage', value:.15, recipient:'ally' }], { activation:toggle('character:1213:outro-rupture'), exclusiveGroup:annaOutro }),
    effect('character:1213:outro-rupture-shifting', 'Lingering Scent · Rupture Shifting', 'Use after the incoming Resonator inflicts Rupture Shifting during the Outro window.', [{ kind:'amplify-damage', value:.4, recipient:'ally' }], { activation:toggle('character:1213:outro-rupture-shifting'), exclusiveGroup:annaOutro }),
    effect('character:1213:s1', 'Scarlet Verdict', 'Doubles the motion values of the Crescent Moon Waltz chain.', [{ kind:'increase-motion-value', value:1 }], { minimumSequence:1, filter:waltz }),
    effect('character:1213:s2-tune', 'New Moon Eclipsed · Concord', 'In Concord only, enter the same excess Off-Tune Buildup Rate used for Bloodbathed to add up to 60 Tune Break Boost.', [{ kind:'add-tune-break-boost', value:1.2, maximumValue:60, recipient:'ally' }], { minimumSequence:2, activation:{ kind:'value', input:'character:1213:s2-concord', minimum:0, maximum:50 } }),
    effect('character:1213:s2-damage', 'New Moon Eclipsed · Rupture', 'Enter the Bloodthirst stacks consumed for the additional Rupture-mode bonus.', [{ kind:'add-damage-bonus', value:.01, recipient:'ally' }], { minimumSequence:2, activation:stacks('character:1213:s2-rupture', 40) }),
    effect('character:1213:s3', 'Full Moon Crowned', 'Increases the motion values of Voracity: Eclipse and Evernight.', [{ kind:'increase-motion-value', value:.8 }], { minimumSequence:3, filter:voracity }),
    effect('character:1213:s4', 'Beyond the Sun, Within the Shade', 'Anna gains 20% ATK.', [percent('atk', .2)], { minimumSequence:4 }),
    effect('character:1213:s5', 'Flawed Justice', 'Increases Moonlit Kiss’s motion value by 50%.', [{ kind:'increase-motion-value', value:.5 }], { minimumSequence:5, filter:moonlitKiss }),
    effect('character:1213:s6-outro', 'Evernight Revelry · Bloodbathed', 'The Bloodbathed recipient gains 25% DMG Amplification while the S6 effect is active.', [{ kind:'amplify-damage', value:.25, recipient:'ally' }], { minimumSequence:6, activation:toggle('character:1213:s6-outro') }),
    effect('character:1213:s6-bloodthirst', 'Evernight Revelry · Eclipse', 'Each Bloodthirst stack consumed by Voracity: Eclipse adds a further 2% DMG Bonus.', [{ kind:'add-damage-bonus', value:.02 }], { minimumSequence:6, activation:stacks(bloodthirst, 100), filter:eclipse }),
    effect('character:1213:s6-crit', 'Evernight Revelry · Pyre of Desire', 'Activate during the eight-second Crit. DMG window after Pyre of Desire.', [flat('critDamage', 3)], { minimumSequence:6, activation:toggle('character:1213:s6-crit'), filter:actions(...waltz.actionIds, ...eclipse.actionIds) })
  ],
  '1513': [
    effect('character:1513:liberation-er', 'Reel in the Big One · Energy Regen', 'ER above 100% increases Crit. Rate and Spectro DMG for this Liberation.', [derived('critRate', .005, .8), derived('spectroDamage', .0075, 1.2)], { filter:reel }),
    effect('character:1513:outro', 'Justice Calls · DMG Amplification', 'Activate during the 30-second team Outro buff.', [{ kind:'amplify-damage', value:.25, recipient:'team' }], { activation:toggle('character:1513:outro') }),
    ...['Synchrony','Pursuit'].map((name) => {
      const id = `character:1513:heartforge-${name.toLowerCase()}`
      return effect(id, `Heartforge · ${name}`, 'Activate for a recipient with this Heartforge state and Reel-In Ready. ATK scales with Lucielle’s ER.', [{ ...derived('atk', .00125, .2), recipient:'team' }], { activation:toggle(id) })
    }),
    effect('character:1513:watch', 'Moby Jr.’s Blessing', 'Activate while Moby Jr.’s Watch is available.', [{ kind:'reduce-damage-taken', value:.1 }], { activation:toggle('character:1513:watch') }),
    effect('character:1513:s2', 'Heartforge · Ambush', 'Activate for the recipient with both Heartforge: Ambush and Reel-In Ready.', [{ ...derived('critDamage', .0025, .4), recipient:'team' }], { activation:toggle('character:1513:s2'), minimumSequence:2 }),
    effect('character:1513:s4-heal', 'Beyond the Sunset · Team Healing', 'Increases the team healing from Rod Technique by 50%.', [{ kind:'increase-motion-value', value:.5 }], { minimumSequence:4, filter:actions('1513:2:1') }),
    effect('character:1513:s4-quick-draw', 'Beyond the Sunset · Quick Draw', 'Increases the additional Quick-Draw Duel Tune Rupture motion value by 30%.', [{ kind:'increase-motion-value', value:.3 }], { minimumSequence:4, filter:actions('1513:s1-quick-draw') }),
    effect('character:1513:s5', 'Unspoken Understanding', 'ER above 100% increases the three Wave Chaser stages’ Crit. Rate and Spectro DMG.', [derived('critRate', .005, .8), derived('spectroDamage', .0025, .4)], { minimumSequence:5, filter:waveChaser }),
    effect('character:1513:s6', 'What I Believe In', 'Increases Liberation motion value and adds ER-scaled Crit. DMG for that hit.', [{ kind:'increase-motion-value', value:.4 }, derived('critDamage', .03125, 5)], { minimumSequence:6, filter:reel })
  ]
}

function healing(id: string, name: string, group: string, skillLevelIndex: number, motionValue: number, flatValue = 0, recipient?: 'team'): CharacterActionMechanics {
  const formula: SupportFormula = { kind:'healing', scaling:motionValue ? { hp:1 } : {}, motionValue, flatValue, ignoresNativeBonus:true }
  return { id, name, group, sourceId:`character:${id}`, reviewFingerprint, kind:'healing', skillLevelIndex, recipient, formulas:{ 1:formula } }
}

export const reviewedExtraActions40: Record<string, readonly CharacterActionMechanics[]> = {
  '1213': [
    healing('1213:moonlit-kiss-heal', 'First Embrace · Moonlit Kiss Healing', 'Resonance Liberation', 3, 0, 3000),
    healing('1213:pyre-of-desire-heal', 'First Embrace · Pyre of Desire Healing', 'Forte Circuit', 2, 0, 2000),
    healing('1213:first-embrace-recovery', 'First Embrace · Fatal Hit Recovery', 'Inherent Skill', 0, .30)
  ],
  '1513': [
    healing('1513:rod-technique-self-heal', 'Rod Technique · Self-Healing', 'Resonance Skill', 1, .30),
    healing('1513:high-noon-self-heal', 'High Noon · Self-Healing', 'Intro Skill', 4, .30),
    healing('1513:moby-aid-heal', 'Moby Jr.’s Aid · Healing', 'Outro Skill', 4, .315 * .17, 0, 'team'),
    { id:'1513:outro-cast', name:'Outro: Justice Calls', sourceId:'character:1513:outro-cast', reviewFingerprint,
      kind:'utility', damageType:'outro', group:'Outro Skill', skillLevelIndex:4,
      formulas:{ 1:{ kind:'unsupported', family:'Non-damaging Outro cast' } } },
    { id:'1513:s1-quick-draw', name:'Quick-Draw Duel · Tune Rupture', sourceId:'character:1513:s1-quick-draw', reviewFingerprint,
      kind:'damage', damageType:'tune-break', element:'spectro', group:'Normal Attack', skillLevelIndex:0, minimumSequence:1,
      formulas:{ 1:{ kind:'tune-amp', amps:[14.5] } } }
  ]
}

function ranked(id: string, name: string, description: string, operationsByRank: (rank: number) => readonly EffectOperation[], options: Partial<EffectMechanics> = {}) {
  return [1, 2, 3, 4, 5].map(rank => effect(`${id}:rank-${rank}`, name, description, operationsByRank(rank), {
    ...options, sourceId:id, minimumRank:rank, maximumRank:rank
  }))
}

const refinement = (rank: number) => (rank + 3) / 4
export const reviewedWeaponEffects40: Record<string, readonly EffectMechanics[]> = {
  '21010114': [
    ...ranked('weapon:21010114:liberation', 'Bone Grip · Liberation', 'A permanent Resonance Liberation DMG Bonus.', rank => [flat('liberationDamage', .12 * refinement(rank))]),
    ...ranked('weapon:21010114:crit-stacks', 'Bone Grip · Calcharo Liberation', 'Calcharo gains Liberation Crit. DMG per stack after dealing Liberation DMG.', rank => [flat('critDamage', .12 * refinement(rank))], { activation:stacks('weapon:21010114:crit-stacks', 3), filter:liberation, requiredCharacterId:'1301' }),
    effect('weapon:21010114:lawless-zone', 'Bone Grip · Lawless Zone', 'Calcharo gains 100% Crit. Rate in the Lawless Zone.', [flat('critRate', 1)], { activation:toggle('weapon:21010114:lawless-zone'), requiredCharacterId:'1301', manualActivation:true })
  ],
  '21030086': [
    ...ranked('weapon:21030086:hp', 'Old Dreams, New Light · Max HP', 'A permanent Max HP increase.', rank => [percent('hp', .12 * refinement(rank))]),
    ...ranked('weapon:21030086:final-blaze', 'Old Dreams, New Light · Final Blaze', 'Activate after consuming all three Final Blaze stacks to grant the team ATK for 30s.', rank => [{ ...percent('atk', .2 * refinement(rank)), recipient:'team' }], { activation:toggle('weapon:21030086:final-blaze'), nonStackingGroup:'meow-final-blaze' })
  ],
  '21050126': [
    ...ranked('weapon:21050126:atk', 'Blooming Desires · ATK', 'A permanent ATK increase.', rank => [percent('atk', .12 * refinement(rank))]),
    ...ranked('weapon:21050126:skill', 'Blooming Desires · Basic Attack', 'Activate during the eight-second window after casting a Resonance Skill.', rank => [flat('basicDamage', .12 * refinement(rank))], { activation:toggle('weapon:21050126:skill') }),
    ...ranked('weapon:21050126:shifting-fusion', 'Blooming Desires · Shifting Fusion Bonus', 'After inflicting Shifting, the wielder gains Fusion DMG Bonus.', rank => [flat('fusionDamage', .24 * refinement(rank))], { activation:toggle('weapon:21050126:shifting') }),
    ...ranked('weapon:21050126:shifting-team', 'Blooming Desires · Shifting Team Bonus', 'After the wielder inflicts Shifting, the team gains DMG Bonus.', rank => [
      { kind:'add-damage-bonus', value:.24 * refinement(rank), recipient:'team' }
    ], { activation:toggle('weapon:21050126:shifting'), nonStackingGroup:'nightmares-desire-shifting' })
  ]
}

export const reviewedSonataEffects40: Record<string, readonly EffectMechanics[]> = {
  '39': [
    effect('sonata:39:two', 'Thorns of Ambition · 2pc', 'Grants 10% Fusion DMG Bonus.', [flat('fusionDamage', .1)], { minimumPieces:2 }),
    effect('sonata:39:five', 'Thorns of Ambition · 5pc', 'Activate for the incoming Resonator after the wearer consumes Truce and Compulsion with Outro and the recipient enters with Intro.', [{ ...percent('atk', .4), recipient:'ally' }], { minimumPieces:5, activation:toggle('sonata:39:five') })
  ],
  '40': [
    effect('sonata:40:two', 'Vow for Tomorrow · 2pc', 'Grants 10% Healing Bonus.', [flat('healingBonus', .1)], { minimumPieces:2 }),
    effect('sonata:40:five', 'Vow for Tomorrow · 5pc', 'Activate after spending Dawn and Dusk. The wearer’s ER gives the team up to 25% All-Attribute DMG Bonus.', attributes.map(stat => ({ ...derived(stat, .001, .25, 0), recipient:'team' })), { minimumPieces:5, activation:toggle('sonata:40:five') })
  ]
}

const sirenEffects = (id: string) => [effect(`echo:${id}:main`, 'Wreckborn Siren · Main Slot', 'Grants Aero and Basic Attack DMG Bonus in the main slot.', [flat('aeroDamage', .12), flat('basicDamage', .12)])]
export const reviewedEchoEffects40: Record<string, readonly EffectMechanics[]> = {
  '6000234': sirenEffects('6000234'),
  '6000235': sirenEffects('6000235'),
  '6000243': [effect('echo:6000243:main', 'Ceto · Main Slot', 'Grants 12% Spectro DMG Bonus in the main slot.', [flat('spectroDamage', .12)])],
  '6000244': [effect('echo:6000244:outro', 'Polemos · Outro', 'Activate for the incoming Resonator after casting Outro within 15s of summoning Polemos.', [{ ...percent('atk', .1), recipient:'ally' }], { activation:toggle('echo:6000244:outro') })],
  '6000245': [effect('echo:6000245:main', 'Reminiscence: Satoris · Main Slot', 'Grants 10% Energy Regen in the main slot.', [flat('energyRegen', .1)])]
}
