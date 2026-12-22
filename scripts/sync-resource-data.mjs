import { writeFile } from 'node:fs/promises'
import { catalogVersion } from './patch-version.mjs'

const version = await catalogVersion(process.argv[2])
const base = `https://static.nanoka.cc/ww/${version}`
const ascensionCaps = [20, 40, 50, 60, 70, 80]
const skillTypes = ['Normal Attack', 'Resonance Skill', 'Forte Circuit', 'Resonance Liberation', 'Intro Skill']
const sourcesByTag = {
  2: 'Currency',
  7: 'World bosses',
  8: 'Weekly bosses',
  11: 'Simulation Training',
  12: 'Simulation Training',
  13: 'Enemy drops',
  42: 'Forgery Challenges',
  45: 'Overworld gathering'
}

async function load(path) {
  const url = `${base}/${path}.json`
  const response = await fetch(url, { signal: AbortSignal.timeout(30000) })
  if (!response.ok) throw new Error(`${url} returned ${response.status}`)
  return response.json()
}

const [characterIndex, weaponIndex, items] = await Promise.all([load('character'), load('weapon'), load('en/item')])
const resourceItems = {}

function assetSource(path) {
  return `https://static.nanoka.cc/assets/ww/${path.replace(/^\/Game\/Aki\/UI\//, '').split('.')[0]}.webp`
}

function recordItem(id) {
  const item = items[id]
  if (!item?.name || !item.icon) throw new Error(`Missing name or icon for item ${id}`)
  const source = id === 41300005 ? 'Casket Delivery and quests' : item.tagnum?.map((tag) => sourcesByTag[tag]).find(Boolean)
  if (!source) throw new Error(`Missing acquisition source for item ${id}`)
  resourceItems[id] = { name: item.name, source, iconSourceUrl: assetSource(item.icon) }
}

// Currency and premium EXP items also appear as calculated results.
for (const id of [2, 43010004, 43020004]) recordItem(id)

function materials(costs = []) {
  return costs.filter(({ value }) => value > 0).map(({ key, value }) => {
    if (!resourceItems[key]) recordItem(key)
    return [key, value]
  })
}

function ascensions(rows, firstStage, maxLevel = 90) {
  return Object.fromEntries(ascensionCaps.filter((cap) => cap < maxLevel).flatMap((cap, index) => {
    const costs = materials(rows?.[index + firstStage])
    return costs.length ? [[cap, costs]] : []
  }))
}

function characterCosts(character) {
  const nodes = Object.entries(character.skill_trees ?? {})
  const skills = skillTypes.flatMap((type) => {
    const [, node] = nodes.find(([, candidate]) => candidate.skill?.type === type) ?? []
    const levels = node?.skill?.consume
    if (!levels || Object.keys(levels).length < 2) return []
    return [{
      name: type === 'Normal Attack' ? 'Basic Attack' : type,
      iconSourceUrl: node.skill.icon ? assetSource(node.skill.icon) : '',
      costs: Object.fromEntries(Object.entries(levels).map(([level, costs]) => [level, materials(costs)]))
    }]
  })
  const upgrades = nodes.flatMap(([id, node]) => {
    const inherent = node.skill?.type === 'Inherent Skill'
    if (!inherent && node.node_type !== 4) return []
    const costs = materials(inherent ? Object.values(node.skill.consume ?? {}).flat() : node.consume)
    if (!costs.length) return []
    const parent = character.skill_trees[node.parent_nodes[0]]
    const skill = (parent?.node_type === 4 ? character.skill_trees[parent.parent_nodes[0]] : parent)?.skill
    return [{
      id,
      name: node.skill.name,
      skill: inherent ? 'Forte Circuit' : skill?.type === 'Normal Attack' ? 'Basic Attack' : skill?.type,
      tier: inherent ? node.coordinate - 1 : node.coordinate,
      parentId: node.parent_nodes[0] != null ? String(node.parent_nodes[0]) : undefined,
      iconSourceUrl: node.skill.icon ? assetSource(node.skill.icon) : '',
      costs
    }]
  })
  return { exp: character.level_exp, ascensions: ascensions(character.ascensions, 1), skills, upgrades }
}

async function catalog(ids, kind, transform) {
  const entries = []
  for (let offset = 0; offset < ids.length; offset += 8) {
    entries.push(...await Promise.all(ids.slice(offset, offset + 8).map(async (id) => [
      id, transform(await load(`en/${kind}/${id}`))
    ])))
  }
  return Object.fromEntries(entries)
}

const weaponIds = Object.keys(weaponIndex).filter((id) => !/^Projection(?:\s*[-:]|\b)/i.test(weaponIndex[id].en))
const [characters, weapons] = await Promise.all([
  catalog(Object.keys(characterIndex), 'character', characterCosts),
  catalog(weaponIds, 'weapon', (weapon) => ascensions(weapon.ascensions, 0, weapon.rarity <= 2 ? 70 : 90))
])

const rows = (entries) => Object.entries(entries).map(([id, data]) => `    "${id}": ${JSON.stringify(data)}`).join(',\n')
await writeFile('src/game-data/resources.generated.json', `{
  "version": "${version}",
  "items": {
${rows(resourceItems)}
  },
  "characters": {
${rows(characters)}
  },
  "weapons": {
${rows(weapons)}
  }
}\n`)
