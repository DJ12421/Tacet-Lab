// Character and weapon catalog IDs. Characters without a dedicated weapon are omitted.
const signatureWeaponByCharacter: Partial<Record<string, string>> = {
  '1105': '21050026', // Zhezhi
  '1107': '21030016', // Carlotta
  '1108': '21020086', // Hiyuki
  '1109': '21050086', // Lucilla
  '1110': '21050096', // Suisui
  '1205': '21020016', // Changli
  '1206': '21020036', // Brant
  '1207': '21010036', // Lupa
  '1208': '21030036', // Galbrena
  '1209': '21010066', // Mornye
  '1210': '21020076', // Aemeath
  '1211': '21050076', // Denia
  '1212': '21010076', // Jingran
  '1213': '21050126', // Anna
  '1302': '21050016', // Yinlin
  '1304': '21010026', // Jinhsi
  '1305': '21040016', // Xiangli Yao
  '1306': '21010046', // Augusta
  '1308': '21030066', // Rebecca
  '1311': '21050116', // Hsin
  '1312': '21020107', // Suoming
  '1404': '21010016', // Jiyan
  '1406': '21020046', // Rover: Aero (male)
  '1407': '21030026', // Ciaccona
  '1408': '21020046', // Rover: Aero (female)
  '1409': '21020056', // Cartethyia
  '1410': '21040046', // Iuno
  '1411': '21020066', // Qiuyuan
  '1412': '21040066', // Sigrika
  '1413': '21020106', // Qingxiao
  '1505': '21050036', // Shorekeeper
  '1506': '21050046', // Phoebe
  '1507': '21040036', // Zani
  '1508': '21010056', // Chisa
  '1509': '21030046', // Lynae
  '1510': '21040056', // Luuk Herssen
  '1511': '21030056', // Lucy
  '1512': '21030076', // Lily
  '1513': '21030086', // Lucielle
  '1603': '21020026', // Camellya
  '1606': '21040026', // Roccia
  '1607': '21050056', // Cantarella
  '1608': '21050066', // Phrolova
  '1610': '21020096'  // Yangyang: Xuanling
}

export function isSignatureWeapon(weaponId: string, characterIds: readonly string[]): boolean {
  return characterIds.some((characterId) => signatureWeaponByCharacter[characterId] === weaponId)
}

export function prioritizeSignatureWeapons<T>(weapons: T[], characterIds: readonly string[], weaponId: (weapon: T) => string): T[] {
  const priorities = new Map<string, number>()
  for (const characterId of characterIds) {
    const id = signatureWeaponByCharacter[characterId]
    if (id && !priorities.has(id)) priorities.set(id, priorities.size)
  }
  if (!priorities.size) return weapons
  const rank = (weapon: T) => priorities.get(weaponId(weapon)) ?? priorities.size
  return [...weapons].sort((left, right) => rank(left) - rank(right))
}
