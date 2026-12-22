# Game data and patch updates

## Current status

The generated catalog records its game version in `src/game-data/catalog-provenance.generated.ts`. Character attack targets are evaluated from the structured skill parameters in that dataset. The separately reviewed combat registry records its own version and coverage. New or changed conditional mechanics require review before they can be relied on in rotations and equipment effects.

See the [4.0 combat review](combat-4.0-review.md) for the source comparison, reviewed mechanics, and rotation assumptions for the new entries.

The result sheet visibly labels its provenance as catalog-derived. That makes calculations reproducible from the pinned source, but does not mean they were independently verified against the current English in-game UI. Keep that distinction visible until the verification checklist is complete.

## Refresh a game patch

Run from the repository root with Node.js 22 or newer and an installed Chrome or Edge. On Windows, point `PATCH_BROWSER` to your browser executable.

```powershell
$env:PATCH_BROWSER = 'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe'
npm run data:sync:patch -- --latest
```

To regenerate a known released version, pass its major and minor version instead of `--latest`. The command stages the catalog, Ascension Planner costs, and scanner signatures before copying them into the checkout. It bumps both npm manifests to the new game major and minor with a site patch of zero.

The **Prepare game patch update** workflow checks Kuro’s English maintenance notices every six hours on the default branch and waits until the posted maintenance end time. It can also be dispatched manually. When data is ready, download the `tacet-lab-game-patch` artifact and apply its diff from the checkout used by the workflow with `git apply --binary tacet-lab-game-patch.diff`. A source that is still missing required data causes the workflow to fail and retry on its next scheduled run. Once the catalog is updated on the default branch, scheduled checks with no newer version exit without an artifact.

Review the catalog changes, signature weapon mappings, and any new or changed combat mechanics. Check the scanner against English gameplay captures when available and follow the verification checklist below. The existing site release workflow runs when the reviewed update reaches the default branch.

## Verification checklist

For Spectro Rover, Chixia, Baizhi, and each representative weapon:

1. Record the game version and verification date.
2. Capture English level-90 base HP, ATK, DEF, Crit. Rate, and Crit. DMG.
3. Capture weapon level-90 base ATK and secondary stat.
4. Capture each supported attack at Forte level 10, including whether the displayed percentage is per hit or total.
5. Record Sonata trigger conditions, stack rules, duration, target, and displayed bonus.
6. Validate normal and critical output against a target with known level and resistance.
7. Add or update a hand-calculated test fixture before changing checked-in values.

Do not use leaked or unreleased content. GPL-derived implementation or data may be incorporated only while the whole distributed project remains GPL-compatible and preserves the required source, license, attribution, and modification notices. External sources require explicit approval and compatible redistribution terms.

## Rounding

Calculations retain floating-point precision internally. Formatting rounds only at the display boundary. A fixture passes when it matches the game-displayed integer under the documented game rounding behavior; broad percentage tolerances must not be used to conceal formula errors.
