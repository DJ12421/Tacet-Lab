import { readFile, writeFile } from 'node:fs/promises'
import { catalogVersion } from './patch-version.mjs'
const version=await catalogVersion(process.argv[2]),base=`https://static.nanoka.cc/ww/${version}`
const characterCatalogPath='src/game-data/characters.generated.ts'
const priorCatalog=await readFile(characterCatalogPath,'utf8')
const priorCatalogMarker='export const generatedCharacterCatalog:GeneratedCharacterCatalogEntry[]='
const priorCatalogIndex=priorCatalog.indexOf(priorCatalogMarker)
if(priorCatalogIndex===-1)throw Error('Could not read the existing character catalog')
const priorTitleCards=new Map(JSON.parse(priorCatalog.slice(priorCatalogIndex+priorCatalogMarker.length)).map(c=>[c.id,c.titleCardSourceUrl]))
const encoreBase='https://api-v2.encore.moe/api/en'
const sources={characters:`${base}/character.json`,weapons:`${base}/weapon.json`,echoes:`${base}/echo.json`,titles:`${encoreBase}/title`}
const names=['','Freezing Frost','Molten Rift','Void Thunder','Sierra Gale','Celestial Light','Havoc Eclipse','Rejuvenating Glow','Moonlit Clouds','Lingering Tunes','Frosty Resolve','Eternal Radiance','Midnight Veil','Empyrean Anthem','Tidebreaking Courage',,'Gusts of Welkin','Windward Pilgrimage','Flaming Clawprint','Dream of the Lost','Crown of Valor','Law of Harmony',"Flamewing's Shadow",'Thread of Severed Fate','Pact of Neonlight Leap','Halo of Starry Radiance','Rite of Gilded Revelation','Trailblazing Star','Chromatic Foam','Sound of True Name','Wishes of Quiet Snowfall','Reel of Spliced Memories','Shadow of Shattered Dreams','Song of Feathered Trace',"Heart of Evil's Purge",'Lamp of Nether Road','Heart of Sworn Vigil','Flash of Electric Reflection','Flower of Tinged Yearning']
const load=async(source,attempt=0)=>{
  try{const response=await fetch(source,{signal:AbortSignal.timeout(30000)});if(!response.ok)throw Error(`catalog source ${response.status}: ${source}`);return await response.json()}
  catch(error){if(attempt>=2)throw error;await new Promise(resolve=>setTimeout(resolve,400*(attempt+1)));return load(source,attempt+1)}
}
const mapLimit=async(items,limit,mapper)=>{
  const output=new Array(items.length)
  let cursor=0
  await Promise.all(Array.from({length:Math.min(limit,items.length)},async()=>{
    while(cursor<items.length){const index=cursor++;output[index]=await mapper(items[index],index)}
  }))
  return output
}
const [rawCharacters,rawWeapons,rawEchoes,rawTitles]=await Promise.all([sources.characters,sources.weapons,sources.echoes,sources.titles].map(load))
const formatEffect=(desc='',param=[])=>desc.replace(/\{(\d+)\}/g,(_,index)=>param[Number(index)]??`{${index}}`)
const asset=p=>`https://static.nanoka.cc/assets/ww/${p.replace(/^\/Game\/Aki\/UI\//,'').split('.')[0]}.webp`
const skillInputLabels={攻击:'Basic Attack',技能1:'Resonance Skill',闪避:'Dodge',大招:'Resonance Liberation'}
const skillInputDescription=(description='',inputs=[])=>description
  .replace(/\{Cus:[^}]*\}\s*/g,'')
  .replace(/\{(\d+)\}/g,(_,index)=>skillInputLabels[inputs[Number(index)]]??inputs[Number(index)]??`{${index}}`)
const spineAsset=path=>{
  const match=String(path??'').match(/\/Portraits\/([^/]+)\/([^/.]+)/i)
  return match?`https://static.nanoka.cc/assets/ww/portraits/${match[1]}/${match[2]}`:''
}
const encoreLuckdraws={
  '1311':'C_Xin_01/c_xin_01',
  '1312':'C_SuoMing_01/c_suoming_01',
  '1512':'C_LiLi_01/c_lili_1'
}
const sonataIconFallbackBase='https://wuthering.gg/images/iconelement'
const sonataAsset=async path=>{
  const primary=asset(path)
  if((await fetch(primary,{method:'HEAD',signal:AbortSignal.timeout(30000)})).ok)return primary
  const filename=path.split('/').at(-1)?.split('.')[0]
  const fallback=`${sonataIconFallbackBase}/${filename}.png`
  if((await fetch(fallback,{method:'HEAD',signal:AbortSignal.timeout(30000)})).ok)return fallback
  const encore=`https://api-v2.encore.moe/resource/Data${path.split('.')[0]}.webp`
  if((await fetch(encore,{method:'HEAD',signal:AbortSignal.timeout(30000)})).ok)return encore
  throw Error(`Missing Sonata icon: ${path}`)
}
const elements=['','Glacio','Fusion','Electro','Aero','Spectro','Havoc']
const weaponTypes=['','Broadblade','Sword','Pistols','Gauntlets','Rectifier']
const characterDetails=await mapLimit(Object.keys(rawCharacters),8,async id=>[id,await load(`${base}/en/character/${id}.json`)])
const characterDetailById=new Map(characterDetails)
const titleDetails=await mapLimit(rawTitles.titleList??[],8,title=>load(`${encoreBase}/title/${title.Id}`))
const rawTitleAssetBase='https://raw.githubusercontent.com/alt3ri/WW_Asset/Global/UIResources/Common/Image/Com/Image'
const titleCardAsset=(image,fallback)=>{
  if(!image)return ''
  const filename=image.split('/').at(-1)?.replace(/\.webp$/i,'.png')??''
  const roleNumber=Number(filename.match(/EpithetName_Role_(\d+)/i)?.[1]??0)
  // Encore lists role 58+ composite images before publishing them; use their available character backgrounds.
  const source=roleNumber>=58&&fallback?fallback:image
  return roleNumber>0&&roleNumber<=46?`${rawTitleAssetBase}/${filename}`:source.replace('://api.encore.moe/', '://api-v2.encore.moe/').replace(/\.png$/i,'.webp')
}
const titleCardByCharacter=new Map(titleDetails.flatMap(title=>{
  const owner=title.HonorDescription?.match(/^Fully activate (.+?)(?:'s|’s) Resonance Chain$/i)?.[1]
  return owner?[[owner,title]]:[]
}))
const combatType=(skillType,name='')=>{
  if(/Outro Skill DMG/i.test(name))return 'outro'
  if(skillType==='Outro Skill')return 'outro'
  if(skillType==='Intro Skill')return 'intro'
  if(/Heavy Attack/i.test(name))return 'heavy'
  if(skillType==='Normal Attack')return 'basic'
  if(skillType==='Resonance Liberation')return 'liberation'
  return 'skill'
}
const skillLevelIndex=skillType=>skillType==='Normal Attack'?0:skillType==='Resonance Skill'?1:skillType==='Forte Circuit'?2:skillType==='Resonance Liberation'?3:skillType==='Intro Skill'?4:1
const fixedSkillValuePattern=/\b(?:sta(?:mina)?\s+cost|concerto\s+(?:regen|regeneration|recovery)|cooldown|duration|resonance(?:\s+energy)?\s+cost)\b/i
const skillInputValues=(skill,nodeId)=>Object.entries(skill.level??{}).map(([lineId,line])=>{
  const parameters=Array.isArray(line.param)?line.param:[]
  const levelCount=Math.max(1,...parameters.map(values=>Array.isArray(values)?values.length:0))
  const values=Array.from({length:levelCount},(_,levelIndex)=>{
    const levelParams=parameters.map(values=>Array.isArray(values)?values[levelIndex]??values[0]??'':values)
    return line.format?formatEffect(line.format,levelParams):String(levelParams[0]??'')
  })
  return {id:`${nodeId}-${lineId}`,skillName:skill.name??'',name:line?.name??skill.name??'',skillLevelIndex:skillLevelIndex(skill.type),values}
})
const percentageComponents=value=>[...String(value??'').matchAll(/(-?\d+(?:\.\d+)?)%\s*(?:[*×x]\s*(\d+))?/gi)].map(match=>({
  value:Number(match[1]),
  hits:Math.max(1,Number(match[2]??1))
}))
const percentageTerms=value=>percentageComponents(value).flatMap(component=>Array(component.hits).fill(component.value))
const damageLineExpression=(line,levelIndex)=>{
  const parameters=Array.isArray(line?.param)?line.param:[]
  const levelParams=parameters.map(values=>Array.isArray(values)?values[levelIndex]??values[0]??'':values)
  return line?.format?formatEffect(line.format,levelParams):String(levelParams[0]??'')
}
const damageLineHitMultipliers=line=>{
  const parameters=Array.isArray(line?.param)?line.param:[]
  const levelCount=Math.max(1,...parameters.map(values=>Array.isArray(values)?values.length:0))
  const termsByLevel=Array.from({length:levelCount},(_,levelIndex)=>percentageTerms(damageLineExpression(line,levelIndex)))
  const hitCount=Math.max(0,...termsByLevel.map(terms=>terms.length))
  return Array.from({length:hitCount},(_,hitIndex)=>termsByLevel.map(terms=>(terms[hitIndex]??0)/100))
}
const damageComponentHitMultipliers=components=>components.map(component=>(component.rate_lv??[]).map(value=>Number(value)/10000))
const damageLineValues=hitMultipliers=>{
  return hitMultipliers[0]?.map((_,levelIndex)=>hitMultipliers.reduce((total,hit)=>total+(hit[levelIndex]??0),0))??[]
}
const outroDescriptionAttack=(id,nodeId,skill)=>{
  const description=formatEffect(skill?.desc,skill?.param).replace(/<[^>]+>/g,'')
  const damageSentence=description.split(/(?<=[.!?])\s+|\n+/).find(sentence=>
    /\b(?:deal(?:s|ing)?|suffering)\b/i.test(sentence)
    && /\b(?:Aero|Electro|Fusion|Glacio|Havoc|Spectro)\s+DMG\b/i.test(sentence)
    && percentageComponents(sentence).length
  )
  if(!damageSentence)return []
  const hitMultipliers=percentageTerms(damageSentence).map(value=>[value/100])
  const multipliers=damageLineValues(hitMultipliers)
  const scalesWith=/\bDEF\b/i.test(damageSentence)?'def':/\b(?:max\s+)?HP\b/i.test(damageSentence)?'hp':'atk'
  return [{
    id:`${id}-${nodeId}-outro`,
    name:`${skill.name} - Outro Skill DMG`,
    type:'outro',
    skillLevelIndex:skillLevelIndex(skill.type),
    scalesWith,
    multipliers,
    hitMultipliers
  }]
}
// catalog source formats this as 6.11% × 6 + 24.44%, but the two damage
// components and the English in-game damage breakdown both show two hits.
const verifiedComponentHitAttacks=new Set(['1511:1:Basic Attack Stage 1 DMG'])
// catalog source's related_property is stale for these rows; the displayed English
// formulas explicitly name the actual scaling stat.
const verifiedCharacterAttackScaling=new Map([
  ['1110:2:Enrichment Healing','hp'],
  ['1209:2:Distributed Array Healing','def'],
  ['1209:7:Syntony Field Healing','def'],
  ['1505:6:Discernment DMG','hp'],
  ['1512:3:Slumberland Healing','hp'],
  ['1512:7:Heavy Attack - Woven Fairytale Healing','hp'],
  ['1512:7:Heavy Attack - Woven Phantasm Healing','hp'],
  ['1601:1:Strategic Parry Damage','def'],
  ['1601:7:Timed Counters Stage 2 DMG','def']
])
// Lily's source damage components do not follow the displayed Healing and DMG row order.
const verifiedCharacterAttackTypes=new Map([
  ['1512:7:Heavy Attack - Woven Fairytale Healing','healing'],
  ['1512:7:Heavy Attack - Woven Phantasm Healing','healing'],
  ['1512:7:Heavy Attack - Woven Phantasm DMG','heavy']
])
const characterLevels=Array.from({length:90},(_,index)=>index+1)
const characterStatsAtLevel=(detail,level)=>{
  const candidates=Object.entries(detail?.stats??{}).flatMap(([ascension,levels])=>levels[String(level)]?[{ascension:Number(ascension),stats:levels[String(level)]}]:[]).sort((a,b)=>b.ascension-a.ascension)
  const stats=candidates[0]?.stats??{}
  return {level,hp:Number(stats.life??0),atk:Number(stats.atk??0),def:Number(stats.def??0)}
}
const showcaseSkillTypes={
  normalAttack:'Normal Attack',
  resonanceSkill:'Resonance Skill',
  forteCircuit:'Forte Circuit',
  resonanceLiberation:'Resonance Liberation',
  introSkill:'Intro Skill'
}
const characters=Object.entries(rawCharacters).map(([id,c])=>{
  const detail=characterDetailById.get(id)
  const rawGender=String(detail?.chara_info?.sex??'').toLowerCase()
  const gender=rawGender==='male'||rawGender==='female'?rawGender:null
  const levelStats=characterLevels.map(level=>characterStatsAtLevel(detail,level))
  const maxStats=levelStats.at(-1)??{hp:0,atk:0,def:0}
  const skillEntries=Object.entries(detail?.skill_trees??{})
  const skills=skillEntries.map(([,node])=>node.skill??node)
  const skillAsset=(skill,fallback='')=>({name:skill?.name??fallback,description:formatEffect(skill?.desc,skill?.param),iconSourceUrl:skill?.icon?asset(skill.icon):''})
  const skillIcons=Object.fromEntries(Object.entries(showcaseSkillTypes).map(([key,type])=>{
    const skill=skills.find(candidate=>candidate.type===type)
    return [key,skillAsset(skill,type)]
  }))
  const bonusStatBranches=Object.fromEntries(Object.entries(showcaseSkillTypes).map(([key,type])=>{
    const mainEntry=skillEntries.find(([,node])=>(node.skill??node).type===type)
    let parentId=mainEntry?.[0],branch=[]
    for(let coordinate=1;coordinate<=2&&parentId;coordinate++){
      const next=skillEntries.find(([,node])=>!(node.skill??node).type&&node.coordinate===coordinate&&(node.parent_nodes??[]).map(String).includes(String(parentId)))
      if(!next)break
      branch.push(skillAsset(next[1].skill??next[1]))
      parentId=next[0]
    }
    return [key,branch]
  }))
  const skillTreeExtras={
    outroSkill:skillAsset(skills.find(candidate=>candidate.type==='Outro Skill')),
    inherentSkills:skills.filter(candidate=>candidate.type==='Inherent Skill').map(skillAsset),
    bonusStatBranches,
    tuneBreakSkill:skillAsset(skills.find(candidate=>candidate.type==='Tune Break'))
  }
  const sequenceIcons=Object.entries(detail?.chains??{}).sort(([left],[right])=>Number(left)-Number(right)).map(([sequence,chain])=>({sequence:Number(sequence),name:chain.name??`Sequence ${sequence}`,description:formatEffect(chain.desc,chain.param),iconSourceUrl:chain.icon?asset(chain.icon):''}))
  const allSkillInputs=Object.entries(detail?.skill_trees??{}).flatMap(([nodeId,node])=>skillInputValues(node.skill??node,nodeId))
  const modernGuide=detail?.forte_new??{}
  const modernGuideSections=Object.entries(modernGuide.instructions??{}).map(([sectionId,section])=>({id:sectionId,name:section.name??'Instructions',entries:Object.entries(section.desc??{}).map(([entryId,entry])=>({id:entryId,description:skillInputDescription(entry.desc,entry.input_list),imageSourceUrls:(entry.image_list??[]).map(asset)}))}))
  const legacyGuide=detail?.forte??{}
  const legacyGuideEntries=Object.entries(legacyGuide.skill_input_list??{}).map(([entryId,entry])=>({id:entryId,description:skillInputDescription(entry.desc,entry.input_list),imageSourceUrls:[]}))
  const skillInputGuide={features:(modernGuide.features?.length?modernGuide.features:legacyGuide.desc_list??[]).map(feature=>skillInputDescription(feature)),overviewImageSourceUrl:legacyGuide.icon?asset(legacyGuide.icon):'',sections:modernGuideSections.length?modernGuideSections:legacyGuideEntries.length?[{id:'instructions',name:'Instructions',entries:legacyGuideEntries}]:[]}
  const flatSkillValues=allSkillInputs.filter(value=>fixedSkillValuePattern.test(`${value.skillName} - ${value.name}`)).map(({skillName,...value})=>({...value,name:`${skillName} - ${value.name}`}))
  const attacks=Object.entries(detail?.skill_trees??{}).flatMap(([nodeId,node])=>{
    const skill=node.skill??node
    const damageEntries=Object.values(skill.damage??{})
    let damageCursor=0,attackIndex=0
    return Object.values(skill.level??{}).flatMap(line=>{
      const componentCount=Math.max(1,percentageComponents(damageLineExpression(line,0)).length)
      const components=damageEntries.slice(damageCursor,damageCursor+componentCount)
      damageCursor+=componentCount
      const attackKey=`${id}:${nodeId}:${line?.name??''}`
      const hitMultipliers=verifiedComponentHitAttacks.has(attackKey)?damageComponentHitMultipliers(components):damageLineHitMultipliers(line)
      const multipliers=damageLineValues(hitMultipliers)
      if(!multipliers.length||multipliers.some(value=>value===undefined))return []
      const damage=components[0]
      if(!damage||!['ATK','HP','DEF'].includes(damage.related_property))return []
      const name=line?.name?`${skill.name} - ${line.name}`:skill.name
      if(fixedSkillValuePattern.test(name))return []
      const isHealing=components.length>0&&components.every(component=>Number(component.element)===0)
      const type=verifiedCharacterAttackTypes.get(attackKey)??(isHealing?'healing':combatType(skill.type,name))
      return [{id:`${id}-${nodeId}-${attackIndex++}`,name,type,skillLevelIndex:skillLevelIndex(skill.type),scalesWith:verifiedCharacterAttackScaling.get(attackKey)??damage.related_property.toLowerCase(),multipliers,hitMultipliers}]
    })
  })
  const outroEntry=skillEntries.find(([,node])=>(node.skill??node).type==='Outro Skill')
  if(!attacks.some(attack=>attack.type==='outro')&&outroEntry){
    attacks.push(...outroDescriptionAttack(id,outroEntry[0],outroEntry[1].skill??outroEntry[1]))
  }
  const animatedSkin=Object.values(detail?.skin??{}).find(skin=>skin.formation_spine_skel&&skin.formation_spine_atlas)
  // catalog source's character-page "Luckdraw" viewer resolves gacha animations from
  // the character audio key. Older characters without that key do not expose a
  // Luckdraw asset, so preserve their formation Spine render as the fallback.
  const luckdrawId=String(detail?.audio??'').trim().toLowerCase()
  const formationSpineBaseUrl=spineAsset(animatedSkin?.formation_spine_skel)
  const encoreLuckdraw=encoreLuckdraws[id]
  const spineBaseUrl=encoreLuckdraw
    ? `https://api-v2.encore.moe/resource/Data/Game/Aki/UI/UIResources/UiLuckdraw/Spine/Character/${encoreLuckdraw}`
    : luckdrawId?`https://static.nanoka.cc/assets/ww/luckdraw/${luckdrawId}/${luckdrawId}`:formationSpineBaseUrl
  const roles=Object.values(detail?.tag??{}).map(tag=>tag.name).filter(Boolean)
  const title=titleCardByCharacter.get(c.en)
  // Encore can omit its composite image even when the card background is available.
  const titleCardSourceUrl=titleCardAsset(title?.Image,title?.TitleBgIcon)||priorTitleCards.get(id)||title?.TitleBgIcon||''
  return {id,name:c.en,title:detail?.chara_info?.talent_name??c.nickname??c.en,nickname:c.nickname,description:c.desc.replace(/<[^>]+>/g,''),rarity:c.rank,element:elements[c.element]??'Unknown',weaponType:weaponTypes[c.weapon]??'Unknown',role:roles[0]??'Resonator',roles,gender,baseStats:{hp:maxStats.hp,atk:maxStats.atk,def:maxStats.def,critRate:5,critDamage:150},levelStats,skillIcons,skillTreeExtras,sequenceIcons,skillInputGuide,flatSkillValues,attacks,articleUrl:`https://ww.nanoka.cc/character/${id}`,iconSourceUrl:asset(c.icon),portraitSourceUrl:asset(detail?.background??detail?.background_stand??c.icon),titleCardSourceUrl,spineSkeletonSourceUrl:spineBaseUrl?`${spineBaseUrl}.skel`:'',spineAtlasSourceUrl:spineBaseUrl?`${spineBaseUrl}.atlas`:''}
}).sort((a,b)=>a.name.localeCompare(b.name))
const weaponEntries=Object.entries(rawWeapons).filter(([,weapon])=>!/^Projection(?:\s*[-:]|\b)/i.test(weapon.en))
const weaponDetails=await mapLimit(weaponEntries.map(([id])=>id),8,async id=>[id,await load(`${base}/en/weapon/${id}.json`)])
const weaponDetailById=new Map(weaponDetails)
const weaponLevels=[1,10,20,30,40,50,60,70,80,90]
const floorWeaponAtk=value=>Math.floor(Number(value??0)+Number.EPSILON*100)
const floorWeaponStat=value=>Math.floor(Number(value??0)*10+Number.EPSILON*100)/10
const formatWeaponStat=stat=>{
  if(!stat)return ''
  const value=stat.is_percent?stat.value/100:stat.is_ratio?stat.value*100:stat.value
  return `${floorWeaponStat(value).toFixed(1).replace(/\.0$/,'')}${stat.is_percent||stat.is_ratio?'%':''}`
}
const weapons=weaponEntries.map(([id,w])=>{
  const detail=weaponDetailById.get(id),maxStats=detail?.stats?.['6']?.['90']??[]
  const secondary=maxStats[1]
  const levelStats=weaponLevels.map(level=>{
    const candidates=Object.entries(detail?.stats??{}).flatMap(([ascension,levels])=>levels[String(level)]?[{ascension:Number(ascension),stats:levels[String(level)]}]:[]).sort((a,b)=>b.ascension-a.ascension)
    const stats=candidates[0]?.stats??[]
    return {level,baseAtk:floorWeaponAtk(stats[0]?.value),secondaryStatValue:formatWeaponStat(stats[1])}
  })
  const passiveEffects=Array.from({length:5},(_,rank)=>formatEffect(detail?.effect,(detail?.param??[]).map(values=>values[rank])))
  return {id,name:w.en,description:w.desc,rarity:w.rank,type:weaponTypes[w.type]??'Unknown',baseAtk:floorWeaponAtk(maxStats[0]?.value??w.atk),secondaryStat:w.sub??secondary?.name??'Unreleased',secondaryStatValue:formatWeaponStat(secondary),levelStats,passiveName:detail?.effect_name??'',passiveEffects,articleUrl:`https://ww.nanoka.cc/weapon/${id}`,iconSourceUrl:asset(w.icon)}
}).sort((a,b)=>a.name.localeCompare(b.name))
// Corrections verified from user-provided in-game catalog evidence but not yet reflected in catalog source.
const additionalEchoSonataGroups={6000085:[1,2,3,4,5,6]}
const echoDetails=await mapLimit(Object.keys(rawEchoes),8,async id=>[id,await load(`${base}/en/echo/${id}.json`)])
const echoDetailById=new Map(echoDetails)
const groupById=new Map()
for(const [echoId,echo] of Object.entries(rawEchoes)){
  for(const groupId of echo.group){
    if(groupById.has(groupId))continue
    const detail=echoDetailById.get(echoId)?.group?.[groupId]
    if(detail?.name&&detail.icon&&Object.keys(detail.set??{}).length)groupById.set(groupId,detail)
  }
}
for(const [id,group] of groupById)names[id]??=group.name
const echoes=Object.entries(rawEchoes).map(([id,e])=>{
  const skill=echoDetailById.get(id)?.skill
  const maxSkillParams=skill?.param?.at(-1)??[]
  return {id,name:e.en,cost:e.intensity===0?1:e.intensity===1?3:4,sonatas:[...new Set([...e.group,...(additionalEchoSonataGroups[id]??[])])].map(g=>names[g]),rarities:e.rank,intensity:e.intensity,skillDescription:formatEffect(skill?.desc,maxSkillParams),articleUrl:`https://ww.nanoka.cc/echo/${id}`,iconPath:e.icon,iconSourceUrl:asset(e.icon)}
}).sort((a,b)=>a.name.localeCompare(b.name))
if(echoes.length<170||echoes.some(e=>e.sonatas.includes(undefined)))throw Error('Incomplete catalog source data')
const sonatas=names.flatMap((name,id)=>name?[{id:String(id),name,echoCount:echoes.filter(e=>e.sonatas.includes(name)).length,effects:Object.entries(groupById.get(id)?.set??{}).map(([pieces,effect])=>({pieces:Number(pieces),description:formatEffect(effect.desc,effect.param)})).sort((a,b)=>a.pieces-b.pieces)}]:[])
if(sonatas.some(sonata=>!sonata.effects.length))throw Error('Missing Sonata effects in catalog source')
const sonataIconSources=Object.fromEntries(await mapLimit(sonatas,8,async sonata=>{
  const icon=groupById.get(Number(sonata.id))?.icon
  return [sonata.name,icon?await sonataAsset(icon):'']
}))
if(characters.length<50||weapons.length<100||sonatas.length<30)throw Error('Incomplete catalog source catalogs')
const generatedAt=new Date().toISOString()
const header='// Generated by scripts/sync-catalog-data.mjs. Do not edit.\n'
const types=`${header}export interface GeneratedCharacterAttackEntry {id:string;name:string;type:'basic'|'heavy'|'skill'|'liberation'|'intro'|'outro'|'healing';skillLevelIndex:number;scalesWith:'atk'|'hp'|'def';multipliers:number[];hitMultipliers:number[][]}
export interface GeneratedCharacterSkillInputGuideEntry {id:string;description:string;imageSourceUrls:string[]}
export interface GeneratedCharacterSkillInputGuideSection {id:string;name:string;entries:GeneratedCharacterSkillInputGuideEntry[]}
export interface GeneratedCharacterSkillInputGuide {features:string[];overviewImageSourceUrl:string;sections:GeneratedCharacterSkillInputGuideSection[]}
export interface GeneratedCharacterFlatSkillValueEntry {id:string;name:string;skillLevelIndex:number;values:string[]}
export interface GeneratedCharacterLevelStats {level:number;hp:number;atk:number;def:number}
export interface GeneratedCharacterSkillAsset {name:string;description:string;iconSourceUrl:string}
export interface GeneratedCharacterSequenceAsset {sequence:number;name:string;description:string;iconSourceUrl:string}
export interface GeneratedCharacterCatalogEntry {id:string;name:string;title:string;nickname:string;description:string;rarity:number;element:string;weaponType:string;role:string;roles:string[];gender:'male'|'female'|null;baseStats:{hp:number;atk:number;def:number;critRate:number;critDamage:number};levelStats:GeneratedCharacterLevelStats[];skillIcons:{normalAttack:GeneratedCharacterSkillAsset;resonanceSkill:GeneratedCharacterSkillAsset;forteCircuit:GeneratedCharacterSkillAsset;resonanceLiberation:GeneratedCharacterSkillAsset;introSkill:GeneratedCharacterSkillAsset};skillTreeExtras:{outroSkill:GeneratedCharacterSkillAsset;inherentSkills:GeneratedCharacterSkillAsset[];bonusStatBranches:{normalAttack:GeneratedCharacterSkillAsset[];resonanceSkill:GeneratedCharacterSkillAsset[];forteCircuit:GeneratedCharacterSkillAsset[];resonanceLiberation:GeneratedCharacterSkillAsset[];introSkill:GeneratedCharacterSkillAsset[]};tuneBreakSkill:GeneratedCharacterSkillAsset};sequenceIcons:GeneratedCharacterSequenceAsset[];skillInputGuide:GeneratedCharacterSkillInputGuide;flatSkillValues:GeneratedCharacterFlatSkillValueEntry[];attacks:GeneratedCharacterAttackEntry[];articleUrl:string;iconSourceUrl:string;portraitSourceUrl:string;titleCardSourceUrl:string;spineSkeletonSourceUrl:string;spineAtlasSourceUrl:string}
export interface GeneratedCharacterSummary {id:string;name:string;title:string;nickname:string;rarity:number;element:string;weaponType:string;role:string;gender:'male'|'female'|null;articleUrl:string;iconSourceUrl:string;portraitSourceUrl:string}
export interface GeneratedWeaponLevelStats {level:number;baseAtk:number;secondaryStatValue:string}
export interface GeneratedWeaponCatalogEntry {id:string;name:string;description:string;rarity:number;type:string;baseAtk:number;secondaryStat:string;secondaryStatValue:string;levelStats:GeneratedWeaponLevelStats[];passiveName:string;passiveEffects:string[];articleUrl:string;iconSourceUrl:string}
export interface GeneratedWeaponSummary {id:string;name:string;rarity:number;type:string;baseAtk:number;secondaryStat:string;secondaryStatValue:string;articleUrl:string;iconSourceUrl:string}
export interface GeneratedSonataCatalogEntry {id:string;name:string;echoCount:number;effects:Array<{pieces:number;description:string}>}
export interface GeneratedEchoCatalogEntry {id:string;name:string;cost:1|3|4;sonatas:string[];rarities:number[];intensity:number;skillDescription:string;articleUrl:string;iconPath:string;iconSourceUrl:string}
`
const characterSummaries=characters.map(({id,name,title,nickname,rarity,element,weaponType,role,gender,articleUrl,iconSourceUrl,portraitSourceUrl})=>({id,name,title,nickname,rarity,element,weaponType,role,gender,articleUrl,iconSourceUrl,portraitSourceUrl}))
const weaponSummaries=weapons.map(({id,name,rarity,type,baseAtk,secondaryStat,secondaryStatValue,articleUrl,iconSourceUrl})=>({id,name,rarity,type,baseAtk,secondaryStat,secondaryStatValue,articleUrl,iconSourceUrl}))
await Promise.all([
  writeFile('src/game-data/catalog-types.generated.ts',types),
  writeFile(characterCatalogPath,`${header}import type { GeneratedCharacterCatalogEntry } from './catalog-types.generated'\n${priorCatalogMarker}${JSON.stringify(characters,null,2)}\n`),
  writeFile('src/game-data/character-summaries.generated.ts',`${header}import type { GeneratedCharacterSummary } from './catalog-types.generated'\nexport const generatedCharacterSummaries:GeneratedCharacterSummary[]=${JSON.stringify(characterSummaries,null,2)}\n`),
  writeFile('src/game-data/weapons.generated.ts',`${header}import type { GeneratedWeaponCatalogEntry } from './catalog-types.generated'\nexport const generatedWeaponCatalog:GeneratedWeaponCatalogEntry[]=${JSON.stringify(weapons,null,2)}\n`),
  writeFile('src/game-data/weapon-summaries.generated.ts',`${header}import type { GeneratedWeaponSummary } from './catalog-types.generated'\nexport const generatedWeaponSummaries:GeneratedWeaponSummary[]=${JSON.stringify(weaponSummaries,null,2)}\n`),
  writeFile('src/game-data/sonatas.generated.ts',`${header}import type { GeneratedSonataCatalogEntry } from './catalog-types.generated'\nexport const generatedSonataCatalog:GeneratedSonataCatalogEntry[]=${JSON.stringify(sonatas,null,2)}\nexport const generatedSonataIconSources:Record<string,string>=${JSON.stringify(sonataIconSources,null,2)}\n`),
  writeFile('src/game-data/echoes.generated.ts',`${header}import type { GeneratedEchoCatalogEntry } from './catalog-types.generated'\nexport type { GeneratedEchoCatalogEntry }\nexport { catalogProvenance as echoCatalogProvenance } from './catalog-provenance.generated'\nexport const generatedEchoCatalog:GeneratedEchoCatalogEntry[]=${JSON.stringify(echoes,null,2)}\n`),
  writeFile('src/game-data/catalog-provenance.generated.ts',`${header}export const catalogProvenance=${JSON.stringify({sources,dataVersion:version,generatedAt})} as const\n`),
  writeFile('src/game-data/catalog.generated.ts',`${header}export * from './catalog-types.generated'\nexport { generatedCharacterCatalog } from './characters.generated'\nexport { generatedCharacterSummaries } from './character-summaries.generated'\nexport { generatedWeaponCatalog } from './weapons.generated'\nexport { generatedWeaponSummaries } from './weapon-summaries.generated'\nexport { generatedSonataCatalog, generatedSonataIconSources } from './sonatas.generated'\nexport { generatedEchoCatalog } from './echoes.generated'\nexport { catalogProvenance } from './catalog-provenance.generated'\n`)
])
console.log(`Wrote ${characters.length} characters, ${weapons.length} weapons, ${sonatas.length} Sonatas, and ${echoes.length} Echoes from catalog source ${version}`)
