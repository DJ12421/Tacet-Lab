import { spawn } from 'node:child_process'
import { randomUUID } from 'node:crypto'
import { once } from 'node:events'
import { createServer } from 'node:http'
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { catalogVersion } from './patch-version.mjs'

const version = await catalogVersion()
const token = `/${randomUUID()}`
const browser = process.env.PATCH_BROWSER

function jsonAssignment(source, marker, closing) {
  const start = source.indexOf(marker)
  if (start < 0) throw new Error(`Could not find generated assignment: ${marker}`)
  const valueStart = start + marker.length
  const valueEnd = source.lastIndexOf(closing) + closing.length
  return JSON.parse(source.slice(valueStart, valueEnd))
}

const echoSource = await readFile('src/game-data/echoes.generated.ts', 'utf8')
const sonataSource = await readFile('src/game-data/sonatas.generated.ts', 'utf8')
const echoes = jsonAssignment(echoSource, 'export const generatedEchoCatalog:GeneratedEchoCatalogEntry[]=', ']')
  .filter((entry) => entry.iconSourceUrl)
  .map(({ name, cost, iconSourceUrl }) => ({ name, cost, url: iconSourceUrl }))
const sonataMarker = 'export const generatedSonataIconSources:Record<string,string>='
const sonatas = Object.entries(jsonAssignment(sonataSource, sonataMarker, '}')).map(([name, url]) => ({ name, url }))
const scriptJson = (value) => JSON.stringify(value).replaceAll('<', '\\u003c')

const html = `<!doctype html><meta charset="utf-8"><title>Generating scanner signatures</title>
<style>body{font:16px system-ui;background:#101416;color:#eef;padding:24px}progress{width:min(640px,90vw);height:24px}</style>
<h1>Generating local scanner signatures</h1><p id="status">Starting...</p><progress id="progress" value="0" max="${echoes.length + sonatas.length}"></progress>
<script type="module">
const echoes=${scriptJson(echoes)};
const sonatas=${scriptJson(sonatas)};
const status=document.querySelector('#status'), progress=document.querySelector('#progress');
function signature(image){
  const canvas=document.createElement('canvas'); canvas.width=16; canvas.height=16;
  const context=canvas.getContext('2d',{willReadFrequently:true}); context.drawImage(image,0,0,16,16);
  const pixels=context.getImageData(0,0,16,16).data, values=[], sums=[0,0,0]; let count=0;
  for(let offset=0;offset<pixels.length;offset+=4){
    const red=pixels[offset],green=pixels[offset+1],blue=pixels[offset+2];
    if(pixels[offset+3]>80&&Math.max(red,green,blue)>80&&Math.max(red,green,blue)-Math.min(red,green,blue)>35){
      sums[0]+=red;sums[1]+=green;sums[2]+=blue;count++;
    }
  }
  for(let offset=0;offset<pixels.length;offset+=4) values.push(pixels[offset+3]<32?0:(pixels[offset]*.2126+pixels[offset+1]*.7152+pixels[offset+2]*.0722)/255);
  const mean=values.reduce((sum,value)=>sum+value,0)/values.length;
  const deviation=Math.sqrt(values.reduce((sum,value)=>sum+(value-mean)**2,0)/values.length)||1;
  return {signature:values.map(value=>Math.round(Math.max(-2,Math.min(2,(value-mean)/deviation))*32)),...(count?{color:sums.map(sum=>Math.round(sum/count))}:{})};
}
async function load(item){
  for(let attempt=0;attempt<2;attempt++){
    try{
      return await new Promise((resolve,reject)=>{
        const image=new Image(); image.crossOrigin='anonymous';
        const timeout=setTimeout(()=>{image.removeAttribute('src');reject(new Error('Timed out loading '+item.url));},15000);
        image.onload=()=>{clearTimeout(timeout);try{resolve({...item,...signature(image)});}catch(error){reject(error);}};
        image.onerror=()=>{clearTimeout(timeout);reject(new Error('Failed to load '+item.url));};
        image.src=item.url+'?scanner-signatures=${version}'+(attempt?'&retry=1':'');
      });
    }catch(error){if(attempt)throw error;}
  }
}
async function mapLimit(items,limit){
  const results=new Array(items.length); let next=0,done=0;
  await Promise.all(Array.from({length:limit},async()=>{while(next<items.length){const index=next++;results[index]=await load(items[index]);done++;progress.value=done;status.textContent='Processed '+done+' of '+items.length;}}));
  return results;
}
try{
  const echoResults=await mapLimit(echoes,8);
  progress.max=echoes.length+sonatas.length; progress.value=echoes.length;
  const sonataResults=await mapLimit(sonatas,8); progress.value=progress.max;
  const response=await fetch(location.pathname,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({echoes:echoResults,sonatas:sonataResults})});
  if(!response.ok) throw new Error(await response.text()); status.textContent='Complete. This tab can close.';
}catch(error){status.textContent=error instanceof Error?error.message:String(error);await fetch(location.pathname,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({error:status.textContent})});}
</script>`

const completion = Promise.withResolvers()
const server = createServer(async (request, response) => {
  if (request.url !== token) {
    response.writeHead(404).end('Not found')
    return
  }
  if (request.method === 'GET') {
    response.writeHead(200, { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' })
    response.end(html)
    return
  }
  if (request.method === 'POST' && request.headers['content-type'] === 'application/json') {
    try {
      let body = ''
      for await (const chunk of request) {
        body += chunk
        if (body.length > 1024 * 1024) throw new Error('Scanner signature payload is too large')
      }
      const result = JSON.parse(body)
      if (result.error) throw new Error(result.error)
      const clean = (entries, expected) => {
        if (entries?.length !== expected.length) throw new Error('Incomplete scanner signatures')
        return entries.map(({ name, cost, signature, color }, index) => {
          if (name !== expected[index].name || cost !== expected[index].cost || signature?.length !== 256 || !signature.every(Number.isInteger)) {
            throw new Error(`Invalid scanner signature for ${expected[index].name}`)
          }
          return { name, ...(cost !== undefined ? { cost } : {}), signature, ...(color ? { color } : {}) }
        })
      }
      const output = `// Generated by scripts/generate-scanner-signatures.mjs. Do not edit.\nexport const scannerSignatureVersion='${version}'\nexport const generatedEchoSignatures=${JSON.stringify(clean(result.echoes, echoes))} as const\nexport const generatedSonataSignatures=${JSON.stringify(clean(result.sonatas, sonatas))} as const\n`
      await writeFile('src/game-data/scanner-signatures.generated.ts', output)
      response.writeHead(204).end(() => completion.resolve())
    } catch (error) {
      response.writeHead(400).end(error.message, () => completion.reject(error))
    }
    return
  }
  response.writeHead(404); response.end('Not found')
})

let profile, child, timeout
try {
  await once(server.listen(0, '127.0.0.1'), 'listening')
  const address = server.address()
  const url = `http://127.0.0.1:${address.port}${token}`
  if (browser) {
    profile = await mkdtemp(path.join(tmpdir(), 'tacet-signatures-'))
    child = spawn(browser, ['--headless', '--disable-background-networking', '--no-first-run', `--user-data-dir=${profile}`, url], { stdio: ['ignore', 'ignore', 'inherit'], windowsHide: true })
    child.once('error', completion.reject)
    child.once('exit', (code) => completion.reject(new Error(`Signature browser exited (${code})`)))
    timeout = setTimeout(() => completion.reject(new Error('Timed out generating scanner signatures')), 180000)
  } else {
    console.log(`Open ${url} to generate scanner signatures.`)
  }
  await completion.promise
} finally {
  clearTimeout(timeout)
  server.closeAllConnections()
  server.close()
  if (child?.pid && child.exitCode === null && child.signalCode === null) {
    const exited = once(child, 'exit')
    child.kill()
    await exited
  }
  if (profile) await rm(profile, { recursive: true, force: true, maxRetries: 8, retryDelay: 250 })
}
