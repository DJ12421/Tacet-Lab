import { readFile } from 'node:fs/promises'

export const patchVersionPattern = /^(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)$/

export async function catalogVersion(requested) {
  const version = requested ?? (await readFile('src/game-data/catalog-provenance.generated.ts', 'utf8'))
    .match(/"dataVersion":"([^"]+)"/)?.[1]
  if (!patchVersionPattern.test(version)) throw new Error('Expected a game version in major.minor format')
  return version
}

export function comparePatchVersions(left, right) {
  const [leftMajor, leftMinor] = left.split('.').map(Number)
  const [rightMajor, rightMinor] = right.split('.').map(Number)
  return leftMajor - rightMajor || leftMinor - rightMinor
}
