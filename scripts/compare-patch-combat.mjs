import { execFileSync } from 'node:child_process'
import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { atRevision, catalogRows, changedFields, combatCatalogs } from './patch-combat-candidates.mjs'
import { comparePatchVersions } from './patch-version.mjs'

const [release, toolsDir, calculatorDir, output] = process.argv.slice(2)
if (!/^[0-9a-f]{40}$/.test(release ?? '') || !toolsDir || !calculatorDir || !output) {
  throw new Error('Usage: compare-patch-combat.mjs <release SHA> <Wuthering Tools checkout> <WuWa Calculator checkout> <output>')
}

const data = 'src/game-data'
const provenance = `${data}/catalog-provenance.generated.ts`
const versionAt = revision => atRevision(provenance, revision).match(/"dataVersion":"(\d+\.\d+)"/)?.[1]
const parent = `${release}^`
const version = versionAt(release)
const previous = versionAt(parent)
if (!previous || !version || comparePatchVersions(version, previous) <= 0) {
  throw new Error('The release commit must introduce a newer game catalog than its parent')
}

function source(dir, repo) {
  const git = (...args) => execFileSync('git', ['-C', dir, ...args], { encoding:'utf8' }).trim()
  const revision = git('rev-parse', 'HEAD')
  return {
    paths:git('ls-files').split('\n'),
    read:path => readFileSync(join(dir, path), 'utf8'),
    link:(label, path, type = 'blob') =>
      `[${label}](https://github.com/${repo}/${type}/${revision}${path ? '/' + path.split('/').map(encodeURIComponent).join('/') : ''})`
  }
}

const wt = source(toolsDir, 'ryanbenson/wuthering-waves-optimizer')
const calc = source(calculatorDir, 'ssjrunor/thewuwacalculator')
const live = 'public/data/live'
const calculatorPaths = {
  characters:'resonators/catalog.json',
  weapons:'weapons/catalog.json',
  sonatas:'sonata/effects.json',
  echoes:'echoes/catalog.json'
}
const json = path => JSON.parse(calc.read(`${live}/${path}`))
const damagePath = 'resonators/damage-entries.json'
const damage = json(damagePath)
const norm = value => String(value ?? '').normalize('NFKD').toLowerCase().replace(/[^a-z0-9]/g, '')
const safe = value => String(value).replace(/[^\p{L}\p{N} .,'/()&+%-]/gu, ' ').trim()
const unique = values => [...new Set(values)]
const valuesFrom = text => unique([...text.matchAll(/(-?\d+(?:\.\d+)?)%/g)].map(m => Number(m[1]))).sort((a, b) => a - b)
const termsFrom = text => unique((text.match(/crit\.?\s*(?:rate|dmg|damage)|energy regen(?:eration)?|max hp/gi) ?? [])
  .map(term => norm(term).replace(/damage$/, 'dmg').replace(/regeneration$/, 'regen'))).sort()
const attackType = type => {
  const value = norm(type)
  const aliases = {
    basicatk:'basic', basicattack:'basic', heavyatk:'heavy', heavyattack:'heavy',
    resonanceskill:'skill', resonanceliberation:'liberation', introskill:'intro', outroskill:'outro'
  }
  return Object.hasOwn(aliases, value) ? aliases[value] : value
}
const list = values => values.length ? values.join(', ') : 'none'
const compareLists = (label, local, reference) => {
  if (!reference.length) return ''
  const missing = local.filter(value => !reference.includes(value))
  const extra = reference.filter(value => !local.includes(value))
  return missing.length || extra.length
    ? `; ${label} in Tacet Lab only: ${list(missing)}; reference only: ${list(extra)}`
    : `; same ${label}: ${list(local)}`
}
const signal = (local, reference) => compareLists('percent values', valuesFrom(local), valuesFrom(reference))
  + compareLists('effect terms', termsFrom(local), termsFrom(reference))

const sections = [
  `# Wuthering Waves ${version} combat review`, '',
  `Tacet Lab catalog ${previous} → ${version}, release commit \`${release}\`.`, '',
  `References: ${wt.link('Wuthering Tools', '', 'tree')} and ${calc.link('The WuWa Calculator', live, 'tree')}.`, '',
  'These comparisons flag differences for review. Display values and effect terms can differ by rank, representation, or coverage. Verify conditions, timing, scaling, and expected damage in the English game before editing the combat registry.', ''
]

for (const { file, plural, fields } of combatCatalogs) {
  const path = `${data}/${file}.generated.ts`
  const before = catalogRows(atRevision(path, parent), path)
  const after = catalogRows(atRevision(path, release), path)
  const reference = json(calculatorPaths[file])
  const sets = file === 'sonatas' ? wt.read('src/echoes/sets.ts') : ''
  const echoBuffs = file === 'echoes' ? wt.read('src/echoes/mainEchoBuffs.ts') : ''
  sections.push(`## ${plural}`, '')
  let count = 0
  for (const row of after.values()) {
    const old = before.get(row.id)
    const changes = changedFields(fields, old, row)
    if (old && !changes.length) continue
    count++
    const matches = reference.filter(entry => norm(entry.name) === norm(row.name))
    const peer = matches.find(entry => String(entry.id) === row.id) ?? (matches.length === 1 ? matches[0] : undefined)
    sections.push(`### ${safe(row.name)} (${safe(row.id)})`, '', old ? `Changed fields: ${list(changes)}.` : 'New catalog entry.')
    let localText = ''
    let calculatorText = ''
    let toolsText = ''
    let toolsLink = ''
    if (file === 'characters') {
      const localTypes = unique(row.attacks.map(hit => attackType(hit.type)))
      const directory = unique(wt.paths.filter(name => name.startsWith('src/characters/')).map(name => name.split('/')[2]))
        .find(name => norm(name) === norm(row.name))
      const attacks = wt.paths.filter(path => path.startsWith(`src/characters/${directory}/`) && /Attacks\.ts$/.test(path))
      if (directory) {
        toolsLink = wt.link(`${attacks.length} attack definition files`, `src/characters/${directory}`, 'tree')
        const types = unique(attacks.flatMap(path => [...wt.read(path).matchAll(/\btype:\s*["']([\w ]+)["']/g)].map(m => attackType(m[1]))))
        toolsLink += compareLists('attack types', localTypes, types)
      }
      const hits = peer ? damage.filter(hit => String(hit.resonatorId) === String(peer.id)) : []
      const localPairs = unique(row.attacks.map(hit => `${attackType(hit.type)}/${safe(hit.scalesWith)}`))
      const referencePairs = unique(hits.flatMap(hit => (Array.isArray(hit.skillType) ? hit.skillType : []).flatMap(type => Object.keys(hit.scaling ?? {})
        .filter(stat => hit.scaling[stat]).map(stat => `${attackType(type)}/${safe(stat)}`))))
      if (hits.length) sections.push(`- ${calc.link('Calculator damage entries', `${live}/${damagePath}`)}: ${hits.length} hit rows${compareLists('attack / scale pairs', localPairs, referencePairs)}.`)
    } else if (file === 'weapons') {
      localText = row.passiveEffects.join(' ')
      calculatorText = JSON.stringify(peer?.passive ?? '')
      const match = wt.paths.find(path => path.startsWith('src/weapons/') && norm(path.split('/').at(-1).replace(/\.ts$/, '')) === norm(row.name))
      if (match) {
        toolsLink = wt.link('Weapon definition', match)
        toolsText = wt.read(match).match(/\bpassiveValue:\s*([^\r\n]+)/)?.[1] ?? ''
      }
    } else if (file === 'sonatas') {
      localText = row.effects.map(effect => effect.description).join(' ')
      calculatorText = JSON.stringify(peer?.desc ?? '')
      const tiers = [...sets.matchAll(/^\s{2}"([^"]+) (\d+) Set": \{/gm)].filter(m => norm(m[1]) === norm(row.name))
      const supported = [peer?.twoPiece && 2, peer?.threePiece && 3, peer?.fivePiece && 5].filter(Boolean)
      sections.push(`- Piece thresholds: Tacet Lab ${list(row.effects.map(effect => effect.pieces))}, Wuthering Tools ${list(unique(tiers.map(m => Number(m[2]))))}, The WuWa Calculator structured effects ${list(supported)}.`)
      if (tiers.length) {
        toolsLink = wt.link('Set definitions', 'src/echoes/sets.ts')
        toolsText = tiers.map(m => sets.slice(m.index, sets.indexOf('\n  },', m.index) + 5)).join(' ')
      }
    } else {
      localText = row.skillDescription
      calculatorText = peer?.skillDesc ?? ''
      if (norm(echoBuffs).includes(norm(row.name))) toolsLink = wt.link('Main Echo buffs', 'src/echoes/mainEchoBuffs.ts')
    }
    sections.push(toolsLink ? `- Wuthering Tools: ${toolsLink}${signal(localText, toolsText)}.` : '- Wuthering Tools: no unambiguous entry found in the scanned definitions.')
    sections.push(peer ? `- ${calc.link('The WuWa Calculator', `${live}/${calculatorPaths[file]}`)}: entry ${safe(peer.id)}${signal(localText, calculatorText)}.`
      : '- The WuWa Calculator: no unambiguous catalog entry found.', '')
  }
  if (!count) sections.push('No new entries or changes in the scanned combat fields.', '')
}

const defenseFile = 'src/domain/combat/enemy-defense.ts'
const wtDefense = 'src/enemies/defenseLevel.ts'
const wtFormula = 'packages/formulas/src/index.ts'
const enemyPath = 'enemies/catalog.json'
const localDef = [...(atRevision(defenseFile, release).match(/baseDefenseByLevel = \{([^}]+)/)?.[1] ?? '')
  .matchAll(/\d:\s*(\d+)/g)].map(m => Number(m[1]))
const defaultDef = wt.read(wtFormula).match(/DEFAULT_ENEMY_BASE_DEF\s*=\s*(\d+)/)?.[1]
const toolsDef = [...wt.read(wtDefense).matchAll(/level:\s*\d,\s*baseDef:\s*(\d+|DEFAULT_ENEMY_BASE_DEF)/g)]
  .map(m => Number(m[1] === 'DEFAULT_ENEMY_BASE_DEF' ? defaultDef : m[1])).filter(Number.isFinite)
const gameDef = unique(json(enemyPath).map(enemy => enemy.Stats?.['1']?.def).filter(Number.isFinite)).sort((a, b) => a - b)
sections.push('## Enemy Defense Levels', '',
  `- Tacet Lab base DEF by Defense Level: ${list(localDef)}.`,
  `- ${wt.link('Wuthering Tools', wtDefense)} base DEF by Defense Level: ${list(toolsDef)}${compareLists('base DEF values', localDef, toolsDef)}.`,
  `- ${calc.link('The WuWa Calculator', `${live}/${enemyPath}`)} distinct level-1 enemy DEF values: ${list(gameDef)}${compareLists('base DEF values', localDef, gameDef)}.`, '')
writeFileSync(output, sections.join('\n'))
