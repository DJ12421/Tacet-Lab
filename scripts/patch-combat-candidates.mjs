import { execFileSync } from 'node:child_process'

export const combatCatalogs = [
  { file:'characters', singular:'Resonator', plural:'Resonators', fields:['attacks','skillIcons','skillTreeExtras','sequenceIcons','flatSkillValues'] },
  { file:'weapons', singular:'weapon', plural:'weapons', fields:['passiveName','passiveEffects'] },
  { file:'sonatas', singular:'Sonata', plural:'Sonatas', fields:['effects'] },
  { file:'echoes', singular:'Echo', plural:'Echoes', fields:['skillDescription'] }
]

export const atRevision = (file, revision = 'HEAD') =>
  execFileSync('git', ['show', `${revision}:${file}`], { encoding:'utf8', maxBuffer:32 * 1024 * 1024 })

export function catalogRows(source, file) {
  const rows = source.match(/\[\]=\s*(\[[\s\S]*?\n\])/)
  if (!rows) throw new Error(`Cannot read generated catalog ${file}`)
  return new Map(JSON.parse(rows[1]).map(row => [row.id, row]))
}

export function changedFields(fields, before, after) {
  const encode = value => JSON.stringify(value, (key, data) => key.endsWith('SourceUrl') ? undefined : data)
  return fields.filter(key => encode(before?.[key]) !== encode(after[key]))
}
