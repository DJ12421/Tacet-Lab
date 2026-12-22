import { spawn } from 'node:child_process'
import { copyFile, mkdir, mkdtemp, readFile, readdir, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { catalogVersion, comparePatchVersions } from './patch-version.mjs'

const source = 'https://hw-media-cdn-mingchao.kurogame.com/akiwebsite/website2.0/json/G152/en/'
const dataDir = 'src/game-data'
const pinned = await catalogVersion()
const requested = process.argv[2]
if (!requested) throw new Error('Usage: npm run data:sync:patch -- <major.minor | --latest>')

async function officialNews(path) {
  const url = new URL(path, source)
  url.searchParams.set('t', Math.floor(Date.now() / 60000))
  const response = await fetch(url, { signal: AbortSignal.timeout(30000) })
  if (!response.ok) throw new Error(`Kuro news feed returned ${response.status}: ${url.pathname}`)
  return response.json()
}

async function latestReleasedPatch() {
  const articles = await officialNews('ArticleMenu.json')
  const notices = articles.flatMap(({ articleId, articleTitle }) => {
    const version = articleTitle?.match(/^Wuthering Waves Version (\d+\.\d+) Update Maintenance Notice\s*$/i)?.[1]
    return version && Number.isSafeInteger(articleId) ? [{ version, articleId }] : []
  }).sort((a, b) => comparePatchVersions(b.version, a.version) || b.articleId - a.articleId)
  if (!notices.length) throw new Error('No version maintenance notices found in Kuro news')
  for (const { version, articleId } of notices) {
    if (comparePatchVersions(version, pinned) <= 0) return pinned
    const article = await officialNews(`article/${articleId}.json`)
    const [, date, time] = article.articleContent?.replace(/<[^>]*>/g, '').replaceAll('&nbsp;', ' ')
      .match(/Maintenance Time:\s*\d{4}-\d\d-\d\d\s+\d\d:\d\d\s*[-–]\s*(\d{4}-\d\d-\d\d)\s+(\d\d:\d\d)\s*\(UTC\+8\)/i) ?? []
    const endsAt = Date.parse(`${date}T${time}:00+08:00`)
    if (!Number.isFinite(endsAt)) throw new Error(`Cannot read maintenance end time for ${version} (news ${articleId})`)
    if (endsAt <= Date.now()) return version
  }
  return pinned
}

const version = requested === '--latest' ? await latestReleasedPatch() : await catalogVersion(requested)
const order = comparePatchVersions(version, pinned)
if (order < 0) throw new Error(`Catalog ${pinned} is newer than requested version ${version}`)
if (order === 0 && requested === '--latest') {
  console.log(`No newer game patch is ready. Catalog is on ${pinned}.`)
  process.exit(0)
}

const browser = process.env.PATCH_BROWSER || (process.platform === 'win32' ? null : 'google-chrome')
if (!browser) throw new Error('Set PATCH_BROWSER to the path of an installed Chrome or Edge executable')
const stage = await mkdtemp(join(tmpdir(), 'tacet-patch-'))

function generate(script, ...args) {
  return new Promise((resolve, reject) => {
    const file = fileURLToPath(new URL(script, import.meta.url))
    const child = spawn(process.execPath, [file, ...args], {
      cwd: stage, env: { ...process.env, PATCH_BROWSER: browser }, stdio: 'inherit', windowsHide: true
    })
    child.once('error', reject)
    child.once('exit', (code) => code === 0 ? resolve() : reject(new Error(`${script} failed (exit ${code})`)))
  })
}

try {
  await mkdir(join(stage, dataDir), { recursive: true })
  const characterCatalog = join(dataDir, 'characters.generated.ts')
  await copyFile(characterCatalog, join(stage, characterCatalog))
  await generate('sync-catalog-data.mjs', version)
  await generate('sync-resource-data.mjs', version)
  await generate('generate-scanner-signatures.mjs')

  const dataFiles = await readdir(join(stage, dataDir))
  const updates = await Promise.all(dataFiles.map(async (name) => [join(dataDir, name), await readFile(join(stage, dataDir, name))]))
  const manifest = JSON.parse(await readFile('package.json', 'utf8'))
  const lockfile = JSON.parse(await readFile('package-lock.json', 'utf8'))
  if (manifest.version !== lockfile.version || manifest.version !== lockfile.packages[''].version) {
    throw new Error('Tacet Lab version differs between package.json and package-lock.json')
  }
  if (!manifest.version.startsWith(`${version}.`)) {
    if (comparePatchVersions(manifest.version, version) > 0) throw new Error('Site version is ahead of the requested game patch')
    manifest.version = lockfile.version = lockfile.packages[''].version = `${version}.0`
    updates.push(['package.json', `${JSON.stringify(manifest, null, 2)}\n`], ['package-lock.json', `${JSON.stringify(lockfile, null, 2)}\n`])
  }
  for (const [path, contents] of updates) await writeFile(path, contents)
  console.log(`Prepared the ${version} catalog, ascension costs, and scanner signatures for review.`)
} finally {
  await rm(stage, { recursive: true, force: true })
}
