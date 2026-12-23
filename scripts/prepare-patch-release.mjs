import { execFileSync } from 'node:child_process'
import { readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { catalogVersion, comparePatchVersions } from './patch-version.mjs'

const dataDir = 'src/game-data'
const provenance = `${dataDir}/catalog-provenance.generated.ts`
const changelog = `${dataDir}/patch-changelog.generated.json`
const reportDir = process.argv[2]
if (!reportDir) throw new Error('Provide the directory for the draft announcement and review report')

const fromHead = (file) => execFileSync('git', ['show', `HEAD:${file}`], { encoding:'utf8', maxBuffer:32 * 1024 * 1024 })
const previous = await catalogVersion(fromHead(provenance).match(/"dataVersion":"([^"]+)"/)?.[1] ?? '')
const version = await catalogVersion()
if (comparePatchVersions(version, previous) <= 0) throw new Error('Automatic releases require a newer game patch')

function catalogRows(source, file) {
  const rows = source.match(/\[\]=\s*(\[[\s\S]*?\n\])/)
  if (!rows) throw new Error(`Cannot read generated catalog ${file}`)
  return JSON.parse(rows[1])
}

const catalogs = [
  { file:'characters', singular:'Resonator', plural:'Resonators', combatKeys:['attacks','skillIcons','skillTreeExtras','sequenceIcons'] },
  { file:'weapons', singular:'weapon', plural:'weapons', combatKeys:['passiveEffects'] },
  { file:'sonatas', singular:'Sonata', plural:'Sonatas', combatKeys:['effects'] },
  { file:'echoes', singular:'Echo', plural:'Echoes', combatKeys:['skillDescription'] }
]

for (const catalog of catalogs) {
  const file = `${dataDir}/${catalog.file}.generated.ts`
  const before = new Map(catalogRows(fromHead(file), file).map(row => [row.id, row]))
  const after = new Map(catalogRows(await readFile(file, 'utf8'), file).map(row => [row.id, row]))
  const missing = [...before.keys()].filter(id => !after.has(id))
  if (missing.length) throw new Error(`${file} lost existing IDs ${missing.join(', ')}. Review the upstream removal before releasing.`)
  catalog.added = [...after.values()].filter(row => !before.has(row.id))
  catalog.changed = [...before.values()].filter(row => catalog.combatKeys.some(key => JSON.stringify(row[key]) !== JSON.stringify(after.get(row.id)[key])))
}

const { version:siteVersion } = JSON.parse(await readFile('package.json', 'utf8'))
const lock = JSON.parse(await readFile('package-lock.json', 'utf8'))
const resources = JSON.parse(await readFile(`${dataDir}/resources.generated.json`, 'utf8'))
const signatures = await readFile(`${dataDir}/scanner-signatures.generated.ts`, 'utf8')
if (siteVersion !== `${version}.0` || lock.version !== siteVersion || lock.packages[''].version !== siteVersion
  || resources.version !== version || !signatures.includes(`scannerSignatureVersion='${version}'`)) {
  throw new Error('The catalog, planner, scanner, and site versions must agree before release')
}

const additions = catalogs.filter(entry => entry.added.length)
const addedSummary = additions.map(({ added, singular, plural }) => `${added.length} ${added.length === 1 ? singular : plural}`)
const list = new Intl.ListFormat('en-US')
const date = new Intl.DateTimeFormat('en-US', { dateStyle:'medium', timeZone:'UTC' }).format(new Date())
const summary = addedSummary.length ? `Version ${siteVersion} adds ${list.format(addedSummary)}` : `Version ${siteVersion} refreshes the game catalog`
const history = JSON.parse(await readFile(changelog, 'utf8'))
const note = {
  hash:'', date, title:`${summary} and updates the Echo Scanner and Ascension Planner`, version:siteVersion
}
await writeFile(changelog, `${JSON.stringify([note, ...history.filter(entry => entry.version !== siteVersion)], null, 2)}\n`)

const safeName = (name) => name.replace(/[@`*_~<>\r\n]/g, '').trim()
const newLines = additions.map(({ added, singular, plural, file }) => {
  const name = added.length === 1 ? singular : plural
  const names = file === 'echoes' ? '' : ` — ${list.format(added.map(row => safeName(row.name)))}`
  return `- **${added.length} new ${name}**${names}`
})
const announce = [
  `**@everyone** an update to **Version ${siteVersion}**!`, '',
  ...(newLines.length ? ['**NEW:**', ...newLines, ''] : []),
  '**CHANGES:**',
  '- Updated the Archive, Echo Scanner, and Ascension Planner for the new game patch.',
  '- New and changed combat effects are reviewed separately.', '',
  `**TLDR:** Tacet Lab has been updated for Wuthering Waves ${version}!`, ''
]
await writeFile(join(reportDir, 'announcement.md'), announce.join('\n'))

const review = [`# Game ${version} combat review queue`, '', 'These catalog entries need a mechanics comparison before changing reviewed combat coverage.', '']
for (const { singular, added, changed } of catalogs) {
  for (const [label, rows] of [['New',added], ['Changed',changed]]) {
    for (const { id, name } of rows) review.push(`- ${label} ${singular} ${safeName(name)} (${id})`)
  }
}
if (review.length === 4) review.push('No changes to the compared combat fields.')
await writeFile(join(reportDir, 'combat-review.md'), `${review.join('\n')}\n`)
console.log(summary)
