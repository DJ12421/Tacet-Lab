# Wuthering Waves 4.0 combat review

The [English 4.0 catalog](https://static.nanoka.cc/ww/4.0/character.json) supplies the game values. The comparison used the live data in [The WuWa Calculator at `2c030f4`](https://github.com/ssjrunor/thewuwacalculator/tree/2c030f45a213dca43f7260a5de28991c62558499/public/data/live) and the skill and sequence definitions in [Wuthering Tools at `047ce32`](https://github.com/ryanbenson/wuthering-waves-optimizer/tree/047ce32d64ff3fe7cb07cc33ff2e3452f3df0681/src/characters). The 4.0 overlay preserves the existing 3.8 review for older entries. These comparisons establish source agreement. English in-game damage verification remains open.

| Entry | Review and calculation coverage |
| --- | --- |
| Anna | Corrected Voracity: Eclipse and Evernight to Basic Attack damage. Added both Tune responses, First Embrace healing, Abloom, Bloodthirst, Bloodbathed, mode-specific Outro effects, and numerical Sequence modifiers. |
| Lucielle | Corrected Quick Draw to Heavy Attack damage, Wave Chaser to HP scaling, and Moby Jr.’s coordinated hit to ATK-scaled Outro damage. Added direct and team healing, the two Tune responses, ER scaling, Heartforge buffs, Justice Calls, and the numerical Sequence modifiers, including the additional Quick-Draw Duel hit. |
| Old Fang, Meow, Nightmare’s Desire | Added rank-specific effects, Calcharo-only Crit. bonuses, Final Blaze, Shifting, and strongest-active application for the two non-stacking team passives. |
| Thorns of Ambition, Vow for Tomorrow | Added both piece thresholds. The reference calculator exposes Thorns’ two-piece effect, so its incoming-Resonator ATK buff comes from the catalog. Vow’s wearer-ER rate and 25% cap match the reference. |
| 22 Echoes | Added rank-scaled hits and relevant main-slot bonuses. Corrected the multi-hit sequences for Mirabelle, Fractured Scavenging Miner and R8-DIO, both Boomie Zoomies, Wreck Shark variants, Iron Roar, and Polemos. Reminiscence: Satoris uses Max HP. Wreckborn Siren’s Intro summon is a separate selectable hit. |

Conditional effects use the combat model’s existing inputs. For an incoming-Resonator buff, activate it for the receiving action’s window. For Wreckborn Siren, add the separate Intro summon when the corresponding Intro occurs. Select Lucielle’s S1 Tune Rupture hit only when Quick-Draw Duel or Quick Charge would trigger.

The model still leaves form and gauge transitions, automatic buff expiry, per-recipient Heartforge targeting, Concerto and Off-Tune buildup changes, and dynamic Watch consumption to the user’s rotation assumptions. The Tune responses use the existing Tune AMP estimate. Lucielle’s Watch-derived healing uses the stated fixed consumption per valid Aid proc.

## Enemy Defense Levels

In **Teams → Combat scenario**, select Defense Level 1, 2, or 3 for base enemy DEF of 0, 800, or 1600. The selection is saved with the team and applies to damage previews, rotations, and the team optimizer. Older teams default to Level 2. Tune Concord actions with full DEF bypass retain a DEF multiplier of 1.

[Wuthering Tools’ Defense Levels decision](https://github.com/ryanbenson/wuthering-waves-optimizer/blob/047ce32d64ff3fe7cb07cc33ff2e3452f3df0681/docs/adr/0070-enemy-defense-levels.md) documents the three base DEF values and their level scaling. [The WuWa Calculator’s live enemy data](https://github.com/ssjrunor/thewuwacalculator/blob/2c030f45a213dca43f7260a5de28991c62558499/public/data/live/enemies/catalog.json) shows the same values. Its [calculator](https://github.com/ssjrunor/thewuwacalculator/blob/2c030f45a213dca43f7260a5de28991c62558499/src/engine/formulas/damageFactors.ts) chooses a DEF multiplier by enemy ID, and Tacet Lab exposes the three levels as a scenario setting.
