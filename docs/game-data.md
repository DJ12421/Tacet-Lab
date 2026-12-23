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

**Verify and deploy GitHub Pages** checks Kuro’s English maintenance notices hourly on the default branch. It waits for the posted maintenance end time and fetches data for newer major/minor game versions. You can also run it manually with **Check for and publish a newer released game patch** selected.

A patch run verifies version alignment and checks that existing catalog IDs are present before updating the home changelog. After typechecking, tests, and the production build pass, it pushes the verified release commit and deploys that build to Pages in the same run. Open the successful new-patch run and download **Artifacts → game-patch-release** for `announcement.md`, the Discord draft, and `combat-review.md`, the initial review queue. Source or verification failures leave the site on its current release and the next scheduled run tries again. If the release commit reaches the default branch and Pages fails, the scheduler retries deployment of that commit.

After the release commit is pushed, **Compare patch combat mechanics** compares its new and changed combat entries and enemy DEF with pinned snapshots of Wuthering Tools and The WuWa Calculator. It links reference definitions and flags differences in the fields it can compare. The draft PR contains `docs/combat-reviews/<game version>.md` for the maintainer to review against the English game before updating the combat registry. The comparison is also available as the `combat-review-<game version>` artifact. To retry the comparison or create a draft for a missed release, run **Compare patch combat mechanics** manually with that release's full commit SHA and select **Open a draft PR** when needed. GitHub's repository setting for Actions to create and approve pull requests is required to open drafts.

Use **Prepare game patch update** for a manual preview. Its `tacet-lab-game-patch` artifact contains a diff from the checkout used by that run. New and changed mechanics and signature weapon mappings still require review before they enter the combat registry or signature table. Check scanner behavior against English gameplay captures when available and follow the verification checklist below.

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
