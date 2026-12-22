// Combat actions reviewed against the pinned 4.0 English catalog. See docs/combat-4.0-review.md.
import type { EchoMechanics, ReviewedCharacterSource } from '../../domain/combat'

export const reviewedCharacters40: Record<string, Omit<ReviewedCharacterSource, 'effects'>> = {
  "1213": {
    "id":"1213","sourceId":"character:1213","reviewFingerprint":"9d966a13d8b970d4d894d2e21dd7415dee6e5bdd0299f8ff29c130bbfc6c4930",
    actions: {
      "1213:1:0": {
        "id":"1213:1:0","name":"Crimson Banquet - Basic Attack - Thornrose Prelude Stage 1 DMG","group":"Normal Attack","sourceId":"character:1213:1213:1:0","reviewFingerprint":"9d966a13d8b970d4d894d2e21dd7415dee6e5bdd0299f8ff29c130bbfc6c4930","kind":"damage","damageType":"basic","element":"fusion","tags":["normal-chain"],"skillLevelIndex":0,
        formulas: {
          "1": {"kind":"damage","scaling":{"atk":1},"hits":[0.19260000000000002],"canCrit":true},
          "2": {"kind":"damage","scaling":{"atk":1},"hits":[0.2084],"canCrit":true},
          "3": {"kind":"damage","scaling":{"atk":1},"hits":[0.2242],"canCrit":true},
          "4": {"kind":"damage","scaling":{"atk":1},"hits":[0.2463],"canCrit":true},
          "5": {"kind":"damage","scaling":{"atk":1},"hits":[0.2621],"canCrit":true},
          "6": {"kind":"damage","scaling":{"atk":1},"hits":[0.2803],"canCrit":true},
          "7": {"kind":"damage","scaling":{"atk":1},"hits":[0.3056],"canCrit":true},
          "8": {"kind":"damage","scaling":{"atk":1},"hits":[0.3308],"canCrit":true},
          "9": {"kind":"damage","scaling":{"atk":1},"hits":[0.35609999999999997],"canCrit":true},
          "10": {"kind":"damage","scaling":{"atk":1},"hits":[0.38299999999999995],"canCrit":true},
          "11": {"kind":"damage","scaling":{"atk":1},"hits":[0.41450000000000004],"canCrit":true},
          "12": {"kind":"damage","scaling":{"atk":1},"hits":[0.4461],"canCrit":true},
          "13": {"kind":"damage","scaling":{"atk":1},"hits":[0.4777],"canCrit":true},
          "14": {"kind":"damage","scaling":{"atk":1},"hits":[0.5093],"canCrit":true},
          "15": {"kind":"damage","scaling":{"atk":1},"hits":[0.5409],"canCrit":true},
          "16": {"kind":"damage","scaling":{"atk":1},"hits":[0.5725],"canCrit":true},
          "17": {"kind":"damage","scaling":{"atk":1},"hits":[0.6041],"canCrit":true},
          "18": {"kind":"damage","scaling":{"atk":1},"hits":[0.6356],"canCrit":true},
          "19": {"kind":"damage","scaling":{"atk":1},"hits":[0.6672],"canCrit":true},
          "20": {"kind":"damage","scaling":{"atk":1},"hits":[0.6988],"canCrit":true}
        }
      },
      "1213:1:1": {
        "id":"1213:1:1","name":"Crimson Banquet - Basic Attack - Thornrose Prelude Stage 2 DMG","group":"Normal Attack","sourceId":"character:1213:1213:1:1","reviewFingerprint":"9d966a13d8b970d4d894d2e21dd7415dee6e5bdd0299f8ff29c130bbfc6c4930","kind":"damage","damageType":"basic","element":"fusion","tags":["normal-chain"],"skillLevelIndex":0,
        formulas: {
          "1": {"kind":"damage","scaling":{"atk":1},"hits":[0.23809999999999998,0.17859999999999998,0.17859999999999998],"canCrit":true},
          "2": {"kind":"damage","scaling":{"atk":1},"hits":[0.2577,0.19329999999999997,0.19329999999999997],"canCrit":true},
          "3": {"kind":"damage","scaling":{"atk":1},"hits":[0.2772,0.2079,0.2079],"canCrit":true},
          "4": {"kind":"damage","scaling":{"atk":1},"hits":[0.3045,0.2284,0.2284],"canCrit":true},
          "5": {"kind":"damage","scaling":{"atk":1},"hits":[0.324,0.243,0.243],"canCrit":true},
          "6": {"kind":"damage","scaling":{"atk":1},"hits":[0.3465,0.25989999999999996,0.25989999999999996],"canCrit":true},
          "7": {"kind":"damage","scaling":{"atk":1},"hits":[0.37770000000000004,0.2833,0.2833],"canCrit":true},
          "8": {"kind":"damage","scaling":{"atk":1},"hits":[0.409,0.30670000000000003,0.30670000000000003],"canCrit":true},
          "9": {"kind":"damage","scaling":{"atk":1},"hits":[0.44020000000000004,0.33020000000000005,0.33020000000000005],"canCrit":true},
          "10": {"kind":"damage","scaling":{"atk":1},"hits":[0.47340000000000004,0.355,0.355],"canCrit":true},
          "11": {"kind":"damage","scaling":{"atk":1},"hits":[0.5124,0.3843,0.3843],"canCrit":true},
          "12": {"kind":"damage","scaling":{"atk":1},"hits":[0.5515,0.41359999999999997,0.41359999999999997],"canCrit":true},
          "13": {"kind":"damage","scaling":{"atk":1},"hits":[0.5905,0.4429,0.4429],"canCrit":true},
          "14": {"kind":"damage","scaling":{"atk":1},"hits":[0.6296,0.4722,0.4722],"canCrit":true},
          "15": {"kind":"damage","scaling":{"atk":1},"hits":[0.6686,0.5015,0.5015],"canCrit":true},
          "16": {"kind":"damage","scaling":{"atk":1},"hits":[0.7076,0.5307,0.5307],"canCrit":true},
          "17": {"kind":"damage","scaling":{"atk":1},"hits":[0.7467,0.56,0.56],"canCrit":true},
          "18": {"kind":"damage","scaling":{"atk":1},"hits":[0.7857,0.5893,0.5893],"canCrit":true},
          "19": {"kind":"damage","scaling":{"atk":1},"hits":[0.8248000000000001,0.6186,0.6186],"canCrit":true},
          "20": {"kind":"damage","scaling":{"atk":1},"hits":[0.8637999999999999,0.6479,0.6479],"canCrit":true}
        }
      },
      "1213:1:2": {
        "id":"1213:1:2","name":"Crimson Banquet - Basic Attack - Thornrose Prelude Stage 3 DMG","group":"Normal Attack","sourceId":"character:1213:1213:1:2","reviewFingerprint":"9d966a13d8b970d4d894d2e21dd7415dee6e5bdd0299f8ff29c130bbfc6c4930","kind":"damage","damageType":"basic","element":"fusion","tags":["normal-chain"],"skillLevelIndex":0,
        formulas: {
          "1": {"kind":"damage","scaling":{"atk":1},"hits":[0.09,0.09,0.09,0.09,0.09,0.09,0.09,0.09,0.09,0.09,0.09,0.09,0.09,0.09,0.09,0.09,0.09,0.09,0.09,0.09],"canCrit":true},
          "2": {"kind":"damage","scaling":{"atk":1},"hits":[0.0974,0.0974,0.0974,0.0974,0.0974,0.0974,0.0974,0.0974,0.0974,0.0974,0.0974,0.0974,0.0974,0.0974,0.0974,0.0974,0.0974,0.0974,0.0974,0.0974],"canCrit":true},
          "3": {"kind":"damage","scaling":{"atk":1},"hits":[0.1048,0.1048,0.1048,0.1048,0.1048,0.1048,0.1048,0.1048,0.1048,0.1048,0.1048,0.1048,0.1048,0.1048,0.1048,0.1048,0.1048,0.1048,0.1048,0.1048],"canCrit":true},
          "4": {"kind":"damage","scaling":{"atk":1},"hits":[0.1151,0.1151,0.1151,0.1151,0.1151,0.1151,0.1151,0.1151,0.1151,0.1151,0.1151,0.1151,0.1151,0.1151,0.1151,0.1151,0.1151,0.1151,0.1151,0.1151],"canCrit":true},
          "5": {"kind":"damage","scaling":{"atk":1},"hits":[0.1225,0.1225,0.1225,0.1225,0.1225,0.1225,0.1225,0.1225,0.1225,0.1225,0.1225,0.1225,0.1225,0.1225,0.1225,0.1225,0.1225,0.1225,0.1225,0.1225],"canCrit":true},
          "6": {"kind":"damage","scaling":{"atk":1},"hits":[0.131,0.131,0.131,0.131,0.131,0.131,0.131,0.131,0.131,0.131,0.131,0.131,0.131,0.131,0.131,0.131,0.131,0.131,0.131,0.131],"canCrit":true},
          "7": {"kind":"damage","scaling":{"atk":1},"hits":[0.14279999999999998,0.14279999999999998,0.14279999999999998,0.14279999999999998,0.14279999999999998,0.14279999999999998,0.14279999999999998,0.14279999999999998,0.14279999999999998,0.14279999999999998,0.14279999999999998,0.14279999999999998,0.14279999999999998,0.14279999999999998,0.14279999999999998,0.14279999999999998,0.14279999999999998,0.14279999999999998,0.14279999999999998,0.14279999999999998],"canCrit":true},
          "8": {"kind":"damage","scaling":{"atk":1},"hits":[0.15460000000000002,0.15460000000000002,0.15460000000000002,0.15460000000000002,0.15460000000000002,0.15460000000000002,0.15460000000000002,0.15460000000000002,0.15460000000000002,0.15460000000000002,0.15460000000000002,0.15460000000000002,0.15460000000000002,0.15460000000000002,0.15460000000000002,0.15460000000000002,0.15460000000000002,0.15460000000000002,0.15460000000000002,0.15460000000000002],"canCrit":true},
          "9": {"kind":"damage","scaling":{"atk":1},"hits":[0.1664,0.1664,0.1664,0.1664,0.1664,0.1664,0.1664,0.1664,0.1664,0.1664,0.1664,0.1664,0.1664,0.1664,0.1664,0.1664,0.1664,0.1664,0.1664,0.1664],"canCrit":true},
          "10": {"kind":"damage","scaling":{"atk":1},"hits":[0.179,0.179,0.179,0.179,0.179,0.179,0.179,0.179,0.179,0.179,0.179,0.179,0.179,0.179,0.179,0.179,0.179,0.179,0.179,0.179],"canCrit":true},
          "11": {"kind":"damage","scaling":{"atk":1},"hits":[0.1937,0.1937,0.1937,0.1937,0.1937,0.1937,0.1937,0.1937,0.1937,0.1937,0.1937,0.1937,0.1937,0.1937,0.1937,0.1937,0.1937,0.1937,0.1937,0.1937],"canCrit":true},
          "12": {"kind":"damage","scaling":{"atk":1},"hits":[0.20850000000000002,0.20850000000000002,0.20850000000000002,0.20850000000000002,0.20850000000000002,0.20850000000000002,0.20850000000000002,0.20850000000000002,0.20850000000000002,0.20850000000000002,0.20850000000000002,0.20850000000000002,0.20850000000000002,0.20850000000000002,0.20850000000000002,0.20850000000000002,0.20850000000000002,0.20850000000000002,0.20850000000000002,0.20850000000000002],"canCrit":true},
          "13": {"kind":"damage","scaling":{"atk":1},"hits":[0.22329999999999997,0.22329999999999997,0.22329999999999997,0.22329999999999997,0.22329999999999997,0.22329999999999997,0.22329999999999997,0.22329999999999997,0.22329999999999997,0.22329999999999997,0.22329999999999997,0.22329999999999997,0.22329999999999997,0.22329999999999997,0.22329999999999997,0.22329999999999997,0.22329999999999997,0.22329999999999997,0.22329999999999997,0.22329999999999997],"canCrit":true},
          "14": {"kind":"damage","scaling":{"atk":1},"hits":[0.23800000000000002,0.23800000000000002,0.23800000000000002,0.23800000000000002,0.23800000000000002,0.23800000000000002,0.23800000000000002,0.23800000000000002,0.23800000000000002,0.23800000000000002,0.23800000000000002,0.23800000000000002,0.23800000000000002,0.23800000000000002,0.23800000000000002,0.23800000000000002,0.23800000000000002,0.23800000000000002,0.23800000000000002,0.23800000000000002],"canCrit":true},
          "15": {"kind":"damage","scaling":{"atk":1},"hits":[0.2528,0.2528,0.2528,0.2528,0.2528,0.2528,0.2528,0.2528,0.2528,0.2528,0.2528,0.2528,0.2528,0.2528,0.2528,0.2528,0.2528,0.2528,0.2528,0.2528],"canCrit":true},
          "16": {"kind":"damage","scaling":{"atk":1},"hits":[0.2675,0.2675,0.2675,0.2675,0.2675,0.2675,0.2675,0.2675,0.2675,0.2675,0.2675,0.2675,0.2675,0.2675,0.2675,0.2675,0.2675,0.2675,0.2675,0.2675],"canCrit":true},
          "17": {"kind":"damage","scaling":{"atk":1},"hits":[0.2823,0.2823,0.2823,0.2823,0.2823,0.2823,0.2823,0.2823,0.2823,0.2823,0.2823,0.2823,0.2823,0.2823,0.2823,0.2823,0.2823,0.2823,0.2823,0.2823],"canCrit":true},
          "18": {"kind":"damage","scaling":{"atk":1},"hits":[0.29710000000000003,0.29710000000000003,0.29710000000000003,0.29710000000000003,0.29710000000000003,0.29710000000000003,0.29710000000000003,0.29710000000000003,0.29710000000000003,0.29710000000000003,0.29710000000000003,0.29710000000000003,0.29710000000000003,0.29710000000000003,0.29710000000000003,0.29710000000000003,0.29710000000000003,0.29710000000000003,0.29710000000000003,0.29710000000000003],"canCrit":true},
          "19": {"kind":"damage","scaling":{"atk":1},"hits":[0.3118,0.3118,0.3118,0.3118,0.3118,0.3118,0.3118,0.3118,0.3118,0.3118,0.3118,0.3118,0.3118,0.3118,0.3118,0.3118,0.3118,0.3118,0.3118,0.3118],"canCrit":true},
          "20": {"kind":"damage","scaling":{"atk":1},"hits":[0.32659999999999995,0.32659999999999995,0.32659999999999995,0.32659999999999995,0.32659999999999995,0.32659999999999995,0.32659999999999995,0.32659999999999995,0.32659999999999995,0.32659999999999995,0.32659999999999995,0.32659999999999995,0.32659999999999995,0.32659999999999995,0.32659999999999995,0.32659999999999995,0.32659999999999995,0.32659999999999995,0.32659999999999995,0.32659999999999995],"canCrit":true}
        }
      },
      "1213:1:3": {
        "id":"1213:1:3","name":"Crimson Banquet - Basic Attack - Thornrose Prelude: Efflorescent DMG","group":"Normal Attack","sourceId":"character:1213:1213:1:3","reviewFingerprint":"9d966a13d8b970d4d894d2e21dd7415dee6e5bdd0299f8ff29c130bbfc6c4930","kind":"damage","damageType":"basic","element":"fusion","skillLevelIndex":0,
        formulas: {
          "1": {"kind":"damage","scaling":{"atk":1},"hits":[0.055,0.055,0.055,0.055,0.5129],"canCrit":true},
          "2": {"kind":"damage","scaling":{"atk":1},"hits":[0.059500000000000004,0.059500000000000004,0.059500000000000004,0.059500000000000004,0.5549000000000001],"canCrit":true},
          "3": {"kind":"damage","scaling":{"atk":1},"hits":[0.064,0.064,0.064,0.064,0.597],"canCrit":true},
          "4": {"kind":"damage","scaling":{"atk":1},"hits":[0.0703,0.0703,0.0703,0.0703,0.6557999999999999],"canCrit":true},
          "5": {"kind":"damage","scaling":{"atk":1},"hits":[0.0748,0.0748,0.0748,0.0748,0.6979000000000001],"canCrit":true},
          "6": {"kind":"damage","scaling":{"atk":1},"hits":[0.08,0.08,0.08,0.08,0.7463],"canCrit":true},
          "7": {"kind":"damage","scaling":{"atk":1},"hits":[0.0872,0.0872,0.0872,0.0872,0.8134999999999999],"canCrit":true},
          "8": {"kind":"damage","scaling":{"atk":1},"hits":[0.0944,0.0944,0.0944,0.0944,0.8808],"canCrit":true},
          "9": {"kind":"damage","scaling":{"atk":1},"hits":[0.1016,0.1016,0.1016,0.1016,0.9481],"canCrit":true},
          "10": {"kind":"damage","scaling":{"atk":1},"hits":[0.1093,0.1093,0.1093,0.1093,1.0195999999999998],"canCrit":true},
          "11": {"kind":"damage","scaling":{"atk":1},"hits":[0.1183,0.1183,0.1183,0.1183,1.1037000000000001],"canCrit":true},
          "12": {"kind":"damage","scaling":{"atk":1},"hits":[0.1273,0.1273,0.1273,0.1273,1.1878],"canCrit":true},
          "13": {"kind":"damage","scaling":{"atk":1},"hits":[0.1363,0.1363,0.1363,0.1363,1.2719],"canCrit":true},
          "14": {"kind":"damage","scaling":{"atk":1},"hits":[0.14529999999999998,0.14529999999999998,0.14529999999999998,0.14529999999999998,1.3559999999999999],"canCrit":true},
          "15": {"kind":"damage","scaling":{"atk":1},"hits":[0.1543,0.1543,0.1543,0.1543,1.4401],"canCrit":true},
          "16": {"kind":"damage","scaling":{"atk":1},"hits":[0.1634,0.1634,0.1634,0.1634,1.5241999999999998],"canCrit":true},
          "17": {"kind":"damage","scaling":{"atk":1},"hits":[0.1724,0.1724,0.1724,0.1724,1.6083],"canCrit":true},
          "18": {"kind":"damage","scaling":{"atk":1},"hits":[0.1814,0.1814,0.1814,0.1814,1.6924000000000001],"canCrit":true},
          "19": {"kind":"damage","scaling":{"atk":1},"hits":[0.19039999999999999,0.19039999999999999,0.19039999999999999,0.19039999999999999,1.7765],"canCrit":true},
          "20": {"kind":"damage","scaling":{"atk":1},"hits":[0.19940000000000002,0.19940000000000002,0.19940000000000002,0.19940000000000002,1.8606],"canCrit":true}
        }
      },
      "1213:1:4": {
        "id":"1213:1:4","name":"Crimson Banquet - Basic Attack - Crescent Moon Waltz Stage 1 DMG","group":"Normal Attack","sourceId":"character:1213:1213:1:4","reviewFingerprint":"9d966a13d8b970d4d894d2e21dd7415dee6e5bdd0299f8ff29c130bbfc6c4930","kind":"damage","damageType":"basic","element":"fusion","tags":["normal-chain"],"skillLevelIndex":0,
        formulas: {
          "1": {"kind":"damage","scaling":{"atk":1},"hits":[0.297],"canCrit":true},
          "2": {"kind":"damage","scaling":{"atk":1},"hits":[0.3214],"canCrit":true},
          "3": {"kind":"damage","scaling":{"atk":1},"hits":[0.3458],"canCrit":true},
          "4": {"kind":"damage","scaling":{"atk":1},"hits":[0.3799],"canCrit":true},
          "5": {"kind":"damage","scaling":{"atk":1},"hits":[0.4042],"canCrit":true},
          "6": {"kind":"damage","scaling":{"atk":1},"hits":[0.4322],"canCrit":true},
          "7": {"kind":"damage","scaling":{"atk":1},"hits":[0.47119999999999995],"canCrit":true},
          "8": {"kind":"damage","scaling":{"atk":1},"hits":[0.5101],"canCrit":true},
          "9": {"kind":"damage","scaling":{"atk":1},"hits":[0.5490999999999999],"canCrit":true},
          "10": {"kind":"damage","scaling":{"atk":1},"hits":[0.5905],"canCrit":true},
          "11": {"kind":"damage","scaling":{"atk":1},"hits":[0.6392],"canCrit":true},
          "12": {"kind":"damage","scaling":{"atk":1},"hits":[0.6879000000000001],"canCrit":true},
          "13": {"kind":"damage","scaling":{"atk":1},"hits":[0.7365999999999999],"canCrit":true},
          "14": {"kind":"damage","scaling":{"atk":1},"hits":[0.7853],"canCrit":true},
          "15": {"kind":"damage","scaling":{"atk":1},"hits":[0.8341],"canCrit":true},
          "16": {"kind":"damage","scaling":{"atk":1},"hits":[0.8828],"canCrit":true},
          "17": {"kind":"damage","scaling":{"atk":1},"hits":[0.9315000000000001],"canCrit":true},
          "18": {"kind":"damage","scaling":{"atk":1},"hits":[0.9802],"canCrit":true},
          "19": {"kind":"damage","scaling":{"atk":1},"hits":[1.0289],"canCrit":true},
          "20": {"kind":"damage","scaling":{"atk":1},"hits":[1.0776000000000001],"canCrit":true}
        }
      },
      "1213:1:5": {
        "id":"1213:1:5","name":"Crimson Banquet - Basic Attack - Crescent Moon Waltz Stage 2 DMG","group":"Normal Attack","sourceId":"character:1213:1213:1:5","reviewFingerprint":"9d966a13d8b970d4d894d2e21dd7415dee6e5bdd0299f8ff29c130bbfc6c4930","kind":"damage","damageType":"basic","element":"fusion","tags":["normal-chain"],"skillLevelIndex":0,
        formulas: {
          "1": {"kind":"damage","scaling":{"atk":1},"hits":[0.1953,0.1953,0.13019999999999998,0.13019999999999998],"canCrit":true},
          "2": {"kind":"damage","scaling":{"atk":1},"hits":[0.2114,0.2114,0.1409,0.1409],"canCrit":true},
          "3": {"kind":"damage","scaling":{"atk":1},"hits":[0.2274,0.2274,0.1516,0.1516],"canCrit":true},
          "4": {"kind":"damage","scaling":{"atk":1},"hits":[0.2498,0.2498,0.16649999999999998,0.16649999999999998],"canCrit":true},
          "5": {"kind":"damage","scaling":{"atk":1},"hits":[0.2658,0.2658,0.1772,0.1772],"canCrit":true},
          "6": {"kind":"damage","scaling":{"atk":1},"hits":[0.2842,0.2842,0.1895,0.1895],"canCrit":true},
          "7": {"kind":"damage","scaling":{"atk":1},"hits":[0.3099,0.3099,0.2066,0.2066],"canCrit":true},
          "8": {"kind":"damage","scaling":{"atk":1},"hits":[0.33549999999999996,0.33549999999999996,0.2237,0.2237],"canCrit":true},
          "9": {"kind":"damage","scaling":{"atk":1},"hits":[0.3611,0.3611,0.2408,0.2408],"canCrit":true},
          "10": {"kind":"damage","scaling":{"atk":1},"hits":[0.3883,0.3883,0.2589,0.2589],"canCrit":true},
          "11": {"kind":"damage","scaling":{"atk":1},"hits":[0.4204,0.4204,0.2803,0.2803],"canCrit":true},
          "12": {"kind":"damage","scaling":{"atk":1},"hits":[0.4524,0.4524,0.3016,0.3016],"canCrit":true},
          "13": {"kind":"damage","scaling":{"atk":1},"hits":[0.4844,0.4844,0.32299999999999995,0.32299999999999995],"canCrit":true},
          "14": {"kind":"damage","scaling":{"atk":1},"hits":[0.5164,0.5164,0.3443,0.3443],"canCrit":true},
          "15": {"kind":"damage","scaling":{"atk":1},"hits":[0.5485,0.5485,0.3657,0.3657],"canCrit":true},
          "16": {"kind":"damage","scaling":{"atk":1},"hits":[0.5805,0.5805,0.387,0.387],"canCrit":true},
          "17": {"kind":"damage","scaling":{"atk":1},"hits":[0.6125,0.6125,0.40840000000000004,0.40840000000000004],"canCrit":true},
          "18": {"kind":"damage","scaling":{"atk":1},"hits":[0.6446,0.6446,0.42969999999999997,0.42969999999999997],"canCrit":true},
          "19": {"kind":"damage","scaling":{"atk":1},"hits":[0.6766,0.6766,0.4511,0.4511],"canCrit":true},
          "20": {"kind":"damage","scaling":{"atk":1},"hits":[0.7086,0.7086,0.47240000000000004,0.47240000000000004],"canCrit":true}
        }
      },
      "1213:1:6": {
        "id":"1213:1:6","name":"Crimson Banquet - Basic Attack - Crescent Moon Waltz Stage 3 DMG","group":"Normal Attack","sourceId":"character:1213:1213:1:6","reviewFingerprint":"9d966a13d8b970d4d894d2e21dd7415dee6e5bdd0299f8ff29c130bbfc6c4930","kind":"damage","damageType":"basic","element":"fusion","tags":["normal-chain"],"skillLevelIndex":0,
        formulas: {
          "1": {"kind":"damage","scaling":{"atk":1},"hits":[0.0552,0.0552,0.0552,0.0552,0.3312],"canCrit":true},
          "2": {"kind":"damage","scaling":{"atk":1},"hits":[0.059800000000000006,0.059800000000000006,0.059800000000000006,0.059800000000000006,0.35840000000000005],"canCrit":true},
          "3": {"kind":"damage","scaling":{"atk":1},"hits":[0.0643,0.0643,0.0643,0.0643,0.3856],"canCrit":true},
          "4": {"kind":"damage","scaling":{"atk":1},"hits":[0.0706,0.0706,0.0706,0.0706,0.4236],"canCrit":true},
          "5": {"kind":"damage","scaling":{"atk":1},"hits":[0.07519999999999999,0.07519999999999999,0.07519999999999999,0.07519999999999999,0.4507],"canCrit":true},
          "6": {"kind":"damage","scaling":{"atk":1},"hits":[0.08039999999999999,0.08039999999999999,0.08039999999999999,0.08039999999999999,0.48200000000000004],"canCrit":true},
          "7": {"kind":"damage","scaling":{"atk":1},"hits":[0.0876,0.0876,0.0876,0.0876,0.5254],"canCrit":true},
          "8": {"kind":"damage","scaling":{"atk":1},"hits":[0.0949,0.0949,0.0949,0.0949,0.5689],"canCrit":true},
          "9": {"kind":"damage","scaling":{"atk":1},"hits":[0.10210000000000001,0.10210000000000001,0.10210000000000001,0.10210000000000001,0.6123],"canCrit":true},
          "10": {"kind":"damage","scaling":{"atk":1},"hits":[0.10980000000000001,0.10980000000000001,0.10980000000000001,0.10980000000000001,0.6585],"canCrit":true},
          "11": {"kind":"damage","scaling":{"atk":1},"hits":[0.1188,0.1188,0.1188,0.1188,0.7128],"canCrit":true},
          "12": {"kind":"damage","scaling":{"atk":1},"hits":[0.12789999999999999,0.12789999999999999,0.12789999999999999,0.12789999999999999,0.7670999999999999],"canCrit":true},
          "13": {"kind":"damage","scaling":{"atk":1},"hits":[0.13699999999999998,0.13699999999999998,0.13699999999999998,0.13699999999999998,0.8215],"canCrit":true},
          "14": {"kind":"damage","scaling":{"atk":1},"hits":[0.146,0.146,0.146,0.146,0.8758],"canCrit":true},
          "15": {"kind":"damage","scaling":{"atk":1},"hits":[0.1551,0.1551,0.1551,0.1551,0.9301],"canCrit":true},
          "16": {"kind":"damage","scaling":{"atk":1},"hits":[0.1641,0.1641,0.1641,0.1641,0.9843999999999999],"canCrit":true},
          "17": {"kind":"damage","scaling":{"atk":1},"hits":[0.1732,0.1732,0.1732,0.1732,1.0387],"canCrit":true},
          "18": {"kind":"damage","scaling":{"atk":1},"hits":[0.1822,0.1822,0.1822,0.1822,1.093],"canCrit":true},
          "19": {"kind":"damage","scaling":{"atk":1},"hits":[0.1913,0.1913,0.1913,0.1913,1.1474],"canCrit":true},
          "20": {"kind":"damage","scaling":{"atk":1},"hits":[0.2003,0.2003,0.2003,0.2003,1.2017],"canCrit":true}
        }
      },
      "1213:1:7": {
        "id":"1213:1:7","name":"Crimson Banquet - Basic Attack - Crescent Moon Waltz Stage 4 DMG","group":"Normal Attack","sourceId":"character:1213:1213:1:7","reviewFingerprint":"9d966a13d8b970d4d894d2e21dd7415dee6e5bdd0299f8ff29c130bbfc6c4930","kind":"damage","damageType":"basic","element":"fusion","tags":["normal-chain"],"skillLevelIndex":0,
        formulas: {
          "1": {"kind":"damage","scaling":{"atk":1},"hits":[0.0453,0.0453,0.0453,0.0453,0.42210000000000003],"canCrit":true},
          "2": {"kind":"damage","scaling":{"atk":1},"hits":[0.049,0.049,0.049,0.049,0.4568],"canCrit":true},
          "3": {"kind":"damage","scaling":{"atk":1},"hits":[0.0527,0.0527,0.0527,0.0527,0.4914],"canCrit":true},
          "4": {"kind":"damage","scaling":{"atk":1},"hits":[0.0579,0.0579,0.0579,0.0579,0.5398],"canCrit":true},
          "5": {"kind":"damage","scaling":{"atk":1},"hits":[0.0616,0.0616,0.0616,0.0616,0.5744],"canCrit":true},
          "6": {"kind":"damage","scaling":{"atk":1},"hits":[0.0659,0.0659,0.0659,0.0659,0.6142],"canCrit":true},
          "7": {"kind":"damage","scaling":{"atk":1},"hits":[0.0718,0.0718,0.0718,0.0718,0.6696],"canCrit":true},
          "8": {"kind":"damage","scaling":{"atk":1},"hits":[0.07769999999999999,0.07769999999999999,0.07769999999999999,0.07769999999999999,0.725],"canCrit":true},
          "9": {"kind":"damage","scaling":{"atk":1},"hits":[0.0837,0.0837,0.0837,0.0837,0.7804000000000001],"canCrit":true},
          "10": {"kind":"damage","scaling":{"atk":1},"hits":[0.09,0.09,0.09,0.09,0.8392000000000001],"canCrit":true},
          "11": {"kind":"damage","scaling":{"atk":1},"hits":[0.0974,0.0974,0.0974,0.0974,0.9085],"canCrit":true},
          "12": {"kind":"damage","scaling":{"atk":1},"hits":[0.1048,0.1048,0.1048,0.1048,0.9777],"canCrit":true},
          "13": {"kind":"damage","scaling":{"atk":1},"hits":[0.11220000000000001,0.11220000000000001,0.11220000000000001,0.11220000000000001,1.0469],"canCrit":true},
          "14": {"kind":"damage","scaling":{"atk":1},"hits":[0.11960000000000001,0.11960000000000001,0.11960000000000001,0.11960000000000001,1.1161],"canCrit":true},
          "15": {"kind":"damage","scaling":{"atk":1},"hits":[0.127,0.127,0.127,0.127,1.1853],"canCrit":true},
          "16": {"kind":"damage","scaling":{"atk":1},"hits":[0.13449999999999998,0.13449999999999998,0.13449999999999998,0.13449999999999998,1.2546],"canCrit":true},
          "17": {"kind":"damage","scaling":{"atk":1},"hits":[0.1419,0.1419,0.1419,0.1419,1.3237999999999999],"canCrit":true},
          "18": {"kind":"damage","scaling":{"atk":1},"hits":[0.1493,0.1493,0.1493,0.1493,1.393],"canCrit":true},
          "19": {"kind":"damage","scaling":{"atk":1},"hits":[0.1567,0.1567,0.1567,0.1567,1.4622],"canCrit":true},
          "20": {"kind":"damage","scaling":{"atk":1},"hits":[0.1641,0.1641,0.1641,0.1641,1.5315],"canCrit":true}
        }
      },
      "1213:1:8": {
        "id":"1213:1:8","name":"Crimson Banquet - Basic Attack - Crescent Moon Waltz: Overture DMG","group":"Normal Attack","sourceId":"character:1213:1213:1:8","reviewFingerprint":"9d966a13d8b970d4d894d2e21dd7415dee6e5bdd0299f8ff29c130bbfc6c4930","kind":"damage","damageType":"basic","element":"fusion","skillLevelIndex":0,
        formulas: {
          "1": {"kind":"damage","scaling":{"atk":1},"hits":[0.0395,0.0395,0.0395,0.0395,0.0395,0.4604],"canCrit":true},
          "2": {"kind":"damage","scaling":{"atk":1},"hits":[0.042699999999999995,0.042699999999999995,0.042699999999999995,0.042699999999999995,0.042699999999999995,0.49810000000000004],"canCrit":true},
          "3": {"kind":"damage","scaling":{"atk":1},"hits":[0.046,0.046,0.046,0.046,0.046,0.5359],"canCrit":true},
          "4": {"kind":"damage","scaling":{"atk":1},"hits":[0.050499999999999996,0.050499999999999996,0.050499999999999996,0.050499999999999996,0.050499999999999996,0.5887],"canCrit":true},
          "5": {"kind":"damage","scaling":{"atk":1},"hits":[0.0537,0.0537,0.0537,0.0537,0.0537,0.6265],"canCrit":true},
          "6": {"kind":"damage","scaling":{"atk":1},"hits":[0.0575,0.0575,0.0575,0.0575,0.0575,0.6698999999999999],"canCrit":true},
          "7": {"kind":"damage","scaling":{"atk":1},"hits":[0.0626,0.0626,0.0626,0.0626,0.0626,0.7303000000000001],"canCrit":true},
          "8": {"kind":"damage","scaling":{"atk":1},"hits":[0.0678,0.0678,0.0678,0.0678,0.0678,0.7906],"canCrit":true},
          "9": {"kind":"damage","scaling":{"atk":1},"hits":[0.073,0.073,0.073,0.073,0.073,0.851],"canCrit":true},
          "10": {"kind":"damage","scaling":{"atk":1},"hits":[0.0785,0.0785,0.0785,0.0785,0.0785,0.9152],"canCrit":true},
          "11": {"kind":"damage","scaling":{"atk":1},"hits":[0.085,0.085,0.085,0.085,0.085,0.9906999999999999],"canCrit":true},
          "12": {"kind":"damage","scaling":{"atk":1},"hits":[0.09140000000000001,0.09140000000000001,0.09140000000000001,0.09140000000000001,0.09140000000000001,1.0662],"canCrit":true},
          "13": {"kind":"damage","scaling":{"atk":1},"hits":[0.09789999999999999,0.09789999999999999,0.09789999999999999,0.09789999999999999,0.09789999999999999,1.1417],"canCrit":true},
          "14": {"kind":"damage","scaling":{"atk":1},"hits":[0.10439999999999999,0.10439999999999999,0.10439999999999999,0.10439999999999999,0.10439999999999999,1.2172],"canCrit":true},
          "15": {"kind":"damage","scaling":{"atk":1},"hits":[0.1108,0.1108,0.1108,0.1108,0.1108,1.2927000000000002],"canCrit":true},
          "16": {"kind":"damage","scaling":{"atk":1},"hits":[0.1173,0.1173,0.1173,0.1173,0.1173,1.3681999999999999],"canCrit":true},
          "17": {"kind":"damage","scaling":{"atk":1},"hits":[0.12380000000000001,0.12380000000000001,0.12380000000000001,0.12380000000000001,0.12380000000000001,1.4437],"canCrit":true},
          "18": {"kind":"damage","scaling":{"atk":1},"hits":[0.1303,0.1303,0.1303,0.1303,0.1303,1.5191999999999999],"canCrit":true},
          "19": {"kind":"damage","scaling":{"atk":1},"hits":[0.1367,0.1367,0.1367,0.1367,0.1367,1.5946],"canCrit":true},
          "20": {"kind":"damage","scaling":{"atk":1},"hits":[0.1432,0.1432,0.1432,0.1432,0.1432,1.6701],"canCrit":true}
        }
      },
      "1213:1:9": {
        "id":"1213:1:9","name":"Crimson Banquet - Basic Attack - Crescent Moon Waltz: Finale DMG","group":"Normal Attack","sourceId":"character:1213:1213:1:9","reviewFingerprint":"9d966a13d8b970d4d894d2e21dd7415dee6e5bdd0299f8ff29c130bbfc6c4930","kind":"damage","damageType":"basic","element":"fusion","skillLevelIndex":0,
        formulas: {
          "1": {"kind":"damage","scaling":{"atk":1},"hits":[0.2249,0.2249,0.2998],"canCrit":true},
          "2": {"kind":"damage","scaling":{"atk":1},"hits":[0.2433,0.2433,0.32439999999999997],"canCrit":true},
          "3": {"kind":"damage","scaling":{"atk":1},"hits":[0.26170000000000004,0.26170000000000004,0.349],"canCrit":true},
          "4": {"kind":"damage","scaling":{"atk":1},"hits":[0.2875,0.2875,0.3834],"canCrit":true},
          "5": {"kind":"damage","scaling":{"atk":1},"hits":[0.306,0.306,0.408],"canCrit":true},
          "6": {"kind":"damage","scaling":{"atk":1},"hits":[0.3272,0.3272,0.4362],"canCrit":true},
          "7": {"kind":"damage","scaling":{"atk":1},"hits":[0.3567,0.3567,0.4756],"canCrit":true},
          "8": {"kind":"damage","scaling":{"atk":1},"hits":[0.3862,0.3862,0.5149],"canCrit":true},
          "9": {"kind":"damage","scaling":{"atk":1},"hits":[0.4157,0.4157,0.5542],"canCrit":true},
          "10": {"kind":"damage","scaling":{"atk":1},"hits":[0.447,0.447,0.596],"canCrit":true},
          "11": {"kind":"damage","scaling":{"atk":1},"hits":[0.4839,0.4839,0.6452],"canCrit":true},
          "12": {"kind":"damage","scaling":{"atk":1},"hits":[0.5207999999999999,0.5207999999999999,0.6943],"canCrit":true},
          "13": {"kind":"damage","scaling":{"atk":1},"hits":[0.5576,0.5576,0.7434999999999999],"canCrit":true},
          "14": {"kind":"damage","scaling":{"atk":1},"hits":[0.5945,0.5945,0.7926000000000001],"canCrit":true},
          "15": {"kind":"damage","scaling":{"atk":1},"hits":[0.6314,0.6314,0.8418000000000001],"canCrit":true},
          "16": {"kind":"damage","scaling":{"atk":1},"hits":[0.6681999999999999,0.6681999999999999,0.8909999999999999],"canCrit":true},
          "17": {"kind":"damage","scaling":{"atk":1},"hits":[0.7051000000000001,0.7051000000000001,0.9401],"canCrit":true},
          "18": {"kind":"damage","scaling":{"atk":1},"hits":[0.742,0.742,0.9893000000000001],"canCrit":true},
          "19": {"kind":"damage","scaling":{"atk":1},"hits":[0.7787999999999999,0.7787999999999999,1.0384],"canCrit":true},
          "20": {"kind":"damage","scaling":{"atk":1},"hits":[0.8157,0.8157,1.0876000000000001],"canCrit":true}
        }
      },
      "1213:1:10": {
        "id":"1213:1:10","name":"Crimson Banquet - Mid-air Attack - Rosed Silverthorn DMG","group":"Normal Attack","sourceId":"character:1213:1213:1:10","reviewFingerprint":"9d966a13d8b970d4d894d2e21dd7415dee6e5bdd0299f8ff29c130bbfc6c4930","kind":"damage","damageType":"basic","element":"fusion","tags":["mid-air"],"skillLevelIndex":0,
        formulas: {
          "1": {"kind":"damage","scaling":{"atk":1},"hits":[0.5106],"canCrit":true},
          "2": {"kind":"damage","scaling":{"atk":1},"hits":[0.5525],"canCrit":true},
          "3": {"kind":"damage","scaling":{"atk":1},"hits":[0.5943999999999999],"canCrit":true},
          "4": {"kind":"damage","scaling":{"atk":1},"hits":[0.653],"canCrit":true},
          "5": {"kind":"damage","scaling":{"atk":1},"hits":[0.6949],"canCrit":true},
          "6": {"kind":"damage","scaling":{"atk":1},"hits":[0.743],"canCrit":true},
          "7": {"kind":"damage","scaling":{"atk":1},"hits":[0.81],"canCrit":true},
          "8": {"kind":"damage","scaling":{"atk":1},"hits":[0.877],"canCrit":true},
          "9": {"kind":"damage","scaling":{"atk":1},"hits":[0.9440000000000001],"canCrit":true},
          "10": {"kind":"damage","scaling":{"atk":1},"hits":[1.0151999999999999],"canCrit":true},
          "11": {"kind":"damage","scaling":{"atk":1},"hits":[1.0989],"canCrit":true},
          "12": {"kind":"damage","scaling":{"atk":1},"hits":[1.1826999999999999],"canCrit":true},
          "13": {"kind":"damage","scaling":{"atk":1},"hits":[1.2664],"canCrit":true},
          "14": {"kind":"damage","scaling":{"atk":1},"hits":[1.3500999999999999],"canCrit":true},
          "15": {"kind":"damage","scaling":{"atk":1},"hits":[1.4339],"canCrit":true},
          "16": {"kind":"damage","scaling":{"atk":1},"hits":[1.5175999999999998],"canCrit":true},
          "17": {"kind":"damage","scaling":{"atk":1},"hits":[1.6013],"canCrit":true},
          "18": {"kind":"damage","scaling":{"atk":1},"hits":[1.6850999999999998],"canCrit":true},
          "19": {"kind":"damage","scaling":{"atk":1},"hits":[1.7688],"canCrit":true},
          "20": {"kind":"damage","scaling":{"atk":1},"hits":[1.8525999999999998],"canCrit":true}
        }
      },
      "1213:1:11": {
        "id":"1213:1:11","name":"Crimson Banquet - Dodge Counter - Rosed Silverthorn DMG","group":"Normal Attack","sourceId":"character:1213:1213:1:11","reviewFingerprint":"9d966a13d8b970d4d894d2e21dd7415dee6e5bdd0299f8ff29c130bbfc6c4930","kind":"damage","damageType":"basic","element":"fusion","tags":["dodge-counter"],"skillLevelIndex":0,
        formulas: {
          "1": {"kind":"damage","scaling":{"atk":1},"hits":[0.3821,0.2866,0.2866],"canCrit":true},
          "2": {"kind":"damage","scaling":{"atk":1},"hits":[0.41350000000000003,0.31010000000000004,0.31010000000000004],"canCrit":true},
          "3": {"kind":"damage","scaling":{"atk":1},"hits":[0.4448,0.3336,0.3336],"canCrit":true},
          "4": {"kind":"damage","scaling":{"atk":1},"hits":[0.48869999999999997,0.3665,0.3665],"canCrit":true},
          "5": {"kind":"damage","scaling":{"atk":1},"hits":[0.52,0.39,0.39],"canCrit":true},
          "6": {"kind":"damage","scaling":{"atk":1},"hits":[0.556,0.41700000000000004,0.41700000000000004],"canCrit":true},
          "7": {"kind":"damage","scaling":{"atk":1},"hits":[0.6061,0.4546,0.4546],"canCrit":true},
          "8": {"kind":"damage","scaling":{"atk":1},"hits":[0.6563,0.49219999999999997,0.49219999999999997],"canCrit":true},
          "9": {"kind":"damage","scaling":{"atk":1},"hits":[0.7064,0.5297999999999999,0.5297999999999999],"canCrit":true},
          "10": {"kind":"damage","scaling":{"atk":1},"hits":[0.7597,0.5698,0.5698],"canCrit":true},
          "11": {"kind":"damage","scaling":{"atk":1},"hits":[0.8223,0.6168,0.6168],"canCrit":true},
          "12": {"kind":"damage","scaling":{"atk":1},"hits":[0.885,0.6638,0.6638],"canCrit":true},
          "13": {"kind":"damage","scaling":{"atk":1},"hits":[0.9476,0.7106999999999999,0.7106999999999999],"canCrit":true},
          "14": {"kind":"damage","scaling":{"atk":1},"hits":[1.0103,0.7576999999999999,0.7576999999999999],"canCrit":true},
          "15": {"kind":"damage","scaling":{"atk":1},"hits":[1.073,0.8047,0.8047],"canCrit":true},
          "16": {"kind":"damage","scaling":{"atk":1},"hits":[1.1356,0.8517,0.8517],"canCrit":true},
          "17": {"kind":"damage","scaling":{"atk":1},"hits":[1.1983,0.8987,0.8987],"canCrit":true},
          "18": {"kind":"damage","scaling":{"atk":1},"hits":[1.261,0.9457,0.9457],"canCrit":true},
          "19": {"kind":"damage","scaling":{"atk":1},"hits":[1.3236,0.9926999999999999,0.9926999999999999],"canCrit":true},
          "20": {"kind":"damage","scaling":{"atk":1},"hits":[1.3862999999999999,1.0397,1.0397],"canCrit":true}
        }
      },
      "1213:1:12": {
        "id":"1213:1:12","name":"Crimson Banquet - Mid-air Attack - Eclipse Phantom DMG","group":"Normal Attack","sourceId":"character:1213:1213:1:12","reviewFingerprint":"9d966a13d8b970d4d894d2e21dd7415dee6e5bdd0299f8ff29c130bbfc6c4930","kind":"damage","damageType":"basic","element":"fusion","tags":["mid-air"],"skillLevelIndex":0,
        formulas: {
          "1": {"kind":"damage","scaling":{"atk":1},"hits":[1.0089],"canCrit":true},
          "2": {"kind":"damage","scaling":{"atk":1},"hits":[1.0917000000000001],"canCrit":true},
          "3": {"kind":"damage","scaling":{"atk":1},"hits":[1.1743999999999999],"canCrit":true},
          "4": {"kind":"damage","scaling":{"atk":1},"hits":[1.2902],"canCrit":true},
          "5": {"kind":"damage","scaling":{"atk":1},"hits":[1.3730000000000002],"canCrit":true},
          "6": {"kind":"damage","scaling":{"atk":1},"hits":[1.4681],"canCrit":true},
          "7": {"kind":"damage","scaling":{"atk":1},"hits":[1.6005],"canCrit":true},
          "8": {"kind":"damage","scaling":{"atk":1},"hits":[1.7328000000000001],"canCrit":true},
          "9": {"kind":"damage","scaling":{"atk":1},"hits":[1.8652000000000002],"canCrit":true},
          "10": {"kind":"damage","scaling":{"atk":1},"hits":[2.0058000000000002],"canCrit":true},
          "11": {"kind":"damage","scaling":{"atk":1},"hits":[2.1713],"canCrit":true},
          "12": {"kind":"damage","scaling":{"atk":1},"hits":[2.3368],"canCrit":true},
          "13": {"kind":"damage","scaling":{"atk":1},"hits":[2.5022],"canCrit":true},
          "14": {"kind":"damage","scaling":{"atk":1},"hits":[2.6677],"canCrit":true},
          "15": {"kind":"damage","scaling":{"atk":1},"hits":[2.8331],"canCrit":true},
          "16": {"kind":"damage","scaling":{"atk":1},"hits":[2.9986],"canCrit":true},
          "17": {"kind":"damage","scaling":{"atk":1},"hits":[3.1641000000000004],"canCrit":true},
          "18": {"kind":"damage","scaling":{"atk":1},"hits":[3.3295],"canCrit":true},
          "19": {"kind":"damage","scaling":{"atk":1},"hits":[3.495],"canCrit":true},
          "20": {"kind":"damage","scaling":{"atk":1},"hits":[3.6604],"canCrit":true}
        }
      },
      "1213:1:13": {
        "id":"1213:1:13","name":"Crimson Banquet - Dodge Counter - Eclipse Phantom DMG","group":"Normal Attack","sourceId":"character:1213:1213:1:13","reviewFingerprint":"9d966a13d8b970d4d894d2e21dd7415dee6e5bdd0299f8ff29c130bbfc6c4930","kind":"damage","damageType":"basic","element":"fusion","tags":["dodge-counter"],"skillLevelIndex":0,
        formulas: {
          "1": {"kind":"damage","scaling":{"atk":1},"hits":[0.455,0.455,0.30329999999999996,0.30329999999999996],"canCrit":true},
          "2": {"kind":"damage","scaling":{"atk":1},"hits":[0.49229999999999996,0.49229999999999996,0.3282,0.3282],"canCrit":true},
          "3": {"kind":"damage","scaling":{"atk":1},"hits":[0.5296,0.5296,0.3531,0.3531],"canCrit":true},
          "4": {"kind":"damage","scaling":{"atk":1},"hits":[0.5818,0.5818,0.38789999999999997,0.38789999999999997],"canCrit":true},
          "5": {"kind":"damage","scaling":{"atk":1},"hits":[0.6191,0.6191,0.4128,0.4128],"canCrit":true},
          "6": {"kind":"damage","scaling":{"atk":1},"hits":[0.662,0.662,0.4414,0.4414],"canCrit":true},
          "7": {"kind":"damage","scaling":{"atk":1},"hits":[0.7217,0.7217,0.48119999999999996,0.48119999999999996],"canCrit":true},
          "8": {"kind":"damage","scaling":{"atk":1},"hits":[0.7814,0.7814,0.521,0.521],"canCrit":true},
          "9": {"kind":"damage","scaling":{"atk":1},"hits":[0.8411,0.8411,0.5608,0.5608],"canCrit":true},
          "10": {"kind":"damage","scaling":{"atk":1},"hits":[0.9045000000000001,0.9045000000000001,0.603,0.603],"canCrit":true},
          "11": {"kind":"damage","scaling":{"atk":1},"hits":[0.9791,0.9791,0.6528,0.6528],"canCrit":true},
          "12": {"kind":"damage","scaling":{"atk":1},"hits":[1.0537999999999998,1.0537999999999998,0.7025,0.7025],"canCrit":true},
          "13": {"kind":"damage","scaling":{"atk":1},"hits":[1.1284,1.1284,0.7523000000000001,0.7523000000000001],"canCrit":true},
          "14": {"kind":"damage","scaling":{"atk":1},"hits":[1.203,1.203,0.802,0.802],"canCrit":true},
          "15": {"kind":"damage","scaling":{"atk":1},"hits":[1.2776,1.2776,0.8517,0.8517],"canCrit":true},
          "16": {"kind":"damage","scaling":{"atk":1},"hits":[1.3522,1.3522,0.9015000000000001,0.9015000000000001],"canCrit":true},
          "17": {"kind":"damage","scaling":{"atk":1},"hits":[1.4268,1.4268,0.9512,0.9512],"canCrit":true},
          "18": {"kind":"damage","scaling":{"atk":1},"hits":[1.5013999999999998,1.5013999999999998,1.001,1.001],"canCrit":true},
          "19": {"kind":"damage","scaling":{"atk":1},"hits":[1.5759999999999998,1.5759999999999998,1.0507,1.0507],"canCrit":true},
          "20": {"kind":"damage","scaling":{"atk":1},"hits":[1.6506999999999998,1.6506999999999998,1.1005,1.1005],"canCrit":true}
        }
      },
      "1213:2:0": {
        "id":"1213:2:0","name":"Rosette Voracity - Resonance Skill - Rosette Voracity DMG","group":"Resonance Skill","sourceId":"character:1213:1213:2:0","reviewFingerprint":"9d966a13d8b970d4d894d2e21dd7415dee6e5bdd0299f8ff29c130bbfc6c4930","kind":"damage","damageType":"skill","element":"fusion","skillLevelIndex":1,
        formulas: {
          "1": {"kind":"damage","scaling":{"atk":1},"hits":[0.23420000000000002,0.3513],"canCrit":true},
          "2": {"kind":"damage","scaling":{"atk":1},"hits":[0.2534,0.3801],"canCrit":true},
          "3": {"kind":"damage","scaling":{"atk":1},"hits":[0.2726,0.4089],"canCrit":true},
          "4": {"kind":"damage","scaling":{"atk":1},"hits":[0.2995,0.44920000000000004],"canCrit":true},
          "5": {"kind":"damage","scaling":{"atk":1},"hits":[0.3187,0.478],"canCrit":true},
          "6": {"kind":"damage","scaling":{"atk":1},"hits":[0.3408,0.5111],"canCrit":true},
          "7": {"kind":"damage","scaling":{"atk":1},"hits":[0.3715,0.5572],"canCrit":true},
          "8": {"kind":"damage","scaling":{"atk":1},"hits":[0.4022,0.6033],"canCrit":true},
          "9": {"kind":"damage","scaling":{"atk":1},"hits":[0.4329,0.6493000000000001],"canCrit":true},
          "10": {"kind":"damage","scaling":{"atk":1},"hits":[0.4656,0.6983],"canCrit":true},
          "11": {"kind":"damage","scaling":{"atk":1},"hits":[0.504,0.7559],"canCrit":true},
          "12": {"kind":"damage","scaling":{"atk":1},"hits":[0.5424,0.8134999999999999],"canCrit":true},
          "13": {"kind":"damage","scaling":{"atk":1},"hits":[0.5808,0.8711],"canCrit":true},
          "14": {"kind":"damage","scaling":{"atk":1},"hits":[0.6192,0.9287000000000001],"canCrit":true},
          "15": {"kind":"damage","scaling":{"atk":1},"hits":[0.6575,0.9863],"canCrit":true},
          "16": {"kind":"damage","scaling":{"atk":1},"hits":[0.6959000000000001,1.0439],"canCrit":true},
          "17": {"kind":"damage","scaling":{"atk":1},"hits":[0.7343000000000001,1.1015000000000001],"canCrit":true},
          "18": {"kind":"damage","scaling":{"atk":1},"hits":[0.7726999999999999,1.1591],"canCrit":true},
          "19": {"kind":"damage","scaling":{"atk":1},"hits":[0.8111,1.2167000000000001],"canCrit":true},
          "20": {"kind":"damage","scaling":{"atk":1},"hits":[0.8495,1.2743],"canCrit":true}
        }
      },
      "1213:2:1": {
        "id":"1213:2:1","name":"Rosette Voracity - Resonance Skill - Voracity: Thorncage DMG","group":"Resonance Skill","sourceId":"character:1213:1213:2:1","reviewFingerprint":"9d966a13d8b970d4d894d2e21dd7415dee6e5bdd0299f8ff29c130bbfc6c4930","kind":"damage","damageType":"skill","element":"fusion","skillLevelIndex":1,
        formulas: {
          "1": {"kind":"damage","scaling":{"atk":1},"hits":[0.0732,0.0732,0.0732,0.32909999999999995],"canCrit":true},
          "2": {"kind":"damage","scaling":{"atk":1},"hits":[0.07919999999999999,0.07919999999999999,0.07919999999999999,0.35609999999999997],"canCrit":true},
          "3": {"kind":"damage","scaling":{"atk":1},"hits":[0.0852,0.0852,0.0852,0.3831],"canCrit":true},
          "4": {"kind":"damage","scaling":{"atk":1},"hits":[0.09359999999999999,0.09359999999999999,0.09359999999999999,0.4208],"canCrit":true},
          "5": {"kind":"damage","scaling":{"atk":1},"hits":[0.09960000000000001,0.09960000000000001,0.09960000000000001,0.44780000000000003],"canCrit":true},
          "6": {"kind":"damage","scaling":{"atk":1},"hits":[0.10640000000000001,0.10640000000000001,0.10640000000000001,0.4788],"canCrit":true},
          "7": {"kind":"damage","scaling":{"atk":1},"hits":[0.11599999999999999,0.11599999999999999,0.11599999999999999,0.522],"canCrit":true},
          "8": {"kind":"damage","scaling":{"atk":1},"hits":[0.12560000000000002,0.12560000000000002,0.12560000000000002,0.5652],"canCrit":true},
          "9": {"kind":"damage","scaling":{"atk":1},"hits":[0.1352,0.1352,0.1352,0.6083],"canCrit":true},
          "10": {"kind":"damage","scaling":{"atk":1},"hits":[0.1454,0.1454,0.1454,0.6542],"canCrit":true},
          "11": {"kind":"damage","scaling":{"atk":1},"hits":[0.1574,0.1574,0.1574,0.7081999999999999],"canCrit":true},
          "12": {"kind":"damage","scaling":{"atk":1},"hits":[0.16940000000000002,0.16940000000000002,0.16940000000000002,0.7620999999999999],"canCrit":true},
          "13": {"kind":"damage","scaling":{"atk":1},"hits":[0.1814,0.1814,0.1814,0.8161],"canCrit":true},
          "14": {"kind":"damage","scaling":{"atk":1},"hits":[0.1934,0.1934,0.1934,0.8701000000000001],"canCrit":true},
          "15": {"kind":"damage","scaling":{"atk":1},"hits":[0.2054,0.2054,0.2054,0.924],"canCrit":true},
          "16": {"kind":"damage","scaling":{"atk":1},"hits":[0.21739999999999998,0.21739999999999998,0.21739999999999998,0.978],"canCrit":true},
          "17": {"kind":"damage","scaling":{"atk":1},"hits":[0.22940000000000002,0.22940000000000002,0.22940000000000002,1.032],"canCrit":true},
          "18": {"kind":"damage","scaling":{"atk":1},"hits":[0.2414,0.2414,0.2414,1.0859],"canCrit":true},
          "19": {"kind":"damage","scaling":{"atk":1},"hits":[0.25329999999999997,0.25329999999999997,0.25329999999999997,1.1399],"canCrit":true},
          "20": {"kind":"damage","scaling":{"atk":1},"hits":[0.26530000000000004,0.26530000000000004,0.26530000000000004,1.1938],"canCrit":true}
        }
      },
      "1213:3:0": {
        "id":"1213:3:0","name":"Moonlit Kiss - Skill DMG","group":"Resonance Liberation","sourceId":"character:1213:1213:3:0","reviewFingerprint":"9d966a13d8b970d4d894d2e21dd7415dee6e5bdd0299f8ff29c130bbfc6c4930","kind":"damage","damageType":"liberation","element":"fusion","skillLevelIndex":3,
        formulas: {
          "1": {"kind":"damage","scaling":{"atk":1},"hits":[4.8],"canCrit":true},
          "2": {"kind":"damage","scaling":{"atk":1},"hits":[5.1936],"canCrit":true},
          "3": {"kind":"damage","scaling":{"atk":1},"hits":[5.5872],"canCrit":true},
          "4": {"kind":"damage","scaling":{"atk":1},"hits":[6.1383],"canCrit":true},
          "5": {"kind":"damage","scaling":{"atk":1},"hits":[6.5319],"canCrit":true},
          "6": {"kind":"damage","scaling":{"atk":1},"hits":[6.984500000000001],"canCrit":true},
          "7": {"kind":"damage","scaling":{"atk":1},"hits":[7.614299999999999],"canCrit":true},
          "8": {"kind":"damage","scaling":{"atk":1},"hits":[8.244],"canCrit":true},
          "9": {"kind":"damage","scaling":{"atk":1},"hits":[8.8738],"canCrit":true},
          "10": {"kind":"damage","scaling":{"atk":1},"hits":[9.5429],"canCrit":true},
          "11": {"kind":"damage","scaling":{"atk":1},"hits":[10.3301],"canCrit":true},
          "12": {"kind":"damage","scaling":{"atk":1},"hits":[11.1173],"canCrit":true},
          "13": {"kind":"damage","scaling":{"atk":1},"hits":[11.9045],"canCrit":true},
          "14": {"kind":"damage","scaling":{"atk":1},"hits":[12.6917],"canCrit":true},
          "15": {"kind":"damage","scaling":{"atk":1},"hits":[13.478900000000001],"canCrit":true},
          "16": {"kind":"damage","scaling":{"atk":1},"hits":[14.2661],"canCrit":true},
          "17": {"kind":"damage","scaling":{"atk":1},"hits":[15.0533],"canCrit":true},
          "18": {"kind":"damage","scaling":{"atk":1},"hits":[15.840499999999999],"canCrit":true},
          "19": {"kind":"damage","scaling":{"atk":1},"hits":[16.6277],"canCrit":true},
          "20": {"kind":"damage","scaling":{"atk":1},"hits":[17.4149],"canCrit":true}
        }
      },
      "1213:6:0": {
        "id":"1213:6:0","name":"Thornrose Bloodrite - Skill DMG","group":"Intro Skill","sourceId":"character:1213:1213:6:0","reviewFingerprint":"9d966a13d8b970d4d894d2e21dd7415dee6e5bdd0299f8ff29c130bbfc6c4930","kind":"damage","damageType":"intro","element":"fusion","skillLevelIndex":4,
        formulas: {
          "1": {"kind":"damage","scaling":{"atk":1},"hits":[0.050499999999999996,0.050499999999999996,0.050499999999999996,0.050499999999999996,0.47090000000000004],"canCrit":true},
          "2": {"kind":"damage","scaling":{"atk":1},"hits":[0.0546,0.0546,0.0546,0.0546,0.5095000000000001],"canCrit":true},
          "3": {"kind":"damage","scaling":{"atk":1},"hits":[0.0588,0.0588,0.0588,0.0588,0.5481],"canCrit":true},
          "4": {"kind":"damage","scaling":{"atk":1},"hits":[0.0646,0.0646,0.0646,0.0646,0.6021],"canCrit":true},
          "5": {"kind":"damage","scaling":{"atk":1},"hits":[0.0687,0.0687,0.0687,0.0687,0.6406999999999999],"canCrit":true},
          "6": {"kind":"damage","scaling":{"atk":1},"hits":[0.0735,0.0735,0.0735,0.0735,0.6851],"canCrit":true},
          "7": {"kind":"damage","scaling":{"atk":1},"hits":[0.0801,0.0801,0.0801,0.0801,0.7469],"canCrit":true},
          "8": {"kind":"damage","scaling":{"atk":1},"hits":[0.0867,0.0867,0.0867,0.0867,0.8087000000000001],"canCrit":true},
          "9": {"kind":"damage","scaling":{"atk":1},"hits":[0.0933,0.0933,0.0933,0.0933,0.8704999999999999],"canCrit":true},
          "10": {"kind":"damage","scaling":{"atk":1},"hits":[0.1003,0.1003,0.1003,0.1003,0.9361],"canCrit":true},
          "11": {"kind":"damage","scaling":{"atk":1},"hits":[0.10859999999999999,0.10859999999999999,0.10859999999999999,0.10859999999999999,1.0133],"canCrit":true},
          "12": {"kind":"damage","scaling":{"atk":1},"hits":[0.11689999999999999,0.11689999999999999,0.11689999999999999,0.11689999999999999,1.0905],"canCrit":true},
          "13": {"kind":"damage","scaling":{"atk":1},"hits":[0.1252,0.1252,0.1252,0.1252,1.1677],"canCrit":true},
          "14": {"kind":"damage","scaling":{"atk":1},"hits":[0.1334,0.1334,0.1334,0.1334,1.2449],"canCrit":true},
          "15": {"kind":"damage","scaling":{"atk":1},"hits":[0.1417,0.1417,0.1417,0.1417,1.3222],"canCrit":true},
          "16": {"kind":"damage","scaling":{"atk":1},"hits":[0.15,0.15,0.15,0.15,1.3994],"canCrit":true},
          "17": {"kind":"damage","scaling":{"atk":1},"hits":[0.1583,0.1583,0.1583,0.1583,1.4766],"canCrit":true},
          "18": {"kind":"damage","scaling":{"atk":1},"hits":[0.16649999999999998,0.16649999999999998,0.16649999999999998,0.16649999999999998,1.5537999999999998],"canCrit":true},
          "19": {"kind":"damage","scaling":{"atk":1},"hits":[0.1748,0.1748,0.1748,0.1748,1.631],"canCrit":true},
          "20": {"kind":"damage","scaling":{"atk":1},"hits":[0.18309999999999998,0.18309999999999998,0.18309999999999998,0.18309999999999998,1.7082],"canCrit":true}
        }
      },
      "1213:7:0": {
        "id":"1213:7:0","name":"Bloodmoon Elegy - Tune Concord Response - Bloom of Voracity DMG","group":"Forte Circuit","sourceId":"character:1213:1213:7:0","reviewFingerprint":"9d966a13d8b970d4d894d2e21dd7415dee6e5bdd0299f8ff29c130bbfc6c4930","kind":"damage","damageType":"tune-break","element":"fusion","tags":["forte"],"skillLevelIndex":2,
        formulas: {
          "1": {"kind":"tune-amp","amps":[1],"ignoresDefense":true},
          "2": {"kind":"tune-amp","amps":[1.082],"ignoresDefense":true},
          "3": {"kind":"tune-amp","amps":[1.1640000000000001],"ignoresDefense":true},
          "4": {"kind":"tune-amp","amps":[1.2788],"ignoresDefense":true},
          "5": {"kind":"tune-amp","amps":[1.3608000000000002],"ignoresDefense":true},
          "6": {"kind":"tune-amp","amps":[1.4550999999999998],"ignoresDefense":true},
          "7": {"kind":"tune-amp","amps":[1.5863],"ignoresDefense":true},
          "8": {"kind":"tune-amp","amps":[1.7175],"ignoresDefense":true},
          "9": {"kind":"tune-amp","amps":[1.8487],"ignoresDefense":true},
          "10": {"kind":"tune-amp","amps":[1.9881],"ignoresDefense":true},
          "11": {"kind":"tune-amp","amps":[2.1521],"ignoresDefense":true},
          "12": {"kind":"tune-amp","amps":[2.3161],"ignoresDefense":true},
          "13": {"kind":"tune-amp","amps":[2.4800999999999997],"ignoresDefense":true},
          "14": {"kind":"tune-amp","amps":[2.6441000000000003],"ignoresDefense":true},
          "15": {"kind":"tune-amp","amps":[2.8081],"ignoresDefense":true},
          "16": {"kind":"tune-amp","amps":[2.9720999999999997],"ignoresDefense":true},
          "17": {"kind":"tune-amp","amps":[3.1361000000000003],"ignoresDefense":true},
          "18": {"kind":"tune-amp","amps":[3.3001],"ignoresDefense":true},
          "19": {"kind":"tune-amp","amps":[3.4641],"ignoresDefense":true},
          "20": {"kind":"tune-amp","amps":[3.6281],"ignoresDefense":true}
        }
      },
      "1213:7:1": {
        "id":"1213:7:1","name":"Bloodmoon Elegy - Tune Rupture Response - Bloom of Voracity DMG","group":"Forte Circuit","sourceId":"character:1213:1213:7:1","reviewFingerprint":"9d966a13d8b970d4d894d2e21dd7415dee6e5bdd0299f8ff29c130bbfc6c4930","kind":"damage","damageType":"tune-break","element":"fusion","tags":["forte"],"skillLevelIndex":2,
        formulas: {
          "1": {"kind":"tune-amp","amps":[11.3623]},
          "2": {"kind":"tune-amp","amps":[12.2941]},
          "3": {"kind":"tune-amp","amps":[13.2258]},
          "4": {"kind":"tune-amp","amps":[14.5302]},
          "5": {"kind":"tune-amp","amps":[15.4619]},
          "6": {"kind":"tune-amp","amps":[16.5333]},
          "7": {"kind":"tune-amp","amps":[18.0241]},
          "8": {"kind":"tune-amp","amps":[19.5148]},
          "9": {"kind":"tune-amp","amps":[21.0055]},
          "10": {"kind":"tune-amp","amps":[22.5894]},
          "11": {"kind":"tune-amp","amps":[24.4529]},
          "12": {"kind":"tune-amp","amps":[26.316300000000002]},
          "13": {"kind":"tune-amp","amps":[28.179699999999997]},
          "14": {"kind":"tune-amp","amps":[30.0431]},
          "15": {"kind":"tune-amp","amps":[31.9065]},
          "16": {"kind":"tune-amp","amps":[33.7699]},
          "17": {"kind":"tune-amp","amps":[35.6334]},
          "18": {"kind":"tune-amp","amps":[37.4968]},
          "19": {"kind":"tune-amp","amps":[39.3602]},
          "20": {"kind":"tune-amp","amps":[41.2236]}
        }
      },
      "1213:7:2": {
        "id":"1213:7:2","name":"Bloodmoon Elegy - Resonance Skill - Pyre of Desire DMG","group":"Forte Circuit","sourceId":"character:1213:1213:7:2","reviewFingerprint":"9d966a13d8b970d4d894d2e21dd7415dee6e5bdd0299f8ff29c130bbfc6c4930","kind":"damage","damageType":"skill","element":"fusion","tags":["forte"],"skillLevelIndex":2,
        formulas: {
          "1": {"kind":"damage","scaling":{"atk":1},"hits":[0.10800000000000001,0.0155,0.0155,0.0155,0.0155,0.0155,0.0155,0.0155,0.8640000000000001],"canCrit":true},
          "2": {"kind":"damage","scaling":{"atk":1},"hits":[0.11689999999999999,0.0167,0.0167,0.0167,0.0167,0.0167,0.0167,0.0167,0.9349],"canCrit":true},
          "3": {"kind":"damage","scaling":{"atk":1},"hits":[0.1258,0.018000000000000002,0.018000000000000002,0.018000000000000002,0.018000000000000002,0.018000000000000002,0.018000000000000002,0.018000000000000002,1.0057],"canCrit":true},
          "4": {"kind":"damage","scaling":{"atk":1},"hits":[0.1382,0.019799999999999998,0.019799999999999998,0.019799999999999998,0.019799999999999998,0.019799999999999998,0.019799999999999998,0.019799999999999998,1.1049],"canCrit":true},
          "5": {"kind":"damage","scaling":{"atk":1},"hits":[0.147,0.021,0.021,0.021,0.021,0.021,0.021,0.021,1.1758],"canCrit":true},
          "6": {"kind":"damage","scaling":{"atk":1},"hits":[0.1572,0.0225,0.0225,0.0225,0.0225,0.0225,0.0225,0.0225,1.2573],"canCrit":true},
          "7": {"kind":"damage","scaling":{"atk":1},"hits":[0.1714,0.0245,0.0245,0.0245,0.0245,0.0245,0.0245,0.0245,1.3706],"canCrit":true},
          "8": {"kind":"damage","scaling":{"atk":1},"hits":[0.1855,0.0265,0.0265,0.0265,0.0265,0.0265,0.0265,0.0265,1.484],"canCrit":true},
          "9": {"kind":"damage","scaling":{"atk":1},"hits":[0.1997,0.0286,0.0286,0.0286,0.0286,0.0286,0.0286,0.0286,1.5973],"canCrit":true},
          "10": {"kind":"damage","scaling":{"atk":1},"hits":[0.2148,0.030699999999999998,0.030699999999999998,0.030699999999999998,0.030699999999999998,0.030699999999999998,0.030699999999999998,0.030699999999999998,1.7178],"canCrit":true},
          "11": {"kind":"damage","scaling":{"atk":1},"hits":[0.2325,0.0333,0.0333,0.0333,0.0333,0.0333,0.0333,0.0333,1.8595],"canCrit":true},
          "12": {"kind":"damage","scaling":{"atk":1},"hits":[0.2502,0.0358,0.0358,0.0358,0.0358,0.0358,0.0358,0.0358,2.0012],"canCrit":true},
          "13": {"kind":"damage","scaling":{"atk":1},"hits":[0.26789999999999997,0.0383,0.0383,0.0383,0.0383,0.0383,0.0383,0.0383,2.1429],"canCrit":true},
          "14": {"kind":"damage","scaling":{"atk":1},"hits":[0.28559999999999997,0.0408,0.0408,0.0408,0.0408,0.0408,0.0408,0.0408,2.2846],"canCrit":true},
          "15": {"kind":"damage","scaling":{"atk":1},"hits":[0.30329999999999996,0.0434,0.0434,0.0434,0.0434,0.0434,0.0434,0.0434,2.4262],"canCrit":true},
          "16": {"kind":"damage","scaling":{"atk":1},"hits":[0.321,0.045899999999999996,0.045899999999999996,0.045899999999999996,0.045899999999999996,0.045899999999999996,0.045899999999999996,0.045899999999999996,2.5679000000000003],"canCrit":true},
          "17": {"kind":"damage","scaling":{"atk":1},"hits":[0.3387,0.0484,0.0484,0.0484,0.0484,0.0484,0.0484,0.0484,2.7096],"canCrit":true},
          "18": {"kind":"damage","scaling":{"atk":1},"hits":[0.3565,0.051,0.051,0.051,0.051,0.051,0.051,0.051,2.8513],"canCrit":true},
          "19": {"kind":"damage","scaling":{"atk":1},"hits":[0.37420000000000003,0.0535,0.0535,0.0535,0.0535,0.0535,0.0535,0.0535,2.9930000000000003],"canCrit":true},
          "20": {"kind":"damage","scaling":{"atk":1},"hits":[0.39189999999999997,0.055999999999999994,0.055999999999999994,0.055999999999999994,0.055999999999999994,0.055999999999999994,0.055999999999999994,0.055999999999999994,3.1347000000000005],"canCrit":true}
        }
      },
      "1213:7:3": {
        "id":"1213:7:3","name":"Bloodmoon Elegy - Resonance Skill - Voracity: Eclipse DMG","group":"Forte Circuit","sourceId":"character:1213:1213:7:3","reviewFingerprint":"9d966a13d8b970d4d894d2e21dd7415dee6e5bdd0299f8ff29c130bbfc6c4930","kind":"damage","damageType":"basic","element":"fusion","tags":["forte"],"skillLevelIndex":2,
        formulas: {
          "1": {"kind":"damage","scaling":{"atk":1},"hits":[0.32,0.32,0.32,0.32,0.32,0.32,0.32,0.32,3.84],"canCrit":true},
          "2": {"kind":"damage","scaling":{"atk":1},"hits":[0.34630000000000005,0.34630000000000005,0.34630000000000005,0.34630000000000005,0.34630000000000005,0.34630000000000005,0.34630000000000005,0.34630000000000005,4.1549000000000005],"canCrit":true},
          "3": {"kind":"damage","scaling":{"atk":1},"hits":[0.3725,0.3725,0.3725,0.3725,0.3725,0.3725,0.3725,0.3725,4.4698],"canCrit":true},
          "4": {"kind":"damage","scaling":{"atk":1},"hits":[0.4093,0.4093,0.4093,0.4093,0.4093,0.4093,0.4093,0.4093,4.9106],"canCrit":true},
          "5": {"kind":"damage","scaling":{"atk":1},"hits":[0.4355,0.4355,0.4355,0.4355,0.4355,0.4355,0.4355,0.4355,5.225499999999999],"canCrit":true},
          "6": {"kind":"damage","scaling":{"atk":1},"hits":[0.4657,0.4657,0.4657,0.4657,0.4657,0.4657,0.4657,0.4657,5.5876],"canCrit":true},
          "7": {"kind":"damage","scaling":{"atk":1},"hits":[0.5077,0.5077,0.5077,0.5077,0.5077,0.5077,0.5077,0.5077,6.0914],"canCrit":true},
          "8": {"kind":"damage","scaling":{"atk":1},"hits":[0.5496,0.5496,0.5496,0.5496,0.5496,0.5496,0.5496,0.5496,6.5952],"canCrit":true},
          "9": {"kind":"damage","scaling":{"atk":1},"hits":[0.5916,0.5916,0.5916,0.5916,0.5916,0.5916,0.5916,0.5916,7.0991],"canCrit":true},
          "10": {"kind":"damage","scaling":{"atk":1},"hits":[0.6362,0.6362,0.6362,0.6362,0.6362,0.6362,0.6362,0.6362,7.6344],"canCrit":true},
          "11": {"kind":"damage","scaling":{"atk":1},"hits":[0.6887000000000001,0.6887000000000001,0.6887000000000001,0.6887000000000001,0.6887000000000001,0.6887000000000001,0.6887000000000001,0.6887000000000001,8.2641],"canCrit":true},
          "12": {"kind":"damage","scaling":{"atk":1},"hits":[0.7412000000000001,0.7412000000000001,0.7412000000000001,0.7412000000000001,0.7412000000000001,0.7412000000000001,0.7412000000000001,0.7412000000000001,8.8939],"canCrit":true},
          "13": {"kind":"damage","scaling":{"atk":1},"hits":[0.7937000000000001,0.7937000000000001,0.7937000000000001,0.7937000000000001,0.7937000000000001,0.7937000000000001,0.7937000000000001,0.7937000000000001,9.5236],"canCrit":true},
          "14": {"kind":"damage","scaling":{"atk":1},"hits":[0.8462000000000001,0.8462000000000001,0.8462000000000001,0.8462000000000001,0.8462000000000001,0.8462000000000001,0.8462000000000001,0.8462000000000001,10.1534],"canCrit":true},
          "15": {"kind":"damage","scaling":{"atk":1},"hits":[0.8986,0.8986,0.8986,0.8986,0.8986,0.8986,0.8986,0.8986,10.783199999999999],"canCrit":true},
          "16": {"kind":"damage","scaling":{"atk":1},"hits":[0.9511,0.9511,0.9511,0.9511,0.9511,0.9511,0.9511,0.9511,11.4129],"canCrit":true},
          "17": {"kind":"damage","scaling":{"atk":1},"hits":[1.0036,1.0036,1.0036,1.0036,1.0036,1.0036,1.0036,1.0036,12.0427],"canCrit":true},
          "18": {"kind":"damage","scaling":{"atk":1},"hits":[1.0561,1.0561,1.0561,1.0561,1.0561,1.0561,1.0561,1.0561,12.6724],"canCrit":true},
          "19": {"kind":"damage","scaling":{"atk":1},"hits":[1.1086,1.1086,1.1086,1.1086,1.1086,1.1086,1.1086,1.1086,13.302200000000001],"canCrit":true},
          "20": {"kind":"damage","scaling":{"atk":1},"hits":[1.161,1.161,1.161,1.161,1.161,1.161,1.161,1.161,13.932],"canCrit":true}
        }
      },
      "1213:7:4": {
        "id":"1213:7:4","name":"Bloodmoon Elegy - Resonance Skill - Voracity: Evernight DMG","group":"Forte Circuit","sourceId":"character:1213:1213:7:4","reviewFingerprint":"9d966a13d8b970d4d894d2e21dd7415dee6e5bdd0299f8ff29c130bbfc6c4930","kind":"damage","damageType":"basic","element":"fusion","tags":["forte"],"skillLevelIndex":2,
        formulas: {
          "1": {"kind":"damage","scaling":{"atk":1},"hits":[0.08,0.08,0.08,0.08,0.08,0.08,0.08,0.08,0.96],"canCrit":true},
          "2": {"kind":"damage","scaling":{"atk":1},"hits":[0.0866,0.0866,0.0866,0.0866,0.0866,0.0866,0.0866,0.0866,1.0388],"canCrit":true},
          "3": {"kind":"damage","scaling":{"atk":1},"hits":[0.0932,0.0932,0.0932,0.0932,0.0932,0.0932,0.0932,0.0932,1.1175],"canCrit":true},
          "4": {"kind":"damage","scaling":{"atk":1},"hits":[0.1024,0.1024,0.1024,0.1024,0.1024,0.1024,0.1024,0.1024,1.2277],"canCrit":true},
          "5": {"kind":"damage","scaling":{"atk":1},"hits":[0.10890000000000001,0.10890000000000001,0.10890000000000001,0.10890000000000001,0.10890000000000001,0.10890000000000001,0.10890000000000001,0.10890000000000001,1.3063999999999998],"canCrit":true},
          "6": {"kind":"damage","scaling":{"atk":1},"hits":[0.1165,0.1165,0.1165,0.1165,0.1165,0.1165,0.1165,0.1165,1.3969],"canCrit":true},
          "7": {"kind":"damage","scaling":{"atk":1},"hits":[0.127,0.127,0.127,0.127,0.127,0.127,0.127,0.127,1.5229],"canCrit":true},
          "8": {"kind":"damage","scaling":{"atk":1},"hits":[0.1374,0.1374,0.1374,0.1374,0.1374,0.1374,0.1374,0.1374,1.6488],"canCrit":true},
          "9": {"kind":"damage","scaling":{"atk":1},"hits":[0.1479,0.1479,0.1479,0.1479,0.1479,0.1479,0.1479,0.1479,1.7748],"canCrit":true},
          "10": {"kind":"damage","scaling":{"atk":1},"hits":[0.1591,0.1591,0.1591,0.1591,0.1591,0.1591,0.1591,0.1591,1.9086],"canCrit":true},
          "11": {"kind":"damage","scaling":{"atk":1},"hits":[0.1722,0.1722,0.1722,0.1722,0.1722,0.1722,0.1722,0.1722,2.0661],"canCrit":true},
          "12": {"kind":"damage","scaling":{"atk":1},"hits":[0.18530000000000002,0.18530000000000002,0.18530000000000002,0.18530000000000002,0.18530000000000002,0.18530000000000002,0.18530000000000002,0.18530000000000002,2.2235],"canCrit":true},
          "13": {"kind":"damage","scaling":{"atk":1},"hits":[0.1985,0.1985,0.1985,0.1985,0.1985,0.1985,0.1985,0.1985,2.3809],"canCrit":true},
          "14": {"kind":"damage","scaling":{"atk":1},"hits":[0.2116,0.2116,0.2116,0.2116,0.2116,0.2116,0.2116,0.2116,2.5384],"canCrit":true},
          "15": {"kind":"damage","scaling":{"atk":1},"hits":[0.22469999999999998,0.22469999999999998,0.22469999999999998,0.22469999999999998,0.22469999999999998,0.22469999999999998,0.22469999999999998,0.22469999999999998,2.6957999999999998],"canCrit":true},
          "16": {"kind":"damage","scaling":{"atk":1},"hits":[0.2378,0.2378,0.2378,0.2378,0.2378,0.2378,0.2378,0.2378,2.8533],"canCrit":true},
          "17": {"kind":"damage","scaling":{"atk":1},"hits":[0.2509,0.2509,0.2509,0.2509,0.2509,0.2509,0.2509,0.2509,3.0107],"canCrit":true},
          "18": {"kind":"damage","scaling":{"atk":1},"hits":[0.2641,0.2641,0.2641,0.2641,0.2641,0.2641,0.2641,0.2641,3.1681],"canCrit":true},
          "19": {"kind":"damage","scaling":{"atk":1},"hits":[0.2772,0.2772,0.2772,0.2772,0.2772,0.2772,0.2772,0.2772,3.3256],"canCrit":true},
          "20": {"kind":"damage","scaling":{"atk":1},"hits":[0.2903,0.2903,0.2903,0.2903,0.2903,0.2903,0.2903,0.2903,3.483],"canCrit":true}
        }
      }
    }
  },
  "1513": {
    "id":"1513","sourceId":"character:1513","reviewFingerprint":"48087fbee8f26f0447152f0626d55eb82d1fa879203bad85df10cdef66e8bcf2",
    actions: {
      "1513:1:0": {
        "id":"1513:1:0","name":"Take the Bait - Basic Attack - Rod Technique Stage 1 DMG","group":"Normal Attack","sourceId":"character:1513:1513:1:0","reviewFingerprint":"48087fbee8f26f0447152f0626d55eb82d1fa879203bad85df10cdef66e8bcf2","kind":"damage","damageType":"basic","element":"spectro","tags":["normal-chain"],"skillLevelIndex":0,
        formulas: {
          "1": {"kind":"damage","scaling":{"atk":1},"hits":[0.1967,0.0984,0.0984],"canCrit":true},
          "2": {"kind":"damage","scaling":{"atk":1},"hits":[0.21289999999999998,0.1065,0.1065],"canCrit":true},
          "3": {"kind":"damage","scaling":{"atk":1},"hits":[0.22899999999999998,0.11449999999999999,0.11449999999999999],"canCrit":true},
          "4": {"kind":"damage","scaling":{"atk":1},"hits":[0.2516,0.1258,0.1258],"canCrit":true},
          "5": {"kind":"damage","scaling":{"atk":1},"hits":[0.2677,0.13390000000000002,0.13390000000000002],"canCrit":true},
          "6": {"kind":"damage","scaling":{"atk":1},"hits":[0.2863,0.1432,0.1432],"canCrit":true},
          "7": {"kind":"damage","scaling":{"atk":1},"hits":[0.3121,0.1561,0.1561],"canCrit":true},
          "8": {"kind":"damage","scaling":{"atk":1},"hits":[0.3379,0.16899999999999998,0.16899999999999998],"canCrit":true},
          "9": {"kind":"damage","scaling":{"atk":1},"hits":[0.36369999999999997,0.1819,0.1819],"canCrit":true},
          "10": {"kind":"damage","scaling":{"atk":1},"hits":[0.3911,0.1956,0.1956],"canCrit":true},
          "11": {"kind":"damage","scaling":{"atk":1},"hits":[0.42340000000000005,0.21170000000000003,0.21170000000000003],"canCrit":true},
          "12": {"kind":"damage","scaling":{"atk":1},"hits":[0.4556,0.2278,0.2278],"canCrit":true},
          "13": {"kind":"damage","scaling":{"atk":1},"hits":[0.4879,0.244,0.244],"canCrit":true},
          "14": {"kind":"damage","scaling":{"atk":1},"hits":[0.5201,0.2601,0.2601],"canCrit":true},
          "15": {"kind":"damage","scaling":{"atk":1},"hits":[0.5524,0.2762,0.2762],"canCrit":true},
          "16": {"kind":"damage","scaling":{"atk":1},"hits":[0.5847,0.2924,0.2924],"canCrit":true},
          "17": {"kind":"damage","scaling":{"atk":1},"hits":[0.6169,0.3085,0.3085],"canCrit":true},
          "18": {"kind":"damage","scaling":{"atk":1},"hits":[0.6492,0.3246,0.3246],"canCrit":true},
          "19": {"kind":"damage","scaling":{"atk":1},"hits":[0.6814,0.3407,0.3407],"canCrit":true},
          "20": {"kind":"damage","scaling":{"atk":1},"hits":[0.7137,0.3569,0.3569],"canCrit":true}
        }
      },
      "1513:1:1": {
        "id":"1513:1:1","name":"Take the Bait - Basic Attack - Rod Technique Stage 2 DMG","group":"Normal Attack","sourceId":"character:1513:1513:1:1","reviewFingerprint":"48087fbee8f26f0447152f0626d55eb82d1fa879203bad85df10cdef66e8bcf2","kind":"damage","damageType":"basic","element":"spectro","tags":["normal-chain"],"skillLevelIndex":0,
        formulas: {
          "1": {"kind":"damage","scaling":{"atk":1},"hits":[0.139,0.139,0.139,0.139],"canCrit":true},
          "2": {"kind":"damage","scaling":{"atk":1},"hits":[0.15039999999999998,0.15039999999999998,0.15039999999999998,0.15039999999999998],"canCrit":true},
          "3": {"kind":"damage","scaling":{"atk":1},"hits":[0.1618,0.1618,0.1618,0.1618],"canCrit":true},
          "4": {"kind":"damage","scaling":{"atk":1},"hits":[0.1778,0.1778,0.1778,0.1778],"canCrit":true},
          "5": {"kind":"damage","scaling":{"atk":1},"hits":[0.1891,0.1891,0.1891,0.1891],"canCrit":true},
          "6": {"kind":"damage","scaling":{"atk":1},"hits":[0.2022,0.2022,0.2022,0.2022],"canCrit":true},
          "7": {"kind":"damage","scaling":{"atk":1},"hits":[0.2205,0.2205,0.2205,0.2205],"canCrit":true},
          "8": {"kind":"damage","scaling":{"atk":1},"hits":[0.23870000000000002,0.23870000000000002,0.23870000000000002,0.23870000000000002],"canCrit":true},
          "9": {"kind":"damage","scaling":{"atk":1},"hits":[0.2569,0.2569,0.2569,0.2569],"canCrit":true},
          "10": {"kind":"damage","scaling":{"atk":1},"hits":[0.2763,0.2763,0.2763,0.2763],"canCrit":true},
          "11": {"kind":"damage","scaling":{"atk":1},"hits":[0.2991,0.2991,0.2991,0.2991],"canCrit":true},
          "12": {"kind":"damage","scaling":{"atk":1},"hits":[0.32189999999999996,0.32189999999999996,0.32189999999999996,0.32189999999999996],"canCrit":true},
          "13": {"kind":"damage","scaling":{"atk":1},"hits":[0.3447,0.3447,0.3447,0.3447],"canCrit":true},
          "14": {"kind":"damage","scaling":{"atk":1},"hits":[0.3675,0.3675,0.3675,0.3675],"canCrit":true},
          "15": {"kind":"damage","scaling":{"atk":1},"hits":[0.39030000000000004,0.39030000000000004,0.39030000000000004,0.39030000000000004],"canCrit":true},
          "16": {"kind":"damage","scaling":{"atk":1},"hits":[0.413,0.413,0.413,0.413],"canCrit":true},
          "17": {"kind":"damage","scaling":{"atk":1},"hits":[0.43579999999999997,0.43579999999999997,0.43579999999999997,0.43579999999999997],"canCrit":true},
          "18": {"kind":"damage","scaling":{"atk":1},"hits":[0.4586,0.4586,0.4586,0.4586],"canCrit":true},
          "19": {"kind":"damage","scaling":{"atk":1},"hits":[0.4814,0.4814,0.4814,0.4814],"canCrit":true},
          "20": {"kind":"damage","scaling":{"atk":1},"hits":[0.5042,0.5042,0.5042,0.5042],"canCrit":true}
        }
      },
      "1513:1:2": {
        "id":"1513:1:2","name":"Take the Bait - Basic Attack - Rod Technique Stage 3 DMG","group":"Normal Attack","sourceId":"character:1513:1513:1:2","reviewFingerprint":"48087fbee8f26f0447152f0626d55eb82d1fa879203bad85df10cdef66e8bcf2","kind":"damage","damageType":"basic","element":"spectro","tags":["normal-chain"],"skillLevelIndex":0,
        formulas: {
          "1": {"kind":"damage","scaling":{"atk":1},"hits":[0.08539999999999999,0.08539999999999999,0.08539999999999999,0.08539999999999999,0.34159999999999996],"canCrit":true},
          "2": {"kind":"damage","scaling":{"atk":1},"hits":[0.0925,0.0925,0.0925,0.0925,0.3697],"canCrit":true},
          "3": {"kind":"damage","scaling":{"atk":1},"hits":[0.09949999999999999,0.09949999999999999,0.09949999999999999,0.09949999999999999,0.39770000000000005],"canCrit":true},
          "4": {"kind":"damage","scaling":{"atk":1},"hits":[0.1093,0.1093,0.1093,0.1093,0.43689999999999996],"canCrit":true},
          "5": {"kind":"damage","scaling":{"atk":1},"hits":[0.11630000000000001,0.11630000000000001,0.11630000000000001,0.11630000000000001,0.46490000000000004],"canCrit":true},
          "6": {"kind":"damage","scaling":{"atk":1},"hits":[0.1243,0.1243,0.1243,0.1243,0.4971],"canCrit":true},
          "7": {"kind":"damage","scaling":{"atk":1},"hits":[0.1355,0.1355,0.1355,0.1355,0.5418999999999999],"canCrit":true},
          "8": {"kind":"damage","scaling":{"atk":1},"hits":[0.1467,0.1467,0.1467,0.1467,0.5867],"canCrit":true},
          "9": {"kind":"damage","scaling":{"atk":1},"hits":[0.15789999999999998,0.15789999999999998,0.15789999999999998,0.15789999999999998,0.6315999999999999],"canCrit":true},
          "10": {"kind":"damage","scaling":{"atk":1},"hits":[0.1698,0.1698,0.1698,0.1698,0.6792],"canCrit":true},
          "11": {"kind":"damage","scaling":{"atk":1},"hits":[0.1838,0.1838,0.1838,0.1838,0.7352],"canCrit":true},
          "12": {"kind":"damage","scaling":{"atk":1},"hits":[0.1978,0.1978,0.1978,0.1978,0.7912],"canCrit":true},
          "13": {"kind":"damage","scaling":{"atk":1},"hits":[0.2119,0.2119,0.2119,0.2119,0.8473],"canCrit":true},
          "14": {"kind":"damage","scaling":{"atk":1},"hits":[0.2259,0.2259,0.2259,0.2259,0.9033],"canCrit":true},
          "15": {"kind":"damage","scaling":{"atk":1},"hits":[0.23989999999999997,0.23989999999999997,0.23989999999999997,0.23989999999999997,0.9593],"canCrit":true},
          "16": {"kind":"damage","scaling":{"atk":1},"hits":[0.2539,0.2539,0.2539,0.2539,1.0153],"canCrit":true},
          "17": {"kind":"damage","scaling":{"atk":1},"hits":[0.26789999999999997,0.26789999999999997,0.26789999999999997,0.26789999999999997,1.0713],"canCrit":true},
          "18": {"kind":"damage","scaling":{"atk":1},"hits":[0.28190000000000004,0.28190000000000004,0.28190000000000004,0.28190000000000004,1.1274],"canCrit":true},
          "19": {"kind":"damage","scaling":{"atk":1},"hits":[0.2959,0.2959,0.2959,0.2959,1.1834],"canCrit":true},
          "20": {"kind":"damage","scaling":{"atk":1},"hits":[0.3099,0.3099,0.3099,0.3099,1.2394],"canCrit":true}
        }
      },
      "1513:1:3": {
        "id":"1513:1:3","name":"Take the Bait - Quick Draw - Flash DMG","group":"Normal Attack","sourceId":"character:1513:1513:1:3","reviewFingerprint":"48087fbee8f26f0447152f0626d55eb82d1fa879203bad85df10cdef66e8bcf2","kind":"damage","damageType":"heavy","element":"spectro","skillLevelIndex":0,
        formulas: {
          "1": {"kind":"damage","scaling":{"atk":1},"hits":[0.616],"canCrit":true},
          "2": {"kind":"damage","scaling":{"atk":1},"hits":[0.6666],"canCrit":true},
          "3": {"kind":"damage","scaling":{"atk":1},"hits":[0.7171],"canCrit":true},
          "4": {"kind":"damage","scaling":{"atk":1},"hits":[0.7878000000000001],"canCrit":true},
          "5": {"kind":"damage","scaling":{"atk":1},"hits":[0.8382999999999999],"canCrit":true},
          "6": {"kind":"damage","scaling":{"atk":1},"hits":[0.8964],"canCrit":true},
          "7": {"kind":"damage","scaling":{"atk":1},"hits":[0.9772],"canCrit":true},
          "8": {"kind":"damage","scaling":{"atk":1},"hits":[1.058],"canCrit":true},
          "9": {"kind":"damage","scaling":{"atk":1},"hits":[1.1388],"canCrit":true},
          "10": {"kind":"damage","scaling":{"atk":1},"hits":[1.2247],"canCrit":true},
          "11": {"kind":"damage","scaling":{"atk":1},"hits":[1.3256999999999999],"canCrit":true},
          "12": {"kind":"damage","scaling":{"atk":1},"hits":[1.4268],"canCrit":true},
          "13": {"kind":"damage","scaling":{"atk":1},"hits":[1.5278],"canCrit":true},
          "14": {"kind":"damage","scaling":{"atk":1},"hits":[1.6288],"canCrit":true},
          "15": {"kind":"damage","scaling":{"atk":1},"hits":[1.7298],"canCrit":true},
          "16": {"kind":"damage","scaling":{"atk":1},"hits":[1.8309],"canCrit":true},
          "17": {"kind":"damage","scaling":{"atk":1},"hits":[1.9319],"canCrit":true},
          "18": {"kind":"damage","scaling":{"atk":1},"hits":[2.0328999999999997],"canCrit":true},
          "19": {"kind":"damage","scaling":{"atk":1},"hits":[2.1338999999999997],"canCrit":true},
          "20": {"kind":"damage","scaling":{"atk":1},"hits":[2.235],"canCrit":true}
        }
      },
      "1513:1:4": {
        "id":"1513:1:4","name":"Take the Bait - Quick Draw - Perfect DMG","group":"Normal Attack","sourceId":"character:1513:1513:1:4","reviewFingerprint":"48087fbee8f26f0447152f0626d55eb82d1fa879203bad85df10cdef66e8bcf2","kind":"damage","damageType":"heavy","element":"spectro","skillLevelIndex":0,
        formulas: {
          "1": {"kind":"damage","scaling":{"atk":1},"hits":[1.232,0.3696,0.3696,0.3696,0.3696,0.3696],"canCrit":true},
          "2": {"kind":"damage","scaling":{"atk":1},"hits":[1.3331,0.4,0.4,0.4,0.4,0.4],"canCrit":true},
          "3": {"kind":"damage","scaling":{"atk":1},"hits":[1.4341,0.4303,0.4303,0.4303,0.4303,0.4303],"canCrit":true},
          "4": {"kind":"damage","scaling":{"atk":1},"hits":[1.5755000000000001,0.4727,0.4727,0.4727,0.4727,0.4727],"canCrit":true},
          "5": {"kind":"damage","scaling":{"atk":1},"hits":[1.6765999999999999,0.503,0.503,0.503,0.503,0.503],"canCrit":true},
          "6": {"kind":"damage","scaling":{"atk":1},"hits":[1.7927000000000002,0.5379,0.5379,0.5379,0.5379,0.5379],"canCrit":true},
          "7": {"kind":"damage","scaling":{"atk":1},"hits":[1.9544,0.5863,0.5863,0.5863,0.5863,0.5863],"canCrit":true},
          "8": {"kind":"damage","scaling":{"atk":1},"hits":[2.116,0.6347999999999999,0.6347999999999999,0.6347999999999999,0.6347999999999999,0.6347999999999999],"canCrit":true},
          "9": {"kind":"damage","scaling":{"atk":1},"hits":[2.2776,0.6833,0.6833,0.6833,0.6833,0.6833],"canCrit":true},
          "10": {"kind":"damage","scaling":{"atk":1},"hits":[2.4494,0.7349,0.7349,0.7349,0.7349,0.7349],"canCrit":true},
          "11": {"kind":"damage","scaling":{"atk":1},"hits":[2.6513999999999998,0.7955,0.7955,0.7955,0.7955,0.7955],"canCrit":true},
          "12": {"kind":"damage","scaling":{"atk":1},"hits":[2.8535000000000004,0.8561,0.8561,0.8561,0.8561,0.8561],"canCrit":true},
          "13": {"kind":"damage","scaling":{"atk":1},"hits":[3.0555000000000003,0.9167000000000001,0.9167000000000001,0.9167000000000001,0.9167000000000001,0.9167000000000001],"canCrit":true},
          "14": {"kind":"damage","scaling":{"atk":1},"hits":[3.2576,0.9773000000000001,0.9773000000000001,0.9773000000000001,0.9773000000000001,0.9773000000000001],"canCrit":true},
          "15": {"kind":"damage","scaling":{"atk":1},"hits":[3.4596,1.0379,1.0379,1.0379,1.0379,1.0379],"canCrit":true},
          "16": {"kind":"damage","scaling":{"atk":1},"hits":[3.6617,1.0985,1.0985,1.0985,1.0985,1.0985],"canCrit":true},
          "17": {"kind":"damage","scaling":{"atk":1},"hits":[3.8637,1.1592,1.1592,1.1592,1.1592,1.1592],"canCrit":true},
          "18": {"kind":"damage","scaling":{"atk":1},"hits":[4.065799999999999,1.2198,1.2198,1.2198,1.2198,1.2198],"canCrit":true},
          "19": {"kind":"damage","scaling":{"atk":1},"hits":[4.267799999999999,1.2804,1.2804,1.2804,1.2804,1.2804],"canCrit":true},
          "20": {"kind":"damage","scaling":{"atk":1},"hits":[4.4699,1.341,1.341,1.341,1.341,1.341],"canCrit":true}
        }
      },
      "1513:1:5": {
        "id":"1513:1:5","name":"Take the Bait - Quick Draw - Overcharge DMG","group":"Normal Attack","sourceId":"character:1513:1513:1:5","reviewFingerprint":"48087fbee8f26f0447152f0626d55eb82d1fa879203bad85df10cdef66e8bcf2","kind":"damage","damageType":"heavy","element":"spectro","skillLevelIndex":0,
        formulas: {
          "1": {"kind":"damage","scaling":{"atk":1},"hits":[0.616,0.1848,0.1848,0.1848,0.1848,0.1848],"canCrit":true},
          "2": {"kind":"damage","scaling":{"atk":1},"hits":[0.6666,0.2,0.2,0.2,0.2,0.2],"canCrit":true},
          "3": {"kind":"damage","scaling":{"atk":1},"hits":[0.7171,0.2152,0.2152,0.2152,0.2152,0.2152],"canCrit":true},
          "4": {"kind":"damage","scaling":{"atk":1},"hits":[0.7878000000000001,0.2364,0.2364,0.2364,0.2364,0.2364],"canCrit":true},
          "5": {"kind":"damage","scaling":{"atk":1},"hits":[0.8382999999999999,0.2515,0.2515,0.2515,0.2515,0.2515],"canCrit":true},
          "6": {"kind":"damage","scaling":{"atk":1},"hits":[0.8964,0.26899999999999996,0.26899999999999996,0.26899999999999996,0.26899999999999996,0.26899999999999996],"canCrit":true},
          "7": {"kind":"damage","scaling":{"atk":1},"hits":[0.9772,0.2932,0.2932,0.2932,0.2932,0.2932],"canCrit":true},
          "8": {"kind":"damage","scaling":{"atk":1},"hits":[1.058,0.31739999999999996,0.31739999999999996,0.31739999999999996,0.31739999999999996,0.31739999999999996],"canCrit":true},
          "9": {"kind":"damage","scaling":{"atk":1},"hits":[1.1388,0.3417,0.3417,0.3417,0.3417,0.3417],"canCrit":true},
          "10": {"kind":"damage","scaling":{"atk":1},"hits":[1.2247,0.3675,0.3675,0.3675,0.3675,0.3675],"canCrit":true},
          "11": {"kind":"damage","scaling":{"atk":1},"hits":[1.3256999999999999,0.3978,0.3978,0.3978,0.3978,0.3978],"canCrit":true},
          "12": {"kind":"damage","scaling":{"atk":1},"hits":[1.4268,0.42810000000000004,0.42810000000000004,0.42810000000000004,0.42810000000000004,0.42810000000000004],"canCrit":true},
          "13": {"kind":"damage","scaling":{"atk":1},"hits":[1.5278,0.45840000000000003,0.45840000000000003,0.45840000000000003,0.45840000000000003,0.45840000000000003],"canCrit":true},
          "14": {"kind":"damage","scaling":{"atk":1},"hits":[1.6288,0.48869999999999997,0.48869999999999997,0.48869999999999997,0.48869999999999997,0.48869999999999997],"canCrit":true},
          "15": {"kind":"damage","scaling":{"atk":1},"hits":[1.7298,0.519,0.519,0.519,0.519,0.519],"canCrit":true},
          "16": {"kind":"damage","scaling":{"atk":1},"hits":[1.8309,0.5493,0.5493,0.5493,0.5493,0.5493],"canCrit":true},
          "17": {"kind":"damage","scaling":{"atk":1},"hits":[1.9319,0.5796,0.5796,0.5796,0.5796,0.5796],"canCrit":true},
          "18": {"kind":"damage","scaling":{"atk":1},"hits":[2.0328999999999997,0.6099,0.6099,0.6099,0.6099,0.6099],"canCrit":true},
          "19": {"kind":"damage","scaling":{"atk":1},"hits":[2.1338999999999997,0.6402,0.6402,0.6402,0.6402,0.6402],"canCrit":true},
          "20": {"kind":"damage","scaling":{"atk":1},"hits":[2.235,0.6705,0.6705,0.6705,0.6705,0.6705],"canCrit":true}
        }
      },
      "1513:1:6": {
        "id":"1513:1:6","name":"Take the Bait - Mid-air Attack - Rod Technique DMG","group":"Normal Attack","sourceId":"character:1513:1513:1:6","reviewFingerprint":"48087fbee8f26f0447152f0626d55eb82d1fa879203bad85df10cdef66e8bcf2","kind":"damage","damageType":"basic","element":"spectro","tags":["mid-air"],"skillLevelIndex":0,
        formulas: {
          "1": {"kind":"damage","scaling":{"atk":1},"hits":[0.4471],"canCrit":true},
          "2": {"kind":"damage","scaling":{"atk":1},"hits":[0.48369999999999996],"canCrit":true},
          "3": {"kind":"damage","scaling":{"atk":1},"hits":[0.5204],"canCrit":true},
          "4": {"kind":"damage","scaling":{"atk":1},"hits":[0.5717],"canCrit":true},
          "5": {"kind":"damage","scaling":{"atk":1},"hits":[0.6084],"canCrit":true},
          "6": {"kind":"damage","scaling":{"atk":1},"hits":[0.6505],"canCrit":true},
          "7": {"kind":"damage","scaling":{"atk":1},"hits":[0.7092],"canCrit":true},
          "8": {"kind":"damage","scaling":{"atk":1},"hits":[0.7678],"canCrit":true},
          "9": {"kind":"damage","scaling":{"atk":1},"hits":[0.8265],"canCrit":true},
          "10": {"kind":"damage","scaling":{"atk":1},"hits":[0.8887999999999999],"canCrit":true},
          "11": {"kind":"damage","scaling":{"atk":1},"hits":[0.9621],"canCrit":true},
          "12": {"kind":"damage","scaling":{"atk":1},"hits":[1.0354],"canCrit":true},
          "13": {"kind":"damage","scaling":{"atk":1},"hits":[1.1087],"canCrit":true},
          "14": {"kind":"damage","scaling":{"atk":1},"hits":[1.182],"canCrit":true},
          "15": {"kind":"damage","scaling":{"atk":1},"hits":[1.2553],"canCrit":true},
          "16": {"kind":"damage","scaling":{"atk":1},"hits":[1.3286000000000002],"canCrit":true},
          "17": {"kind":"damage","scaling":{"atk":1},"hits":[1.4019],"canCrit":true},
          "18": {"kind":"damage","scaling":{"atk":1},"hits":[1.4753],"canCrit":true},
          "19": {"kind":"damage","scaling":{"atk":1},"hits":[1.5486000000000002],"canCrit":true},
          "20": {"kind":"damage","scaling":{"atk":1},"hits":[1.6219],"canCrit":true}
        }
      },
      "1513:1:7": {
        "id":"1513:1:7","name":"Take the Bait - Dodge Counter - Rod Technique DMG","group":"Normal Attack","sourceId":"character:1513:1513:1:7","reviewFingerprint":"48087fbee8f26f0447152f0626d55eb82d1fa879203bad85df10cdef66e8bcf2","kind":"damage","damageType":"basic","element":"spectro","tags":["dodge-counter"],"skillLevelIndex":0,
        formulas: {
          "1": {"kind":"damage","scaling":{"atk":1},"hits":[0.244,0.244,0.244,0.244],"canCrit":true},
          "2": {"kind":"damage","scaling":{"atk":1},"hits":[0.264,0.264,0.264,0.264],"canCrit":true},
          "3": {"kind":"damage","scaling":{"atk":1},"hits":[0.284,0.284,0.284,0.284],"canCrit":true},
          "4": {"kind":"damage","scaling":{"atk":1},"hits":[0.312,0.312,0.312,0.312],"canCrit":true},
          "5": {"kind":"damage","scaling":{"atk":1},"hits":[0.332,0.332,0.332,0.332],"canCrit":true},
          "6": {"kind":"damage","scaling":{"atk":1},"hits":[0.355,0.355,0.355,0.355],"canCrit":true},
          "7": {"kind":"damage","scaling":{"atk":1},"hits":[0.387,0.387,0.387,0.387],"canCrit":true},
          "8": {"kind":"damage","scaling":{"atk":1},"hits":[0.419,0.419,0.419,0.419],"canCrit":true},
          "9": {"kind":"damage","scaling":{"atk":1},"hits":[0.4511,0.4511,0.4511,0.4511],"canCrit":true},
          "10": {"kind":"damage","scaling":{"atk":1},"hits":[0.4851,0.4851,0.4851,0.4851],"canCrit":true},
          "11": {"kind":"damage","scaling":{"atk":1},"hits":[0.5251,0.5251,0.5251,0.5251],"canCrit":true},
          "12": {"kind":"damage","scaling":{"atk":1},"hits":[0.5650999999999999,0.5650999999999999,0.5650999999999999,0.5650999999999999],"canCrit":true},
          "13": {"kind":"damage","scaling":{"atk":1},"hits":[0.6051,0.6051,0.6051,0.6051],"canCrit":true},
          "14": {"kind":"damage","scaling":{"atk":1},"hits":[0.6451,0.6451,0.6451,0.6451],"canCrit":true},
          "15": {"kind":"damage","scaling":{"atk":1},"hits":[0.6851,0.6851,0.6851,0.6851],"canCrit":true},
          "16": {"kind":"damage","scaling":{"atk":1},"hits":[0.7251000000000001,0.7251000000000001,0.7251000000000001,0.7251000000000001],"canCrit":true},
          "17": {"kind":"damage","scaling":{"atk":1},"hits":[0.7651,0.7651,0.7651,0.7651],"canCrit":true},
          "18": {"kind":"damage","scaling":{"atk":1},"hits":[0.8051,0.8051,0.8051,0.8051],"canCrit":true},
          "19": {"kind":"damage","scaling":{"atk":1},"hits":[0.8451000000000001,0.8451000000000001,0.8451000000000001,0.8451000000000001],"canCrit":true},
          "20": {"kind":"damage","scaling":{"atk":1},"hits":[0.8852,0.8852,0.8852,0.8852],"canCrit":true}
        }
      },
      "1513:2:0": {
        "id":"1513:2:0","name":"Duel Technique - Resonance Skill - Rod Technique DMG","group":"Resonance Skill","sourceId":"character:1513:1513:2:0","reviewFingerprint":"48087fbee8f26f0447152f0626d55eb82d1fa879203bad85df10cdef66e8bcf2","kind":"damage","damageType":"skill","element":"spectro","skillLevelIndex":1,
        formulas: {
          "1": {"kind":"damage","scaling":{"atk":1},"hits":[0.06280000000000001,0.06280000000000001,0.06280000000000001,0.06280000000000001,0.06280000000000001,0.06280000000000001,0.8783],"canCrit":true},
          "2": {"kind":"damage","scaling":{"atk":1},"hits":[0.0679,0.0679,0.0679,0.0679,0.0679,0.0679,0.9503],"canCrit":true},
          "3": {"kind":"damage","scaling":{"atk":1},"hits":[0.0731,0.0731,0.0731,0.0731,0.0731,0.0731,1.0223],"canCrit":true},
          "4": {"kind":"damage","scaling":{"atk":1},"hits":[0.0803,0.0803,0.0803,0.0803,0.0803,0.0803,1.1232],"canCrit":true},
          "5": {"kind":"damage","scaling":{"atk":1},"hits":[0.08539999999999999,0.08539999999999999,0.08539999999999999,0.08539999999999999,0.08539999999999999,0.08539999999999999,1.1952],"canCrit":true},
          "6": {"kind":"damage","scaling":{"atk":1},"hits":[0.0913,0.0913,0.0913,0.0913,0.0913,0.0913,1.278],"canCrit":true},
          "7": {"kind":"damage","scaling":{"atk":1},"hits":[0.09960000000000001,0.09960000000000001,0.09960000000000001,0.09960000000000001,0.09960000000000001,0.09960000000000001,1.3932],"canCrit":true},
          "8": {"kind":"damage","scaling":{"atk":1},"hits":[0.10779999999999999,0.10779999999999999,0.10779999999999999,0.10779999999999999,0.10779999999999999,0.10779999999999999,1.5084],"canCrit":true},
          "9": {"kind":"damage","scaling":{"atk":1},"hits":[0.11599999999999999,0.11599999999999999,0.11599999999999999,0.11599999999999999,0.11599999999999999,0.11599999999999999,1.6237000000000001],"canCrit":true},
          "10": {"kind":"damage","scaling":{"atk":1},"hits":[0.12480000000000001,0.12480000000000001,0.12480000000000001,0.12480000000000001,0.12480000000000001,0.12480000000000001,1.7461000000000002],"canCrit":true},
          "11": {"kind":"damage","scaling":{"atk":1},"hits":[0.1351,0.1351,0.1351,0.1351,0.1351,0.1351,1.8901],"canCrit":true},
          "12": {"kind":"damage","scaling":{"atk":1},"hits":[0.14529999999999998,0.14529999999999998,0.14529999999999998,0.14529999999999998,0.14529999999999998,0.14529999999999998,2.0342],"canCrit":true},
          "13": {"kind":"damage","scaling":{"atk":1},"hits":[0.15560000000000002,0.15560000000000002,0.15560000000000002,0.15560000000000002,0.15560000000000002,0.15560000000000002,2.1782],"canCrit":true},
          "14": {"kind":"damage","scaling":{"atk":1},"hits":[0.1659,0.1659,0.1659,0.1659,0.1659,0.1659,2.3222],"canCrit":true},
          "15": {"kind":"damage","scaling":{"atk":1},"hits":[0.17620000000000002,0.17620000000000002,0.17620000000000002,0.17620000000000002,0.17620000000000002,0.17620000000000002,2.4663],"canCrit":true},
          "16": {"kind":"damage","scaling":{"atk":1},"hits":[0.1865,0.1865,0.1865,0.1865,0.1865,0.1865,2.6102999999999996],"canCrit":true},
          "17": {"kind":"damage","scaling":{"atk":1},"hits":[0.1968,0.1968,0.1968,0.1968,0.1968,0.1968,2.7543],"canCrit":true},
          "18": {"kind":"damage","scaling":{"atk":1},"hits":[0.2071,0.2071,0.2071,0.2071,0.2071,0.2071,2.8983999999999996],"canCrit":true},
          "19": {"kind":"damage","scaling":{"atk":1},"hits":[0.21739999999999998,0.21739999999999998,0.21739999999999998,0.21739999999999998,0.21739999999999998,0.21739999999999998,3.0424],"canCrit":true},
          "20": {"kind":"damage","scaling":{"atk":1},"hits":[0.22760000000000002,0.22760000000000002,0.22760000000000002,0.22760000000000002,0.22760000000000002,0.22760000000000002,3.1864],"canCrit":true}
        }
      },
      "1513:2:1": {
        "id":"1513:2:1","name":"Duel Technique - Resonance Skill - Rod Technique Healing","group":"Resonance Skill","sourceId":"character:1513:1513:2:1","reviewFingerprint":"48087fbee8f26f0447152f0626d55eb82d1fa879203bad85df10cdef66e8bcf2","kind":"healing","skillLevelIndex":1,"recipient":"team",
        formulas: {
          "1": {"kind":"healing","scaling":{"hp":1},"motionValue":0.0298,"flatValue":605,"scalesFlat":true},
          "2": {"kind":"healing","scaling":{"hp":1},"motionValue":0.031,"flatValue":677,"scalesFlat":true},
          "3": {"kind":"healing","scaling":{"hp":1},"motionValue":0.0322,"flatValue":756,"scalesFlat":true},
          "4": {"kind":"healing","scaling":{"hp":1},"motionValue":0.034,"flatValue":847,"scalesFlat":true},
          "5": {"kind":"healing","scaling":{"hp":1},"motionValue":0.0364,"flatValue":956,"scalesFlat":true},
          "6": {"kind":"healing","scaling":{"hp":1},"motionValue":0.0388,"flatValue":1059,"scalesFlat":true},
          "7": {"kind":"healing","scaling":{"hp":1},"motionValue":0.0433,"flatValue":1077,"scalesFlat":true},
          "8": {"kind":"healing","scaling":{"hp":1},"motionValue":0.0483,"flatValue":1101,"scalesFlat":true},
          "9": {"kind":"healing","scaling":{"hp":1},"motionValue":0.0537,"flatValue":1119,"scalesFlat":true},
          "10": {"kind":"healing","scaling":{"hp":1},"motionValue":0.06269999999999999,"flatValue":1149,"scalesFlat":true},
          "11": {"kind":"healing","scaling":{"hp":1},"motionValue":0.0679,"flatValue":1244,"scalesFlat":true},
          "12": {"kind":"healing","scaling":{"hp":1},"motionValue":0.073,"flatValue":1339,"scalesFlat":true},
          "13": {"kind":"healing","scaling":{"hp":1},"motionValue":0.0782,"flatValue":1434,"scalesFlat":true},
          "14": {"kind":"healing","scaling":{"hp":1},"motionValue":0.0834,"flatValue":1529,"scalesFlat":true},
          "15": {"kind":"healing","scaling":{"hp":1},"motionValue":0.0886,"flatValue":1624,"scalesFlat":true},
          "16": {"kind":"healing","scaling":{"hp":1},"motionValue":0.09369999999999999,"flatValue":1718,"scalesFlat":true},
          "17": {"kind":"healing","scaling":{"hp":1},"motionValue":0.0989,"flatValue":1813,"scalesFlat":true},
          "18": {"kind":"healing","scaling":{"hp":1},"motionValue":0.1041,"flatValue":1908,"scalesFlat":true},
          "19": {"kind":"healing","scaling":{"hp":1},"motionValue":0.1093,"flatValue":2003,"scalesFlat":true},
          "20": {"kind":"healing","scaling":{"hp":1},"motionValue":0.1144,"flatValue":2098,"scalesFlat":true}
        }
      },
      "1513:3:0": {
        "id":"1513:3:0","name":"Reel in the Big One - Skill DMG","group":"Resonance Liberation","sourceId":"character:1513:1513:3:0","reviewFingerprint":"48087fbee8f26f0447152f0626d55eb82d1fa879203bad85df10cdef66e8bcf2","kind":"damage","damageType":"liberation","element":"spectro","skillLevelIndex":3,
        formulas: {
          "1": {"kind":"damage","scaling":{"hp":1},"hits":[0.0274,0.0274,0.0274,0.0274,0.1094],"canCrit":true},
          "2": {"kind":"damage","scaling":{"hp":1},"hits":[0.0296,0.0296,0.0296,0.0296,0.1184],"canCrit":true},
          "3": {"kind":"damage","scaling":{"hp":1},"hits":[0.0319,0.0319,0.0319,0.0319,0.1274],"canCrit":true},
          "4": {"kind":"damage","scaling":{"hp":1},"hits":[0.035,0.035,0.035,0.035,0.1399],"canCrit":true},
          "5": {"kind":"damage","scaling":{"hp":1},"hits":[0.0373,0.0373,0.0373,0.0373,0.1489],"canCrit":true},
          "6": {"kind":"damage","scaling":{"hp":1},"hits":[0.0398,0.0398,0.0398,0.0398,0.1592],"canCrit":true},
          "7": {"kind":"damage","scaling":{"hp":1},"hits":[0.0434,0.0434,0.0434,0.0434,0.1736],"canCrit":true},
          "8": {"kind":"damage","scaling":{"hp":1},"hits":[0.047,0.047,0.047,0.047,0.18789999999999998],"canCrit":true},
          "9": {"kind":"damage","scaling":{"hp":1},"hits":[0.0506,0.0506,0.0506,0.0506,0.2023],"canCrit":true},
          "10": {"kind":"damage","scaling":{"hp":1},"hits":[0.054400000000000004,0.054400000000000004,0.054400000000000004,0.054400000000000004,0.2175],"canCrit":true},
          "11": {"kind":"damage","scaling":{"hp":1},"hits":[0.058899999999999994,0.058899999999999994,0.058899999999999994,0.058899999999999994,0.2354],"canCrit":true},
          "12": {"kind":"damage","scaling":{"hp":1},"hits":[0.0634,0.0634,0.0634,0.0634,0.2534],"canCrit":true},
          "13": {"kind":"damage","scaling":{"hp":1},"hits":[0.0679,0.0679,0.0679,0.0679,0.2713],"canCrit":true},
          "14": {"kind":"damage","scaling":{"hp":1},"hits":[0.0723,0.0723,0.0723,0.0723,0.2892],"canCrit":true},
          "15": {"kind":"damage","scaling":{"hp":1},"hits":[0.0768,0.0768,0.0768,0.0768,0.3072],"canCrit":true},
          "16": {"kind":"damage","scaling":{"hp":1},"hits":[0.08130000000000001,0.08130000000000001,0.08130000000000001,0.08130000000000001,0.3251],"canCrit":true},
          "17": {"kind":"damage","scaling":{"hp":1},"hits":[0.0858,0.0858,0.0858,0.0858,0.3431],"canCrit":true},
          "18": {"kind":"damage","scaling":{"hp":1},"hits":[0.09029999999999999,0.09029999999999999,0.09029999999999999,0.09029999999999999,0.361],"canCrit":true},
          "19": {"kind":"damage","scaling":{"hp":1},"hits":[0.09480000000000001,0.09480000000000001,0.09480000000000001,0.09480000000000001,0.3789],"canCrit":true},
          "20": {"kind":"damage","scaling":{"hp":1},"hits":[0.0993,0.0993,0.0993,0.0993,0.3969],"canCrit":true}
        }
      },
      "1513:6:0": {
        "id":"1513:6:0","name":"High Noon - Skill DMG","group":"Intro Skill","sourceId":"character:1513:1513:6:0","reviewFingerprint":"48087fbee8f26f0447152f0626d55eb82d1fa879203bad85df10cdef66e8bcf2","kind":"damage","damageType":"intro","element":"spectro","skillLevelIndex":4,
        formulas: {
          "1": {"kind":"damage","scaling":{"atk":1},"hits":[0.2608,0.1304,0.1304],"canCrit":true},
          "2": {"kind":"damage","scaling":{"atk":1},"hits":[0.2822,0.1411,0.1411],"canCrit":true},
          "3": {"kind":"damage","scaling":{"atk":1},"hits":[0.3036,0.1518,0.1518],"canCrit":true},
          "4": {"kind":"damage","scaling":{"atk":1},"hits":[0.3335,0.1668,0.1668],"canCrit":true},
          "5": {"kind":"damage","scaling":{"atk":1},"hits":[0.3549,0.1775,0.1775],"canCrit":true},
          "6": {"kind":"damage","scaling":{"atk":1},"hits":[0.3795,0.1898,0.1898],"canCrit":true},
          "7": {"kind":"damage","scaling":{"atk":1},"hits":[0.41369999999999996,0.2069,0.2069],"canCrit":true},
          "8": {"kind":"damage","scaling":{"atk":1},"hits":[0.44789999999999996,0.22399999999999998,0.22399999999999998],"canCrit":true},
          "9": {"kind":"damage","scaling":{"atk":1},"hits":[0.48210000000000003,0.24109999999999998,0.24109999999999998],"canCrit":true},
          "10": {"kind":"damage","scaling":{"atk":1},"hits":[0.5184000000000001,0.25920000000000004,0.25920000000000004],"canCrit":true},
          "11": {"kind":"damage","scaling":{"atk":1},"hits":[0.5611999999999999,0.28059999999999996,0.28059999999999996],"canCrit":true},
          "12": {"kind":"damage","scaling":{"atk":1},"hits":[0.604,0.302,0.302],"canCrit":true},
          "13": {"kind":"damage","scaling":{"atk":1},"hits":[0.6467,0.3234,0.3234],"canCrit":true},
          "14": {"kind":"damage","scaling":{"atk":1},"hits":[0.6895,0.3448,0.3448],"canCrit":true},
          "15": {"kind":"damage","scaling":{"atk":1},"hits":[0.7323000000000001,0.36619999999999997,0.36619999999999997],"canCrit":true},
          "16": {"kind":"damage","scaling":{"atk":1},"hits":[0.775,0.3875,0.3875],"canCrit":true},
          "17": {"kind":"damage","scaling":{"atk":1},"hits":[0.8178,0.4089,0.4089],"canCrit":true},
          "18": {"kind":"damage","scaling":{"atk":1},"hits":[0.8606,0.4303,0.4303],"canCrit":true},
          "19": {"kind":"damage","scaling":{"atk":1},"hits":[0.9033,0.4517,0.4517],"canCrit":true},
          "20": {"kind":"damage","scaling":{"atk":1},"hits":[0.9460999999999999,0.4731,0.4731],"canCrit":true}
        }
      },
      "1513:7:0": {
        "id":"1513:7:0","name":"Stormfront - Basic Attack - Wave Chaser Stage 1 DMG","group":"Forte Circuit","sourceId":"character:1513:1513:7:0","reviewFingerprint":"48087fbee8f26f0447152f0626d55eb82d1fa879203bad85df10cdef66e8bcf2","kind":"damage","damageType":"basic","element":"spectro","tags":["forte","normal-chain"],"skillLevelIndex":2,
        formulas: {
          "1": {"kind":"damage","scaling":{"hp":1},"hits":[0.0040999999999999995,0.0040999999999999995,0.0040999999999999995,0.0040999999999999995,0.0163],"canCrit":true},
          "2": {"kind":"damage","scaling":{"hp":1},"hits":[0.0044,0.0044,0.0044,0.0044,0.0176],"canCrit":true},
          "3": {"kind":"damage","scaling":{"hp":1},"hits":[0.0048,0.0048,0.0048,0.0048,0.019],"canCrit":true},
          "4": {"kind":"damage","scaling":{"hp":1},"hits":[0.0052,0.0052,0.0052,0.0052,0.0208],"canCrit":true},
          "5": {"kind":"damage","scaling":{"hp":1},"hits":[0.005600000000000001,0.005600000000000001,0.005600000000000001,0.005600000000000001,0.0222],"canCrit":true},
          "6": {"kind":"damage","scaling":{"hp":1},"hits":[0.006,0.006,0.006,0.006,0.023700000000000002],"canCrit":true},
          "7": {"kind":"damage","scaling":{"hp":1},"hits":[0.006500000000000001,0.006500000000000001,0.006500000000000001,0.006500000000000001,0.0258],"canCrit":true},
          "8": {"kind":"damage","scaling":{"hp":1},"hits":[0.006999999999999999,0.006999999999999999,0.006999999999999999,0.006999999999999999,0.027999999999999997],"canCrit":true},
          "9": {"kind":"damage","scaling":{"hp":1},"hits":[0.0076,0.0076,0.0076,0.0076,0.0301],"canCrit":true},
          "10": {"kind":"damage","scaling":{"hp":1},"hits":[0.008100000000000001,0.008100000000000001,0.008100000000000001,0.008100000000000001,0.032400000000000005],"canCrit":true},
          "11": {"kind":"damage","scaling":{"hp":1},"hits":[0.0088,0.0088,0.0088,0.0088,0.035],"canCrit":true},
          "12": {"kind":"damage","scaling":{"hp":1},"hits":[0.0095,0.0095,0.0095,0.0095,0.0377],"canCrit":true},
          "13": {"kind":"damage","scaling":{"hp":1},"hits":[0.0101,0.0101,0.0101,0.0101,0.0404],"canCrit":true},
          "14": {"kind":"damage","scaling":{"hp":1},"hits":[0.0108,0.0108,0.0108,0.0108,0.043],"canCrit":true},
          "15": {"kind":"damage","scaling":{"hp":1},"hits":[0.0115,0.0115,0.0115,0.0115,0.045700000000000005],"canCrit":true},
          "16": {"kind":"damage","scaling":{"hp":1},"hits":[0.0121,0.0121,0.0121,0.0121,0.0484],"canCrit":true},
          "17": {"kind":"damage","scaling":{"hp":1},"hits":[0.0128,0.0128,0.0128,0.0128,0.051],"canCrit":true},
          "18": {"kind":"damage","scaling":{"hp":1},"hits":[0.013500000000000002,0.013500000000000002,0.013500000000000002,0.013500000000000002,0.0537],"canCrit":true},
          "19": {"kind":"damage","scaling":{"hp":1},"hits":[0.0141,0.0141,0.0141,0.0141,0.0564],"canCrit":true},
          "20": {"kind":"damage","scaling":{"hp":1},"hits":[0.0148,0.0148,0.0148,0.0148,0.059000000000000004],"canCrit":true}
        }
      },
      "1513:7:1": {
        "id":"1513:7:1","name":"Stormfront - Basic Attack - Wave Chaser Stage 2 DMG","group":"Forte Circuit","sourceId":"character:1513:1513:7:1","reviewFingerprint":"48087fbee8f26f0447152f0626d55eb82d1fa879203bad85df10cdef66e8bcf2","kind":"damage","damageType":"basic","element":"spectro","tags":["forte","normal-chain"],"skillLevelIndex":2,
        formulas: {
          "1": {"kind":"damage","scaling":{"hp":1},"hits":[0.0086,0.0086,0.0086,0.0086,0.0086],"canCrit":true},
          "2": {"kind":"damage","scaling":{"hp":1},"hits":[0.009300000000000001,0.009300000000000001,0.009300000000000001,0.009300000000000001,0.009300000000000001],"canCrit":true},
          "3": {"kind":"damage","scaling":{"hp":1},"hits":[0.01,0.01,0.01,0.01,0.01],"canCrit":true},
          "4": {"kind":"damage","scaling":{"hp":1},"hits":[0.0109,0.0109,0.0109,0.0109,0.0109],"canCrit":true},
          "5": {"kind":"damage","scaling":{"hp":1},"hits":[0.0116,0.0116,0.0116,0.0116,0.0116],"canCrit":true},
          "6": {"kind":"damage","scaling":{"hp":1},"hits":[0.0124,0.0124,0.0124,0.0124,0.0124],"canCrit":true},
          "7": {"kind":"damage","scaling":{"hp":1},"hits":[0.013600000000000001,0.013600000000000001,0.013600000000000001,0.013600000000000001,0.013600000000000001],"canCrit":true},
          "8": {"kind":"damage","scaling":{"hp":1},"hits":[0.0147,0.0147,0.0147,0.0147,0.0147],"canCrit":true},
          "9": {"kind":"damage","scaling":{"hp":1},"hits":[0.0158,0.0158,0.0158,0.0158,0.0158],"canCrit":true},
          "10": {"kind":"damage","scaling":{"hp":1},"hits":[0.017,0.017,0.017,0.017,0.017],"canCrit":true},
          "11": {"kind":"damage","scaling":{"hp":1},"hits":[0.0184,0.0184,0.0184,0.0184,0.0184],"canCrit":true},
          "12": {"kind":"damage","scaling":{"hp":1},"hits":[0.019799999999999998,0.019799999999999998,0.019799999999999998,0.019799999999999998,0.019799999999999998],"canCrit":true},
          "13": {"kind":"damage","scaling":{"hp":1},"hits":[0.0212,0.0212,0.0212,0.0212,0.0212],"canCrit":true},
          "14": {"kind":"damage","scaling":{"hp":1},"hits":[0.0226,0.0226,0.0226,0.0226,0.0226],"canCrit":true},
          "15": {"kind":"damage","scaling":{"hp":1},"hits":[0.024,0.024,0.024,0.024,0.024],"canCrit":true},
          "16": {"kind":"damage","scaling":{"hp":1},"hits":[0.0254,0.0254,0.0254,0.0254,0.0254],"canCrit":true},
          "17": {"kind":"damage","scaling":{"hp":1},"hits":[0.026699999999999998,0.026699999999999998,0.026699999999999998,0.026699999999999998,0.026699999999999998],"canCrit":true},
          "18": {"kind":"damage","scaling":{"hp":1},"hits":[0.0281,0.0281,0.0281,0.0281,0.0281],"canCrit":true},
          "19": {"kind":"damage","scaling":{"hp":1},"hits":[0.029500000000000002,0.029500000000000002,0.029500000000000002,0.029500000000000002,0.029500000000000002],"canCrit":true},
          "20": {"kind":"damage","scaling":{"hp":1},"hits":[0.030899999999999997,0.030899999999999997,0.030899999999999997,0.030899999999999997,0.030899999999999997],"canCrit":true}
        }
      },
      "1513:7:2": {
        "id":"1513:7:2","name":"Stormfront - Basic Attack - Wave Chaser Stage 3 DMG","group":"Forte Circuit","sourceId":"character:1513:1513:7:2","reviewFingerprint":"48087fbee8f26f0447152f0626d55eb82d1fa879203bad85df10cdef66e8bcf2","kind":"damage","damageType":"basic","element":"spectro","tags":["forte","normal-chain"],"skillLevelIndex":2,
        formulas: {
          "1": {"kind":"damage","scaling":{"hp":1},"hits":[0.0077,0.0077,0.0077,0.0077,0.0077,0.0384],"canCrit":true},
          "2": {"kind":"damage","scaling":{"hp":1},"hits":[0.0083,0.0083,0.0083,0.0083,0.0083,0.0415],"canCrit":true},
          "3": {"kind":"damage","scaling":{"hp":1},"hits":[0.009000000000000001,0.009000000000000001,0.009000000000000001,0.009000000000000001,0.009000000000000001,0.0447],"canCrit":true},
          "4": {"kind":"damage","scaling":{"hp":1},"hits":[0.009899999999999999,0.009899999999999999,0.009899999999999999,0.009899999999999999,0.009899999999999999,0.049100000000000005],"canCrit":true},
          "5": {"kind":"damage","scaling":{"hp":1},"hits":[0.0105,0.0105,0.0105,0.0105,0.0105,0.052199999999999996],"canCrit":true},
          "6": {"kind":"damage","scaling":{"hp":1},"hits":[0.011200000000000002,0.011200000000000002,0.011200000000000002,0.011200000000000002,0.011200000000000002,0.0558],"canCrit":true},
          "7": {"kind":"damage","scaling":{"hp":1},"hits":[0.012199999999999999,0.012199999999999999,0.012199999999999999,0.012199999999999999,0.012199999999999999,0.0608],"canCrit":true},
          "8": {"kind":"damage","scaling":{"hp":1},"hits":[0.0132,0.0132,0.0132,0.0132,0.0132,0.0659],"canCrit":true},
          "9": {"kind":"damage","scaling":{"hp":1},"hits":[0.014199999999999999,0.014199999999999999,0.014199999999999999,0.014199999999999999,0.014199999999999999,0.0709],"canCrit":true},
          "10": {"kind":"damage","scaling":{"hp":1},"hits":[0.015300000000000001,0.015300000000000001,0.015300000000000001,0.015300000000000001,0.015300000000000001,0.0762],"canCrit":true},
          "11": {"kind":"damage","scaling":{"hp":1},"hits":[0.0165,0.0165,0.0165,0.0165,0.0165,0.0825],"canCrit":true},
          "12": {"kind":"damage","scaling":{"hp":1},"hits":[0.0178,0.0178,0.0178,0.0178,0.0178,0.0888],"canCrit":true},
          "13": {"kind":"damage","scaling":{"hp":1},"hits":[0.0191,0.0191,0.0191,0.0191,0.0191,0.0951],"canCrit":true},
          "14": {"kind":"damage","scaling":{"hp":1},"hits":[0.0203,0.0203,0.0203,0.0203,0.0203,0.1014],"canCrit":true},
          "15": {"kind":"damage","scaling":{"hp":1},"hits":[0.0216,0.0216,0.0216,0.0216,0.0216,0.10769999999999999],"canCrit":true},
          "16": {"kind":"damage","scaling":{"hp":1},"hits":[0.022799999999999997,0.022799999999999997,0.022799999999999997,0.022799999999999997,0.022799999999999997,0.114],"canCrit":true},
          "17": {"kind":"damage","scaling":{"hp":1},"hits":[0.0241,0.0241,0.0241,0.0241,0.0241,0.1202],"canCrit":true},
          "18": {"kind":"damage","scaling":{"hp":1},"hits":[0.0253,0.0253,0.0253,0.0253,0.0253,0.1265],"canCrit":true},
          "19": {"kind":"damage","scaling":{"hp":1},"hits":[0.026600000000000002,0.026600000000000002,0.026600000000000002,0.026600000000000002,0.026600000000000002,0.1328],"canCrit":true},
          "20": {"kind":"damage","scaling":{"hp":1},"hits":[0.0279,0.0279,0.0279,0.0279,0.0279,0.1391],"canCrit":true}
        }
      },
      "1513:7:3": {
        "id":"1513:7:3","name":"Stormfront - Basic Attack - Moby Jr.'s Shock DMG","group":"Forte Circuit","sourceId":"character:1513:1513:7:3","reviewFingerprint":"48087fbee8f26f0447152f0626d55eb82d1fa879203bad85df10cdef66e8bcf2","kind":"damage","damageType":"basic","element":"spectro","tags":["forte"],"skillLevelIndex":2,
        formulas: {
          "1": {"kind":"damage","scaling":{"atk":1},"hits":[0.07,0.07,0.07,0.07,0.07],"canCrit":true},
          "2": {"kind":"damage","scaling":{"atk":1},"hits":[0.0758,0.0758,0.0758,0.0758,0.0758],"canCrit":true},
          "3": {"kind":"damage","scaling":{"atk":1},"hits":[0.0815,0.0815,0.0815,0.0815,0.0815],"canCrit":true},
          "4": {"kind":"damage","scaling":{"atk":1},"hits":[0.08960000000000001,0.08960000000000001,0.08960000000000001,0.08960000000000001,0.08960000000000001],"canCrit":true},
          "5": {"kind":"damage","scaling":{"atk":1},"hits":[0.0953,0.0953,0.0953,0.0953,0.0953],"canCrit":true},
          "6": {"kind":"damage","scaling":{"atk":1},"hits":[0.10189999999999999,0.10189999999999999,0.10189999999999999,0.10189999999999999,0.10189999999999999],"canCrit":true},
          "7": {"kind":"damage","scaling":{"atk":1},"hits":[0.11109999999999999,0.11109999999999999,0.11109999999999999,0.11109999999999999,0.11109999999999999],"canCrit":true},
          "8": {"kind":"damage","scaling":{"atk":1},"hits":[0.12029999999999999,0.12029999999999999,0.12029999999999999,0.12029999999999999,0.12029999999999999],"canCrit":true},
          "9": {"kind":"damage","scaling":{"atk":1},"hits":[0.1295,0.1295,0.1295,0.1295,0.1295],"canCrit":true},
          "10": {"kind":"damage","scaling":{"atk":1},"hits":[0.1392,0.1392,0.1392,0.1392,0.1392],"canCrit":true},
          "11": {"kind":"damage","scaling":{"atk":1},"hits":[0.1507,0.1507,0.1507,0.1507,0.1507],"canCrit":true},
          "12": {"kind":"damage","scaling":{"atk":1},"hits":[0.16219999999999998,0.16219999999999998,0.16219999999999998,0.16219999999999998,0.16219999999999998],"canCrit":true},
          "13": {"kind":"damage","scaling":{"atk":1},"hits":[0.17370000000000002,0.17370000000000002,0.17370000000000002,0.17370000000000002,0.17370000000000002],"canCrit":true},
          "14": {"kind":"damage","scaling":{"atk":1},"hits":[0.18510000000000001,0.18510000000000001,0.18510000000000001,0.18510000000000001,0.18510000000000001],"canCrit":true},
          "15": {"kind":"damage","scaling":{"atk":1},"hits":[0.1966,0.1966,0.1966,0.1966,0.1966],"canCrit":true},
          "16": {"kind":"damage","scaling":{"atk":1},"hits":[0.20809999999999998,0.20809999999999998,0.20809999999999998,0.20809999999999998,0.20809999999999998],"canCrit":true},
          "17": {"kind":"damage","scaling":{"atk":1},"hits":[0.21960000000000002,0.21960000000000002,0.21960000000000002,0.21960000000000002,0.21960000000000002],"canCrit":true},
          "18": {"kind":"damage","scaling":{"atk":1},"hits":[0.2311,0.2311,0.2311,0.2311,0.2311],"canCrit":true},
          "19": {"kind":"damage","scaling":{"atk":1},"hits":[0.2425,0.2425,0.2425,0.2425,0.2425],"canCrit":true},
          "20": {"kind":"damage","scaling":{"atk":1},"hits":[0.254,0.254,0.254,0.254,0.254],"canCrit":true}
        }
      },
      "1513:7:4": {
        "id":"1513:7:4","name":"Stormfront - Moby Jr. Coordinated Attack DMG","group":"Forte Circuit","sourceId":"character:1513:1513:7:4","reviewFingerprint":"48087fbee8f26f0447152f0626d55eb82d1fa879203bad85df10cdef66e8bcf2","kind":"damage","damageType":"outro","element":"spectro","tags":["coordinated","off-field"],"skillLevelIndex":2,
        formulas: {
          "1": {"kind":"damage","scaling":{"atk":1},"hits":[0.1],"canCrit":true},
          "2": {"kind":"damage","scaling":{"atk":1},"hits":[0.1082],"canCrit":true},
          "3": {"kind":"damage","scaling":{"atk":1},"hits":[0.1164],"canCrit":true},
          "4": {"kind":"damage","scaling":{"atk":1},"hits":[0.12789999999999999],"canCrit":true},
          "5": {"kind":"damage","scaling":{"atk":1},"hits":[0.1361],"canCrit":true},
          "6": {"kind":"damage","scaling":{"atk":1},"hits":[0.1456],"canCrit":true},
          "7": {"kind":"damage","scaling":{"atk":1},"hits":[0.15869999999999998],"canCrit":true},
          "8": {"kind":"damage","scaling":{"atk":1},"hits":[0.1718],"canCrit":true},
          "9": {"kind":"damage","scaling":{"atk":1},"hits":[0.18489999999999998],"canCrit":true},
          "10": {"kind":"damage","scaling":{"atk":1},"hits":[0.1989],"canCrit":true},
          "11": {"kind":"damage","scaling":{"atk":1},"hits":[0.21530000000000002],"canCrit":true},
          "12": {"kind":"damage","scaling":{"atk":1},"hits":[0.23170000000000002],"canCrit":true},
          "13": {"kind":"damage","scaling":{"atk":1},"hits":[0.2481],"canCrit":true},
          "14": {"kind":"damage","scaling":{"atk":1},"hits":[0.2645],"canCrit":true},
          "15": {"kind":"damage","scaling":{"atk":1},"hits":[0.2809],"canCrit":true},
          "16": {"kind":"damage","scaling":{"atk":1},"hits":[0.2973],"canCrit":true},
          "17": {"kind":"damage","scaling":{"atk":1},"hits":[0.31370000000000003],"canCrit":true},
          "18": {"kind":"damage","scaling":{"atk":1},"hits":[0.3301],"canCrit":true},
          "19": {"kind":"damage","scaling":{"atk":1},"hits":[0.3465],"canCrit":true},
          "20": {"kind":"damage","scaling":{"atk":1},"hits":[0.3629],"canCrit":true}
        }
      },
      "1513:7:5": {
        "id":"1513:7:5","name":"Stormfront - Tune Rupture Response - Chambered Round DMG","group":"Forte Circuit","sourceId":"character:1513:1513:7:5","reviewFingerprint":"48087fbee8f26f0447152f0626d55eb82d1fa879203bad85df10cdef66e8bcf2","kind":"damage","damageType":"tune-break","element":"spectro","tags":["forte"],"skillLevelIndex":2,
        formulas: {
          "1": {"kind":"tune-amp","amps":[1.5]},
          "2": {"kind":"tune-amp","amps":[1.6230000000000002]},
          "3": {"kind":"tune-amp","amps":[1.746]},
          "4": {"kind":"tune-amp","amps":[1.9182]},
          "5": {"kind":"tune-amp","amps":[2.0412]},
          "6": {"kind":"tune-amp","amps":[2.1827]},
          "7": {"kind":"tune-amp","amps":[2.3794999999999997]},
          "8": {"kind":"tune-amp","amps":[2.5763]},
          "9": {"kind":"tune-amp","amps":[2.7731]},
          "10": {"kind":"tune-amp","amps":[2.9822]},
          "11": {"kind":"tune-amp","amps":[3.2281999999999997]},
          "12": {"kind":"tune-amp","amps":[3.4742]},
          "13": {"kind":"tune-amp","amps":[3.7201999999999997]},
          "14": {"kind":"tune-amp","amps":[3.9662]},
          "15": {"kind":"tune-amp","amps":[4.2122]},
          "16": {"kind":"tune-amp","amps":[4.4582]},
          "17": {"kind":"tune-amp","amps":[4.7042]},
          "18": {"kind":"tune-amp","amps":[4.9502]},
          "19": {"kind":"tune-amp","amps":[5.1962]},
          "20": {"kind":"tune-amp","amps":[5.442200000000001]}
        }
      },
      "1513:7:6": {
        "id":"1513:7:6","name":"Stormfront - Tune Concord Response - Chambered Round DMG","group":"Forte Circuit","sourceId":"character:1513:1513:7:6","reviewFingerprint":"48087fbee8f26f0447152f0626d55eb82d1fa879203bad85df10cdef66e8bcf2","kind":"damage","damageType":"tune-break","element":"spectro","tags":["forte"],"skillLevelIndex":2,
        formulas: {
          "1": {"kind":"tune-amp","amps":[0.15],"ignoresDefense":true},
          "2": {"kind":"tune-amp","amps":[0.1623],"ignoresDefense":true},
          "3": {"kind":"tune-amp","amps":[0.1746],"ignoresDefense":true},
          "4": {"kind":"tune-amp","amps":[0.19190000000000002],"ignoresDefense":true},
          "5": {"kind":"tune-amp","amps":[0.20420000000000002],"ignoresDefense":true},
          "6": {"kind":"tune-amp","amps":[0.2183],"ignoresDefense":true},
          "7": {"kind":"tune-amp","amps":[0.23800000000000002],"ignoresDefense":true},
          "8": {"kind":"tune-amp","amps":[0.2577],"ignoresDefense":true},
          "9": {"kind":"tune-amp","amps":[0.2774],"ignoresDefense":true},
          "10": {"kind":"tune-amp","amps":[0.2983],"ignoresDefense":true},
          "11": {"kind":"tune-amp","amps":[0.32289999999999996],"ignoresDefense":true},
          "12": {"kind":"tune-amp","amps":[0.3475],"ignoresDefense":true},
          "13": {"kind":"tune-amp","amps":[0.3721],"ignoresDefense":true},
          "14": {"kind":"tune-amp","amps":[0.3967],"ignoresDefense":true},
          "15": {"kind":"tune-amp","amps":[0.4213],"ignoresDefense":true},
          "16": {"kind":"tune-amp","amps":[0.4459],"ignoresDefense":true},
          "17": {"kind":"tune-amp","amps":[0.4705],"ignoresDefense":true},
          "18": {"kind":"tune-amp","amps":[0.4951],"ignoresDefense":true},
          "19": {"kind":"tune-amp","amps":[0.5196999999999999],"ignoresDefense":true},
          "20": {"kind":"tune-amp","amps":[0.5443],"ignoresDefense":true}
        }
      },
      "1513:rod-technique-heal": {
        "id":"1513:rod-technique-heal","name":"Basic Attack - Rod Technique Stage 3 Healing","group":"Normal Attack","sourceId":"character:1513:1513:rod-technique-heal","reviewFingerprint":"48087fbee8f26f0447152f0626d55eb82d1fa879203bad85df10cdef66e8bcf2","kind":"healing","skillLevelIndex":0,"recipient":"team",
        formulas: {
          "1": {"kind":"healing","scaling":{"hp":1},"motionValue":0.0027,"flatValue":55},
          "2": {"kind":"healing","scaling":{"hp":1},"motionValue":0.0028000000000000004,"flatValue":61},
          "3": {"kind":"healing","scaling":{"hp":1},"motionValue":0.0029,"flatValue":68},
          "4": {"kind":"healing","scaling":{"hp":1},"motionValue":0.003,"flatValue":77},
          "5": {"kind":"healing","scaling":{"hp":1},"motionValue":0.0033,"flatValue":86},
          "6": {"kind":"healing","scaling":{"hp":1},"motionValue":0.0034999999999999996,"flatValue":96},
          "7": {"kind":"healing","scaling":{"hp":1},"motionValue":0.0039000000000000003,"flatValue":97},
          "8": {"kind":"healing","scaling":{"hp":1},"motionValue":0.0043,"flatValue":100},
          "9": {"kind":"healing","scaling":{"hp":1},"motionValue":0.0048,"flatValue":101},
          "10": {"kind":"healing","scaling":{"hp":1},"motionValue":0.005699999999999999,"flatValue":104},
          "11": {"kind":"healing","scaling":{"hp":1},"motionValue":0.0060999999999999995,"flatValue":113},
          "12": {"kind":"healing","scaling":{"hp":1},"motionValue":0.0066,"flatValue":121},
          "13": {"kind":"healing","scaling":{"hp":1},"motionValue":0.0070999999999999995,"flatValue":130},
          "14": {"kind":"healing","scaling":{"hp":1},"motionValue":0.0075,"flatValue":139},
          "15": {"kind":"healing","scaling":{"hp":1},"motionValue":0.008,"flatValue":147},
          "16": {"kind":"healing","scaling":{"hp":1},"motionValue":0.0085,"flatValue":156},
          "17": {"kind":"healing","scaling":{"hp":1},"motionValue":0.0089,"flatValue":164},
          "18": {"kind":"healing","scaling":{"hp":1},"motionValue":0.009399999999999999,"flatValue":173},
          "19": {"kind":"healing","scaling":{"hp":1},"motionValue":0.009899999999999999,"flatValue":182},
          "20": {"kind":"healing","scaling":{"hp":1},"motionValue":0.0104,"flatValue":190}
        }
      }
    }
  }
}

export const reviewedEchoes40: Record<string, EchoMechanics> = {
  "6000226": {
    "id":"6000226","name":"Deep Digger","description":"Transform into a Deep Digger and charge at enemies, dealing 205.20% Glacio DMG. Directions can be adjusted while charging.\nCD: 8s","sourceId":"echo:6000226","reviewFingerprint":"41f77e473df230c797bf3c9b453bab32a84fadbc046b0554bafca71b8c8f6843:d801aa1fb7ddcc330a5e3173372ea6af4a3d08ec58074478e85aa5603e926658","cooldownSeconds":8,"effects":[],
    actions: {
      "echo:6000226:skill": {
        "id":"echo:6000226:skill","name":"Deep Digger - Echo Skill","description":"Transform into a Deep Digger and charge at enemies, dealing 114.00% Glacio DMG. Directions can be adjusted while charging.\nCD: 8s · Transform into a Deep Digger and charge at enemies, dealing 136.80% Glacio DMG. Directions can be adjusted while charging.\nCD: 8s · Transform into a Deep Digger and charge at enemies, dealing 159.60% Glacio DMG. Directions can be adjusted while charging.\nCD: 8s · Transform into a Deep Digger and charge at enemies, dealing 182.40% Glacio DMG. Directions can be adjusted while charging.\nCD: 8s · Transform into a Deep Digger and charge at enemies, dealing 205.20% Glacio DMG. Directions can be adjusted while charging.\nCD: 8s","sourceId":"echo:6000226:echo:6000226:skill","reviewFingerprint":"41f77e473df230c797bf3c9b453bab32a84fadbc046b0554bafca71b8c8f6843","kind":"damage","damageType":"echo","element":"glacio",
        formulas: {
          "1": {"kind":"damage","scaling":{"atk":1},"hits":[1.14],"canCrit":true},
          "2": {"kind":"damage","scaling":{"atk":1},"hits":[1.368],"canCrit":true},
          "3": {"kind":"damage","scaling":{"atk":1},"hits":[1.5959999999999999],"canCrit":true},
          "4": {"kind":"damage","scaling":{"atk":1},"hits":[1.824],"canCrit":true},
          "5": {"kind":"damage","scaling":{"atk":1},"hits":[2.052],"canCrit":true}
        }
      }
    }
  },
  "6000227": {
    "id":"6000227","name":"Mirabelle MBD-01","description":"Summon a Mirabelle MBD-01 to continuously attack enemies, dealing up to 2 instances of 38.52% and 4 instances of 28.89% Spectro DMG.\nCD: 15s","sourceId":"echo:6000227","reviewFingerprint":"f3ed11c82d85743589d6cabe4f53b64d38ec3df9ef2c267b603428c9800a5508:d801aa1fb7ddcc330a5e3173372ea6af4a3d08ec58074478e85aa5603e926658","cooldownSeconds":15,"effects":[],
    actions: {
      "echo:6000227:skill": {
        "id":"echo:6000227:skill","name":"Mirabelle MBD-01 - Echo Skill","description":"Summon a Mirabelle MBD-01 to continuously attack enemies, dealing up to 2 instances of 21.40% and 4 instances of 16.05% Spectro DMG.\nCD: 15s · Summon a Mirabelle MBD-01 to continuously attack enemies, dealing up to 2 instances of 25.68% and 4 instances of 19.26% Spectro DMG.\nCD: 15s · Summon a Mirabelle MBD-01 to continuously attack enemies, dealing up to 2 instances of 29.96% and 4 instances of 22.47% Spectro DMG.\nCD: 15s · Summon a Mirabelle MBD-01 to continuously attack enemies, dealing up to 2 instances of 34.24% and 4 instances of 25.68% Spectro DMG.\nCD: 15s · Summon a Mirabelle MBD-01 to continuously attack enemies, dealing up to 2 instances of 38.52% and 4 instances of 28.89% Spectro DMG.\nCD: 15s","sourceId":"echo:6000227:echo:6000227:skill","reviewFingerprint":"f3ed11c82d85743589d6cabe4f53b64d38ec3df9ef2c267b603428c9800a5508","kind":"damage","damageType":"echo","element":"spectro",
        formulas: {
          "1": {"kind":"damage","scaling":{"atk":1},"hits":[0.214,0.214,0.1605,0.1605,0.1605,0.1605],"canCrit":true},
          "2": {"kind":"damage","scaling":{"atk":1},"hits":[0.2568,0.2568,0.19260000000000002,0.19260000000000002,0.19260000000000002,0.19260000000000002],"canCrit":true},
          "3": {"kind":"damage","scaling":{"atk":1},"hits":[0.29960000000000003,0.29960000000000003,0.22469999999999998,0.22469999999999998,0.22469999999999998,0.22469999999999998],"canCrit":true},
          "4": {"kind":"damage","scaling":{"atk":1},"hits":[0.34240000000000004,0.34240000000000004,0.2568,0.2568,0.2568,0.2568],"canCrit":true},
          "5": {"kind":"damage","scaling":{"atk":1},"hits":[0.38520000000000004,0.38520000000000004,0.2889,0.2889,0.2889,0.2889],"canCrit":true}
        }
      }
    }
  },
  "6000228": {
    "id":"6000228","name":"Scavenging Miner","description":"Summon a Scavenging Miner to hurl objects at enemies, dealing 129.60% Aero DMG.\nCD: 8s","sourceId":"echo:6000228","reviewFingerprint":"70b759fde325339146be0958f217fc34c83cccf7cac1826d9c6ee77f42a0fd20:d801aa1fb7ddcc330a5e3173372ea6af4a3d08ec58074478e85aa5603e926658","cooldownSeconds":8,"effects":[],
    actions: {
      "echo:6000228:skill": {
        "id":"echo:6000228:skill","name":"Scavenging Miner - Echo Skill","description":"Summon a Scavenging Miner to hurl objects at enemies, dealing 72.00% Aero DMG.\nCD: 8s · Summon a Scavenging Miner to hurl objects at enemies, dealing 86.40% Aero DMG.\nCD: 8s · Summon a Scavenging Miner to hurl objects at enemies, dealing 100.80% Aero DMG.\nCD: 8s · Summon a Scavenging Miner to hurl objects at enemies, dealing 115.20% Aero DMG.\nCD: 8s · Summon a Scavenging Miner to hurl objects at enemies, dealing 129.60% Aero DMG.\nCD: 8s","sourceId":"echo:6000228:echo:6000228:skill","reviewFingerprint":"70b759fde325339146be0958f217fc34c83cccf7cac1826d9c6ee77f42a0fd20","kind":"damage","damageType":"echo","element":"aero",
        formulas: {
          "1": {"kind":"damage","scaling":{"atk":1},"hits":[0.72],"canCrit":true},
          "2": {"kind":"damage","scaling":{"atk":1},"hits":[0.8640000000000001],"canCrit":true},
          "3": {"kind":"damage","scaling":{"atk":1},"hits":[1.008],"canCrit":true},
          "4": {"kind":"damage","scaling":{"atk":1},"hits":[1.1520000000000001],"canCrit":true},
          "5": {"kind":"damage","scaling":{"atk":1},"hits":[1.296],"canCrit":true}
        }
      }
    }
  },
  "6000229": {
    "id":"6000229","name":"Scavenging Miner: Fractured","description":"Transform into a Scavenging Miner: Fractured and charge into enemies, dealing 1 instance of 41.04% and 1 instance of 164.16% Aero DMG.\nCD: 8s","sourceId":"echo:6000229","reviewFingerprint":"e93feb385709b5ef431896e87c8462899209f13d0ec28b2d811f598778c0bcee:d801aa1fb7ddcc330a5e3173372ea6af4a3d08ec58074478e85aa5603e926658","cooldownSeconds":8,"effects":[],
    actions: {
      "echo:6000229:skill": {
        "id":"echo:6000229:skill","name":"Scavenging Miner: Fractured - Echo Skill","description":"Transform into a Scavenging Miner: Fractured and charge into enemies, dealing 1 instance of 22.80% and 1 instance of 91.20% Aero DMG.\nCD: 8s · Transform into a Scavenging Miner: Fractured and charge into enemies, dealing 1 instance of 27.36% and 1 instance of 109.44% Aero DMG.\nCD: 8s · Transform into a Scavenging Miner: Fractured and charge into enemies, dealing 1 instance of 31.92% and 1 instance of 127.68% Aero DMG.\nCD: 8s · Transform into a Scavenging Miner: Fractured and charge into enemies, dealing 1 instance of 36.48% and 1 instance of 145.92% Aero DMG.\nCD: 8s · Transform into a Scavenging Miner: Fractured and charge into enemies, dealing 1 instance of 41.04% and 1 instance of 164.16% Aero DMG.\nCD: 8s","sourceId":"echo:6000229:echo:6000229:skill","reviewFingerprint":"e93feb385709b5ef431896e87c8462899209f13d0ec28b2d811f598778c0bcee","kind":"damage","damageType":"echo","element":"aero",
        formulas: {
          "1": {"kind":"damage","scaling":{"atk":1},"hits":[0.228,0.912],"canCrit":true},
          "2": {"kind":"damage","scaling":{"atk":1},"hits":[0.2736,1.0944],"canCrit":true},
          "3": {"kind":"damage","scaling":{"atk":1},"hits":[0.31920000000000004,1.2768000000000002],"canCrit":true},
          "4": {"kind":"damage","scaling":{"atk":1},"hits":[0.36479999999999996,1.4591999999999998],"canCrit":true},
          "5": {"kind":"damage","scaling":{"atk":1},"hits":[0.4104,1.6416],"canCrit":true}
        }
      }
    }
  },
  "6000230": {
    "id":"6000230","name":"R8-DIO LDR600","description":"Transform into a R8-DIO LDR600 and ram enemies, dealing 2 instances of 102.60% Electro DMG.\nCD: 8s","sourceId":"echo:6000230","reviewFingerprint":"ec560f3ef2302415edfc5a72acafce180823aa7ab811795300027543a61a9a6d:d801aa1fb7ddcc330a5e3173372ea6af4a3d08ec58074478e85aa5603e926658","cooldownSeconds":8,"effects":[],
    actions: {
      "echo:6000230:skill": {
        "id":"echo:6000230:skill","name":"R8-DIO LDR600 - Echo Skill","description":"Transform into a R8-DIO LDR600 and ram enemies, dealing 2 instances of 57.00% Electro DMG.\nCD: 8s · Transform into a R8-DIO LDR600 and ram enemies, dealing 2 instances of 68.40% Electro DMG.\nCD: 8s · Transform into a R8-DIO LDR600 and ram enemies, dealing 2 instances of 79.80% Electro DMG.\nCD: 8s · Transform into a R8-DIO LDR600 and ram enemies, dealing 2 instances of 91.20% Electro DMG.\nCD: 8s · Transform into a R8-DIO LDR600 and ram enemies, dealing 2 instances of 102.60% Electro DMG.\nCD: 8s","sourceId":"echo:6000230:echo:6000230:skill","reviewFingerprint":"ec560f3ef2302415edfc5a72acafce180823aa7ab811795300027543a61a9a6d","kind":"damage","damageType":"echo","element":"electro",
        formulas: {
          "1": {"kind":"damage","scaling":{"atk":1},"hits":[0.57,0.57],"canCrit":true},
          "2": {"kind":"damage","scaling":{"atk":1},"hits":[0.684,0.684],"canCrit":true},
          "3": {"kind":"damage","scaling":{"atk":1},"hits":[0.7979999999999999,0.7979999999999999],"canCrit":true},
          "4": {"kind":"damage","scaling":{"atk":1},"hits":[0.912,0.912],"canCrit":true},
          "5": {"kind":"damage","scaling":{"atk":1},"hits":[1.026,1.026],"canCrit":true}
        }
      }
    }
  },
  "6000231": {
    "id":"6000231","name":"R8-DIO LDR600: Fractured","description":"Summon a R8-DIO LDR600: Fractured to attack enemies, dealing 1 instance of 51.84% and 1 instance of 77.76% Electro DMG.\nCD: 8s","sourceId":"echo:6000231","reviewFingerprint":"4fc91c87efc8ed961885e104d9a8c78abe207e82f35e15a35b00511a51a2238d:d801aa1fb7ddcc330a5e3173372ea6af4a3d08ec58074478e85aa5603e926658","cooldownSeconds":8,"effects":[],
    actions: {
      "echo:6000231:skill": {
        "id":"echo:6000231:skill","name":"R8-DIO LDR600: Fractured - Echo Skill","description":"Summon a R8-DIO LDR600: Fractured to attack enemies, dealing 1 instance of 28.80% and 1 instance of 43.20% Electro DMG.\nCD: 8s · Summon a R8-DIO LDR600: Fractured to attack enemies, dealing 1 instance of 34.56% and 1 instance of 51.84% Electro DMG.\nCD: 8s · Summon a R8-DIO LDR600: Fractured to attack enemies, dealing 1 instance of 40.32% and 1 instance of 60.48% Electro DMG.\nCD: 8s · Summon a R8-DIO LDR600: Fractured to attack enemies, dealing 1 instance of 46.08% and 1 instance of 69.12% Electro DMG.\nCD: 8s · Summon a R8-DIO LDR600: Fractured to attack enemies, dealing 1 instance of 51.84% and 1 instance of 77.76% Electro DMG.\nCD: 8s","sourceId":"echo:6000231:echo:6000231:skill","reviewFingerprint":"4fc91c87efc8ed961885e104d9a8c78abe207e82f35e15a35b00511a51a2238d","kind":"damage","damageType":"echo","element":"electro",
        formulas: {
          "1": {"kind":"damage","scaling":{"atk":1},"hits":[0.28800000000000003,0.43200000000000005],"canCrit":true},
          "2": {"kind":"damage","scaling":{"atk":1},"hits":[0.3456,0.5184000000000001],"canCrit":true},
          "3": {"kind":"damage","scaling":{"atk":1},"hits":[0.4032,0.6048],"canCrit":true},
          "4": {"kind":"damage","scaling":{"atk":1},"hits":[0.4608,0.6912],"canCrit":true},
          "5": {"kind":"damage","scaling":{"atk":1},"hits":[0.5184000000000001,0.7776000000000001],"canCrit":true}
        }
      }
    }
  },
  "6000232": {
    "id":"6000232","name":"Boomie Zoomie","description":"Summon a Boomie Zoomie to ram enemies, dealing 123.26% Fusion DMG, followed by 6 instances of 11.55% Fusion DMG.\nCD: 15s","sourceId":"echo:6000232","reviewFingerprint":"9232b52f9fa3685f586017495f07c56bb9fb8848be4473e9342fa734a5716da2:d801aa1fb7ddcc330a5e3173372ea6af4a3d08ec58074478e85aa5603e926658","cooldownSeconds":15,"effects":[],
    actions: {
      "echo:6000232:skill": {
        "id":"echo:6000232:skill","name":"Boomie Zoomie - Echo Skill","description":"Summon a Boomie Zoomie to ram enemies, dealing 68.48% Fusion DMG, followed by 6 instances of 6.42% Fusion DMG.\nCD: 15s · Summon a Boomie Zoomie to ram enemies, dealing 82.17% Fusion DMG, followed by 6 instances of 7.70% Fusion DMG.\nCD: 15s · Summon a Boomie Zoomie to ram enemies, dealing 95.87% Fusion DMG, followed by 6 instances of 8.98% Fusion DMG.\nCD: 15s · Summon a Boomie Zoomie to ram enemies, dealing 109.56% Fusion DMG, followed by 6 instances of 10.27% Fusion DMG.\nCD: 15s · Summon a Boomie Zoomie to ram enemies, dealing 123.26% Fusion DMG, followed by 6 instances of 11.55% Fusion DMG.\nCD: 15s","sourceId":"echo:6000232:echo:6000232:skill","reviewFingerprint":"9232b52f9fa3685f586017495f07c56bb9fb8848be4473e9342fa734a5716da2","kind":"damage","damageType":"echo","element":"fusion",
        formulas: {
          "1": {"kind":"damage","scaling":{"atk":1},"hits":[0.6848000000000001,0.0642,0.0642,0.0642,0.0642,0.0642,0.0642],"canCrit":true},
          "2": {"kind":"damage","scaling":{"atk":1},"hits":[0.8217,0.077,0.077,0.077,0.077,0.077,0.077],"canCrit":true},
          "3": {"kind":"damage","scaling":{"atk":1},"hits":[0.9587,0.0898,0.0898,0.0898,0.0898,0.0898,0.0898],"canCrit":true},
          "4": {"kind":"damage","scaling":{"atk":1},"hits":[1.0956000000000001,0.1027,0.1027,0.1027,0.1027,0.1027,0.1027],"canCrit":true},
          "5": {"kind":"damage","scaling":{"atk":1},"hits":[1.2326000000000001,0.1155,0.1155,0.1155,0.1155,0.1155,0.1155],"canCrit":true}
        }
      }
    }
  },
  "6000233": {
    "id":"6000233","name":"Boomie Zoomie: Fractured","description":"Summon a Boomie Zoomie: Fractured to ram enemies, dealing 123.26% Fusion DMG, followed by 6 instances of 11.55% Fusion DMG.\nCD: 15s","sourceId":"echo:6000233","reviewFingerprint":"a53456d66324b07f4e3f7ab8b38c1d9bf2c85af0dcfbc449bd2e763c3e50f201:d801aa1fb7ddcc330a5e3173372ea6af4a3d08ec58074478e85aa5603e926658","cooldownSeconds":15,"effects":[],
    actions: {
      "echo:6000233:skill": {
        "id":"echo:6000233:skill","name":"Boomie Zoomie: Fractured - Echo Skill","description":"Summon a Boomie Zoomie: Fractured to ram enemies, dealing 68.48% Fusion DMG, followed by 6 instances of 6.42% Fusion DMG.\nCD: 15s · Summon a Boomie Zoomie: Fractured to ram enemies, dealing 82.17% Fusion DMG, followed by 6 instances of 7.70% Fusion DMG.\nCD: 15s · Summon a Boomie Zoomie: Fractured to ram enemies, dealing 95.87% Fusion DMG, followed by 6 instances of 8.98% Fusion DMG.\nCD: 15s · Summon a Boomie Zoomie: Fractured to ram enemies, dealing 109.56% Fusion DMG, followed by 6 instances of 10.27% Fusion DMG.\nCD: 15s · Summon a Boomie Zoomie: Fractured to ram enemies, dealing 123.26% Fusion DMG, followed by 6 instances of 11.55% Fusion DMG.\nCD: 15s","sourceId":"echo:6000233:echo:6000233:skill","reviewFingerprint":"a53456d66324b07f4e3f7ab8b38c1d9bf2c85af0dcfbc449bd2e763c3e50f201","kind":"damage","damageType":"echo","element":"fusion",
        formulas: {
          "1": {"kind":"damage","scaling":{"atk":1},"hits":[0.6848000000000001,0.0642,0.0642,0.0642,0.0642,0.0642,0.0642],"canCrit":true},
          "2": {"kind":"damage","scaling":{"atk":1},"hits":[0.8217,0.077,0.077,0.077,0.077,0.077,0.077],"canCrit":true},
          "3": {"kind":"damage","scaling":{"atk":1},"hits":[0.9587,0.0898,0.0898,0.0898,0.0898,0.0898,0.0898],"canCrit":true},
          "4": {"kind":"damage","scaling":{"atk":1},"hits":[1.0956000000000001,0.1027,0.1027,0.1027,0.1027,0.1027,0.1027],"canCrit":true},
          "5": {"kind":"damage","scaling":{"atk":1},"hits":[1.2326000000000001,0.1155,0.1155,0.1155,0.1155,0.1155,0.1155],"canCrit":true}
        }
      }
    }
  },
  "6000234": {
    "id":"6000234","name":"Wreckborn Siren","description":"Summon a Wreckborn Siren to attack enemies, dealing 218.88% Aero DMG.\nThe Resonator with this Echo equipped in their main slot gains 12.00% Aero DMG Bonus and 12.00% Basic Attack DMG Bonus. Entering the field with an Intro Skill also summons the Wreckborn Siren, dealing 54.72% Aero DMG to enemies.\nCD: 20s","sourceId":"echo:6000234","reviewFingerprint":"c3cab8e3cadff86da205e922da2de11059057f9c440dc904eff29697c125e6f0:64e816310120f7075b1e1f64d5940968bf1e3149953729579bf2a3c1416e2ab5","cooldownSeconds":20,"effects":[],
    actions: {
      "echo:6000234:skill:1": {
        "id":"echo:6000234:skill:1","name":"Wreckborn Siren - Echo Skill 1","description":"Summon a Wreckborn Siren to attack enemies, dealing 121.60% Aero DMG.\nThe Resonator with this Echo equipped in their main slot gains 12.00% Aero DMG Bonus and 12.00% Basic Attack DMG Bonus. Entering the field with an Intro Skill also summons the Wreckborn Siren, dealing 30.40% Aero DMG to enemies.\nCD: 20s · Summon a Wreckborn Siren to attack enemies, dealing 145.92% Aero DMG.\nThe Resonator with this Echo equipped in their main slot gains 12.00% Aero DMG Bonus and 12.00% Basic Attack DMG Bonus. Entering the field with an Intro Skill also summons the Wreckborn Siren, dealing 36.48% Aero DMG to enemies.\nCD: 20s · Summon a Wreckborn Siren to attack enemies, dealing 170.24% Aero DMG.\nThe Resonator with this Echo equipped in their main slot gains 12.00% Aero DMG Bonus and 12.00% Basic Attack DMG Bonus. Entering the field with an Intro Skill also summons the Wreckborn Siren, dealing 42.56% Aero DMG to enemies.\nCD: 20s · Summon a Wreckborn Siren to attack enemies, dealing 194.56% Aero DMG.\nThe Resonator with this Echo equipped in their main slot gains 12.00% Aero DMG Bonus and 12.00% Basic Attack DMG Bonus. Entering the field with an Intro Skill also summons the Wreckborn Siren, dealing 48.64% Aero DMG to enemies.\nCD: 20s · Summon a Wreckborn Siren to attack enemies, dealing 218.88% Aero DMG.\nThe Resonator with this Echo equipped in their main slot gains 12.00% Aero DMG Bonus and 12.00% Basic Attack DMG Bonus. Entering the field with an Intro Skill also summons the Wreckborn Siren, dealing 54.72% Aero DMG to enemies.\nCD: 20s","sourceId":"echo:6000234:echo:6000234:skill:1","reviewFingerprint":"c3cab8e3cadff86da205e922da2de11059057f9c440dc904eff29697c125e6f0","kind":"damage","damageType":"echo","element":"aero",
        formulas: {
          "1": {"kind":"damage","scaling":{"atk":1},"hits":[1.216],"canCrit":true},
          "2": {"kind":"damage","scaling":{"atk":1},"hits":[1.4591999999999998],"canCrit":true},
          "3": {"kind":"damage","scaling":{"atk":1},"hits":[1.7024000000000001],"canCrit":true},
          "4": {"kind":"damage","scaling":{"atk":1},"hits":[1.9456],"canCrit":true},
          "5": {"kind":"damage","scaling":{"atk":1},"hits":[2.1888],"canCrit":true}
        }
      },
      "echo:6000234:skill:2": {
        "id":"echo:6000234:skill:2","name":"Wreckborn Siren - Intro Summon","description":"Summon a Wreckborn Siren to attack enemies, dealing 121.60% Aero DMG.\nThe Resonator with this Echo equipped in their main slot gains 12.00% Aero DMG Bonus and 12.00% Basic Attack DMG Bonus. Entering the field with an Intro Skill also summons the Wreckborn Siren, dealing 30.40% Aero DMG to enemies.\nCD: 20s · Summon a Wreckborn Siren to attack enemies, dealing 145.92% Aero DMG.\nThe Resonator with this Echo equipped in their main slot gains 12.00% Aero DMG Bonus and 12.00% Basic Attack DMG Bonus. Entering the field with an Intro Skill also summons the Wreckborn Siren, dealing 36.48% Aero DMG to enemies.\nCD: 20s · Summon a Wreckborn Siren to attack enemies, dealing 170.24% Aero DMG.\nThe Resonator with this Echo equipped in their main slot gains 12.00% Aero DMG Bonus and 12.00% Basic Attack DMG Bonus. Entering the field with an Intro Skill also summons the Wreckborn Siren, dealing 42.56% Aero DMG to enemies.\nCD: 20s · Summon a Wreckborn Siren to attack enemies, dealing 194.56% Aero DMG.\nThe Resonator with this Echo equipped in their main slot gains 12.00% Aero DMG Bonus and 12.00% Basic Attack DMG Bonus. Entering the field with an Intro Skill also summons the Wreckborn Siren, dealing 48.64% Aero DMG to enemies.\nCD: 20s · Summon a Wreckborn Siren to attack enemies, dealing 218.88% Aero DMG.\nThe Resonator with this Echo equipped in their main slot gains 12.00% Aero DMG Bonus and 12.00% Basic Attack DMG Bonus. Entering the field with an Intro Skill also summons the Wreckborn Siren, dealing 54.72% Aero DMG to enemies.\nCD: 20s","sourceId":"echo:6000234:echo:6000234:skill:2","reviewFingerprint":"c3cab8e3cadff86da205e922da2de11059057f9c440dc904eff29697c125e6f0","kind":"damage","damageType":"echo","element":"aero",
        formulas: {
          "1": {"kind":"damage","scaling":{"atk":1},"hits":[0.304],"canCrit":true},
          "2": {"kind":"damage","scaling":{"atk":1},"hits":[0.36479999999999996],"canCrit":true},
          "3": {"kind":"damage","scaling":{"atk":1},"hits":[0.42560000000000003],"canCrit":true},
          "4": {"kind":"damage","scaling":{"atk":1},"hits":[0.4864],"canCrit":true},
          "5": {"kind":"damage","scaling":{"atk":1},"hits":[0.5472],"canCrit":true}
        }
      }
    }
  },
  "6000235": {
    "id":"6000235","name":"Wreckborn Siren: Fractured","description":"Summon a Wreckborn Siren: Fractured to attack enemies, dealing 218.88% Aero DMG.\nThe Resonator with this Echo equipped in their main slot gains 12.00% Aero DMG Bonus and 12.00% Basic Attack DMG Bonus. Entering the field with an Intro Skill also summons the Wreckborn Siren: Fractured, dealing 54.72% Aero DMG to enemies.\nCD: 20s","sourceId":"echo:6000235","reviewFingerprint":"d610d5a2e33d5cde30919d4f28755bad28ea664a8b144651a58ca69acc00f438:e8e37c2cbd2183086bd319a45660e835c20c789267aec538332890553b5cfd11","cooldownSeconds":20,"effects":[],
    actions: {
      "echo:6000235:skill:1": {
        "id":"echo:6000235:skill:1","name":"Wreckborn Siren: Fractured - Echo Skill 1","description":"Summon a Wreckborn Siren: Fractured to attack enemies, dealing 121.60% Aero DMG.\nThe Resonator with this Echo equipped in their main slot gains 12.00% Aero DMG Bonus and 12.00% Basic Attack DMG Bonus. Entering the field with an Intro Skill also summons the Wreckborn Siren: Fractured, dealing 30.40% Aero DMG to enemies.\nCD: 20s · Summon a Wreckborn Siren: Fractured to attack enemies, dealing 145.92% Aero DMG.\nThe Resonator with this Echo equipped in their main slot gains 12.00% Aero DMG Bonus and 12.00% Basic Attack DMG Bonus. Entering the field with an Intro Skill also summons the Wreckborn Siren: Fractured, dealing 36.48% Aero DMG to enemies.\nCD: 20s · Summon a Wreckborn Siren: Fractured to attack enemies, dealing 170.24% Aero DMG.\nThe Resonator with this Echo equipped in their main slot gains 12.00% Aero DMG Bonus and 12.00% Basic Attack DMG Bonus. Entering the field with an Intro Skill also summons the Wreckborn Siren: Fractured, dealing 42.56% Aero DMG to enemies.\nCD: 20s · Summon a Wreckborn Siren: Fractured to attack enemies, dealing 194.56% Aero DMG.\nThe Resonator with this Echo equipped in their main slot gains 12.00% Aero DMG Bonus and 12.00% Basic Attack DMG Bonus. Entering the field with an Intro Skill also summons the Wreckborn Siren: Fractured, dealing 48.64% Aero DMG to enemies.\nCD: 20s · Summon a Wreckborn Siren: Fractured to attack enemies, dealing 218.88% Aero DMG.\nThe Resonator with this Echo equipped in their main slot gains 12.00% Aero DMG Bonus and 12.00% Basic Attack DMG Bonus. Entering the field with an Intro Skill also summons the Wreckborn Siren: Fractured, dealing 54.72% Aero DMG to enemies.\nCD: 20s","sourceId":"echo:6000235:echo:6000235:skill:1","reviewFingerprint":"d610d5a2e33d5cde30919d4f28755bad28ea664a8b144651a58ca69acc00f438","kind":"damage","damageType":"echo","element":"aero",
        formulas: {
          "1": {"kind":"damage","scaling":{"atk":1},"hits":[1.216],"canCrit":true},
          "2": {"kind":"damage","scaling":{"atk":1},"hits":[1.4591999999999998],"canCrit":true},
          "3": {"kind":"damage","scaling":{"atk":1},"hits":[1.7024000000000001],"canCrit":true},
          "4": {"kind":"damage","scaling":{"atk":1},"hits":[1.9456],"canCrit":true},
          "5": {"kind":"damage","scaling":{"atk":1},"hits":[2.1888],"canCrit":true}
        }
      },
      "echo:6000235:skill:2": {
        "id":"echo:6000235:skill:2","name":"Wreckborn Siren: Fractured - Intro Summon","description":"Summon a Wreckborn Siren: Fractured to attack enemies, dealing 121.60% Aero DMG.\nThe Resonator with this Echo equipped in their main slot gains 12.00% Aero DMG Bonus and 12.00% Basic Attack DMG Bonus. Entering the field with an Intro Skill also summons the Wreckborn Siren: Fractured, dealing 30.40% Aero DMG to enemies.\nCD: 20s · Summon a Wreckborn Siren: Fractured to attack enemies, dealing 145.92% Aero DMG.\nThe Resonator with this Echo equipped in their main slot gains 12.00% Aero DMG Bonus and 12.00% Basic Attack DMG Bonus. Entering the field with an Intro Skill also summons the Wreckborn Siren: Fractured, dealing 36.48% Aero DMG to enemies.\nCD: 20s · Summon a Wreckborn Siren: Fractured to attack enemies, dealing 170.24% Aero DMG.\nThe Resonator with this Echo equipped in their main slot gains 12.00% Aero DMG Bonus and 12.00% Basic Attack DMG Bonus. Entering the field with an Intro Skill also summons the Wreckborn Siren: Fractured, dealing 42.56% Aero DMG to enemies.\nCD: 20s · Summon a Wreckborn Siren: Fractured to attack enemies, dealing 194.56% Aero DMG.\nThe Resonator with this Echo equipped in their main slot gains 12.00% Aero DMG Bonus and 12.00% Basic Attack DMG Bonus. Entering the field with an Intro Skill also summons the Wreckborn Siren: Fractured, dealing 48.64% Aero DMG to enemies.\nCD: 20s · Summon a Wreckborn Siren: Fractured to attack enemies, dealing 218.88% Aero DMG.\nThe Resonator with this Echo equipped in their main slot gains 12.00% Aero DMG Bonus and 12.00% Basic Attack DMG Bonus. Entering the field with an Intro Skill also summons the Wreckborn Siren: Fractured, dealing 54.72% Aero DMG to enemies.\nCD: 20s","sourceId":"echo:6000235:echo:6000235:skill:2","reviewFingerprint":"d610d5a2e33d5cde30919d4f28755bad28ea664a8b144651a58ca69acc00f438","kind":"damage","damageType":"echo","element":"aero",
        formulas: {
          "1": {"kind":"damage","scaling":{"atk":1},"hits":[0.304],"canCrit":true},
          "2": {"kind":"damage","scaling":{"atk":1},"hits":[0.36479999999999996],"canCrit":true},
          "3": {"kind":"damage","scaling":{"atk":1},"hits":[0.42560000000000003],"canCrit":true},
          "4": {"kind":"damage","scaling":{"atk":1},"hits":[0.4864],"canCrit":true},
          "5": {"kind":"damage","scaling":{"atk":1},"hits":[0.5472],"canCrit":true}
        }
      }
    }
  },
  "6000236": {
    "id":"6000236","name":"Wreck Shark","description":"Summon a Wreck Shark to attack enemies from a distance, dealing up to 8 instances of 24.06% Fusion DMG, and then dive at enemies to deal 45.01% Fusion DMG.\nCD: 20s","sourceId":"echo:6000236","reviewFingerprint":"02cbda93722995574700c7ebb91b623aa3d65a23c629949e5347db516591a915:d801aa1fb7ddcc330a5e3173372ea6af4a3d08ec58074478e85aa5603e926658","cooldownSeconds":20,"effects":[],
    actions: {
      "echo:6000236:skill": {
        "id":"echo:6000236:skill","name":"Wreck Shark - Echo Skill","description":"Summon a Wreck Shark to attack enemies from a distance, dealing up to 8 instances of 13.37% Fusion DMG, and then dive at enemies to deal 25.01% Fusion DMG.\nCD: 20s · Summon a Wreck Shark to attack enemies from a distance, dealing up to 8 instances of 16.04% Fusion DMG, and then dive at enemies to deal 30.01% Fusion DMG.\nCD: 20s · Summon a Wreck Shark to attack enemies from a distance, dealing up to 8 instances of 18.71% Fusion DMG, and then dive at enemies to deal 35.01% Fusion DMG.\nCD: 20s · Summon a Wreck Shark to attack enemies from a distance, dealing up to 8 instances of 21.39% Fusion DMG, and then dive at enemies to deal 40.01% Fusion DMG.\nCD: 20s · Summon a Wreck Shark to attack enemies from a distance, dealing up to 8 instances of 24.06% Fusion DMG, and then dive at enemies to deal 45.01% Fusion DMG.\nCD: 20s","sourceId":"echo:6000236:echo:6000236:skill","reviewFingerprint":"02cbda93722995574700c7ebb91b623aa3d65a23c629949e5347db516591a915","kind":"damage","damageType":"echo","element":"fusion",
        formulas: {
          "1": {"kind":"damage","scaling":{"atk":1},"hits":[0.13369999999999999,0.13369999999999999,0.13369999999999999,0.13369999999999999,0.13369999999999999,0.13369999999999999,0.13369999999999999,0.13369999999999999,0.2501],"canCrit":true},
          "2": {"kind":"damage","scaling":{"atk":1},"hits":[0.1604,0.1604,0.1604,0.1604,0.1604,0.1604,0.1604,0.1604,0.30010000000000003],"canCrit":true},
          "3": {"kind":"damage","scaling":{"atk":1},"hits":[0.18710000000000002,0.18710000000000002,0.18710000000000002,0.18710000000000002,0.18710000000000002,0.18710000000000002,0.18710000000000002,0.18710000000000002,0.35009999999999997],"canCrit":true},
          "4": {"kind":"damage","scaling":{"atk":1},"hits":[0.2139,0.2139,0.2139,0.2139,0.2139,0.2139,0.2139,0.2139,0.40009999999999996],"canCrit":true},
          "5": {"kind":"damage","scaling":{"atk":1},"hits":[0.24059999999999998,0.24059999999999998,0.24059999999999998,0.24059999999999998,0.24059999999999998,0.24059999999999998,0.24059999999999998,0.24059999999999998,0.4501],"canCrit":true}
        }
      }
    }
  },
  "6000237": {
    "id":"6000237","name":"Wreck Shark: Blast","description":"Summon a Wreck Shark: Blast to attack enemies from a distance, dealing up to 8 instances of 24.06% Fusion DMG.\nCD: 15s","sourceId":"echo:6000237","reviewFingerprint":"08779513c44005da59f38aedec61ecb741a2a48b8e5a589b8f1c5f38cb763b00:d801aa1fb7ddcc330a5e3173372ea6af4a3d08ec58074478e85aa5603e926658","cooldownSeconds":15,"effects":[],
    actions: {
      "echo:6000237:skill": {
        "id":"echo:6000237:skill","name":"Wreck Shark: Blast - Echo Skill","description":"Summon a Wreck Shark: Blast to attack enemies from a distance, dealing up to 8 instances of 13.37% Fusion DMG.\nCD: 15s · Summon a Wreck Shark: Blast to attack enemies from a distance, dealing up to 8 instances of 16.04% Fusion DMG.\nCD: 15s · Summon a Wreck Shark: Blast to attack enemies from a distance, dealing up to 8 instances of 18.71% Fusion DMG.\nCD: 15s · Summon a Wreck Shark: Blast to attack enemies from a distance, dealing up to 8 instances of 21.39% Fusion DMG.\nCD: 15s · Summon a Wreck Shark: Blast to attack enemies from a distance, dealing up to 8 instances of 24.06% Fusion DMG.\nCD: 15s","sourceId":"echo:6000237:echo:6000237:skill","reviewFingerprint":"08779513c44005da59f38aedec61ecb741a2a48b8e5a589b8f1c5f38cb763b00","kind":"damage","damageType":"echo","element":"fusion",
        formulas: {
          "1": {"kind":"damage","scaling":{"atk":1},"hits":[0.13369999999999999,0.13369999999999999,0.13369999999999999,0.13369999999999999,0.13369999999999999,0.13369999999999999,0.13369999999999999,0.13369999999999999],"canCrit":true},
          "2": {"kind":"damage","scaling":{"atk":1},"hits":[0.1604,0.1604,0.1604,0.1604,0.1604,0.1604,0.1604,0.1604],"canCrit":true},
          "3": {"kind":"damage","scaling":{"atk":1},"hits":[0.18710000000000002,0.18710000000000002,0.18710000000000002,0.18710000000000002,0.18710000000000002,0.18710000000000002,0.18710000000000002,0.18710000000000002],"canCrit":true},
          "4": {"kind":"damage","scaling":{"atk":1},"hits":[0.2139,0.2139,0.2139,0.2139,0.2139,0.2139,0.2139,0.2139],"canCrit":true},
          "5": {"kind":"damage","scaling":{"atk":1},"hits":[0.24059999999999998,0.24059999999999998,0.24059999999999998,0.24059999999999998,0.24059999999999998,0.24059999999999998,0.24059999999999998,0.24059999999999998],"canCrit":true}
        }
      }
    }
  },
  "6000238": {
    "id":"6000238","name":"Wreck Shark: Swift","description":"Transform into a Wreck Shark: Swift to burst out of the ground, dealing 107.28% Fusion DMG, and then plunge to deal 3 instances of 53.64% Fusion DMG to enemies.\nCD: 15s","sourceId":"echo:6000238","reviewFingerprint":"fab546d3748f0fbd8572b6aa7e9a0e03bac9b4ca6d9626f4bf7240fb7bf89031:d801aa1fb7ddcc330a5e3173372ea6af4a3d08ec58074478e85aa5603e926658","cooldownSeconds":15,"effects":[],
    actions: {
      "echo:6000238:skill": {
        "id":"echo:6000238:skill","name":"Wreck Shark: Swift - Echo Skill","description":"Transform into a Wreck Shark: Swift to burst out of the ground, dealing 59.60% Fusion DMG, and then plunge to deal 3 instances of 29.80% Fusion DMG to enemies.\nCD: 15s · Transform into a Wreck Shark: Swift to burst out of the ground, dealing 71.52% Fusion DMG, and then plunge to deal 3 instances of 35.76% Fusion DMG to enemies.\nCD: 15s · Transform into a Wreck Shark: Swift to burst out of the ground, dealing 83.44% Fusion DMG, and then plunge to deal 3 instances of 41.72% Fusion DMG to enemies.\nCD: 15s · Transform into a Wreck Shark: Swift to burst out of the ground, dealing 95.36% Fusion DMG, and then plunge to deal 3 instances of 47.68% Fusion DMG to enemies.\nCD: 15s · Transform into a Wreck Shark: Swift to burst out of the ground, dealing 107.28% Fusion DMG, and then plunge to deal 3 instances of 53.64% Fusion DMG to enemies.\nCD: 15s","sourceId":"echo:6000238:echo:6000238:skill","reviewFingerprint":"fab546d3748f0fbd8572b6aa7e9a0e03bac9b4ca6d9626f4bf7240fb7bf89031","kind":"damage","damageType":"echo","element":"fusion",
        formulas: {
          "1": {"kind":"damage","scaling":{"atk":1},"hits":[0.596,0.298,0.298,0.298],"canCrit":true},
          "2": {"kind":"damage","scaling":{"atk":1},"hits":[0.7152,0.3576,0.3576,0.3576],"canCrit":true},
          "3": {"kind":"damage","scaling":{"atk":1},"hits":[0.8344,0.4172,0.4172,0.4172],"canCrit":true},
          "4": {"kind":"damage","scaling":{"atk":1},"hits":[0.9536,0.4768,0.4768,0.4768],"canCrit":true},
          "5": {"kind":"damage","scaling":{"atk":1},"hits":[1.0728,0.5364,0.5364,0.5364],"canCrit":true}
        }
      }
    }
  },
  "6000239": {
    "id":"6000239","name":"Iron Roar","description":"Summon an Iron Roar to deal 1 instance of 77.04% and 1 instance of 115.56% Spectro DMG to enemies.\nCD: 15s","sourceId":"echo:6000239","reviewFingerprint":"c684dfb3948d559ffbe9958cb8e23e5350ca6b0b55c0dd78e67db6f1a106626b:d801aa1fb7ddcc330a5e3173372ea6af4a3d08ec58074478e85aa5603e926658","cooldownSeconds":15,"effects":[],
    actions: {
      "echo:6000239:skill": {
        "id":"echo:6000239:skill","name":"Iron Roar - Echo Skill","description":"Summon an Iron Roar to deal 1 instance of 42.80% and 1 instance of 64.20% Spectro DMG to enemies.\nCD: 15s · Summon an Iron Roar to deal 1 instance of 51.36% and 1 instance of 77.04% Spectro DMG to enemies.\nCD: 15s · Summon an Iron Roar to deal 1 instance of 59.92% and 1 instance of 89.88% Spectro DMG to enemies.\nCD: 15s · Summon an Iron Roar to deal 1 instance of 68.48% and 1 instance of 102.72% Spectro DMG to enemies.\nCD: 15s · Summon an Iron Roar to deal 1 instance of 77.04% and 1 instance of 115.56% Spectro DMG to enemies.\nCD: 15s","sourceId":"echo:6000239:echo:6000239:skill","reviewFingerprint":"c684dfb3948d559ffbe9958cb8e23e5350ca6b0b55c0dd78e67db6f1a106626b","kind":"damage","damageType":"echo","element":"spectro",
        formulas: {
          "1": {"kind":"damage","scaling":{"atk":1},"hits":[0.428,0.642],"canCrit":true},
          "2": {"kind":"damage","scaling":{"atk":1},"hits":[0.5136,0.7704000000000001],"canCrit":true},
          "3": {"kind":"damage","scaling":{"atk":1},"hits":[0.5992000000000001,0.8987999999999999],"canCrit":true},
          "4": {"kind":"damage","scaling":{"atk":1},"hits":[0.6848000000000001,1.0272],"canCrit":true},
          "5": {"kind":"damage","scaling":{"atk":1},"hits":[0.7704000000000001,1.1556],"canCrit":true}
        }
      }
    }
  },
  "6000240": {
    "id":"6000240","name":"Iron Roar: Fractured","description":"Transform into an Iron Roar: Fractured and slam heavily into enemies, dealing 268.20% Spectro DMG.\nCD: 15s","sourceId":"echo:6000240","reviewFingerprint":"2c91a1a346a584f8f507e6818720a8ad2a2fa0f193e17120a30b1145bdd41fa7:d801aa1fb7ddcc330a5e3173372ea6af4a3d08ec58074478e85aa5603e926658","cooldownSeconds":15,"effects":[],
    actions: {
      "echo:6000240:skill": {
        "id":"echo:6000240:skill","name":"Iron Roar: Fractured - Echo Skill","description":"Transform into an Iron Roar: Fractured and slam heavily into enemies, dealing 149.00% Spectro DMG.\nCD: 15s · Transform into an Iron Roar: Fractured and slam heavily into enemies, dealing 178.80% Spectro DMG.\nCD: 15s · Transform into an Iron Roar: Fractured and slam heavily into enemies, dealing 208.60% Spectro DMG.\nCD: 15s · Transform into an Iron Roar: Fractured and slam heavily into enemies, dealing 238.40% Spectro DMG.\nCD: 15s · Transform into an Iron Roar: Fractured and slam heavily into enemies, dealing 268.20% Spectro DMG.\nCD: 15s","sourceId":"echo:6000240:echo:6000240:skill","reviewFingerprint":"2c91a1a346a584f8f507e6818720a8ad2a2fa0f193e17120a30b1145bdd41fa7","kind":"damage","damageType":"echo","element":"spectro",
        formulas: {
          "1": {"kind":"damage","scaling":{"atk":1},"hits":[1.49],"canCrit":true},
          "2": {"kind":"damage","scaling":{"atk":1},"hits":[1.788],"canCrit":true},
          "3": {"kind":"damage","scaling":{"atk":1},"hits":[2.086],"canCrit":true},
          "4": {"kind":"damage","scaling":{"atk":1},"hits":[2.384],"canCrit":true},
          "5": {"kind":"damage","scaling":{"atk":1},"hits":[2.682],"canCrit":true}
        }
      }
    }
  },
  "6000241": {
    "id":"6000241","name":"Ibar V2: Laser","description":"Summon an Ibar V2: Laser to strafe all enemies ahead, dealing 237.60% Electro DMG.\nCD: 20s","sourceId":"echo:6000241","reviewFingerprint":"d134d318f78a3003dc1b73bc1c0137266c8f8939e624848a88ec4576937b2150:d801aa1fb7ddcc330a5e3173372ea6af4a3d08ec58074478e85aa5603e926658","cooldownSeconds":20,"effects":[],
    actions: {
      "echo:6000241:skill": {
        "id":"echo:6000241:skill","name":"Ibar V2: Laser - Echo Skill","description":"Summon an Ibar V2: Laser to strafe all enemies ahead, dealing 132.00% Electro DMG.\nCD: 20s · Summon an Ibar V2: Laser to strafe all enemies ahead, dealing 158.40% Electro DMG.\nCD: 20s · Summon an Ibar V2: Laser to strafe all enemies ahead, dealing 184.80% Electro DMG.\nCD: 20s · Summon an Ibar V2: Laser to strafe all enemies ahead, dealing 211.20% Electro DMG.\nCD: 20s · Summon an Ibar V2: Laser to strafe all enemies ahead, dealing 237.60% Electro DMG.\nCD: 20s","sourceId":"echo:6000241:echo:6000241:skill","reviewFingerprint":"d134d318f78a3003dc1b73bc1c0137266c8f8939e624848a88ec4576937b2150","kind":"damage","damageType":"echo","element":"electro",
        formulas: {
          "1": {"kind":"damage","scaling":{"atk":1},"hits":[1.32],"canCrit":true},
          "2": {"kind":"damage","scaling":{"atk":1},"hits":[1.584],"canCrit":true},
          "3": {"kind":"damage","scaling":{"atk":1},"hits":[1.848],"canCrit":true},
          "4": {"kind":"damage","scaling":{"atk":1},"hits":[2.112],"canCrit":true},
          "5": {"kind":"damage","scaling":{"atk":1},"hits":[2.376],"canCrit":true}
        }
      }
    }
  },
  "6000242": {
    "id":"6000242","name":"Ibar V2: Blast","description":"Summon an Ibar V2: Blast to slam heavily into enemies, dealing 237.60% Electro DMG.\nCD: 20s","sourceId":"echo:6000242","reviewFingerprint":"3ee1ceccf00539b206d3af81b50051df3d692cbb6bb3c3c9a1327a0ed8e2e143:d801aa1fb7ddcc330a5e3173372ea6af4a3d08ec58074478e85aa5603e926658","cooldownSeconds":20,"effects":[],
    actions: {
      "echo:6000242:skill": {
        "id":"echo:6000242:skill","name":"Ibar V2: Blast - Echo Skill","description":"Summon an Ibar V2: Blast to slam heavily into enemies, dealing 132.00% Electro DMG.\nCD: 20s · Summon an Ibar V2: Blast to slam heavily into enemies, dealing 158.40% Electro DMG.\nCD: 20s · Summon an Ibar V2: Blast to slam heavily into enemies, dealing 184.80% Electro DMG.\nCD: 20s · Summon an Ibar V2: Blast to slam heavily into enemies, dealing 211.20% Electro DMG.\nCD: 20s · Summon an Ibar V2: Blast to slam heavily into enemies, dealing 237.60% Electro DMG.\nCD: 20s","sourceId":"echo:6000242:echo:6000242:skill","reviewFingerprint":"3ee1ceccf00539b206d3af81b50051df3d692cbb6bb3c3c9a1327a0ed8e2e143","kind":"damage","damageType":"echo","element":"electro",
        formulas: {
          "1": {"kind":"damage","scaling":{"atk":1},"hits":[1.32],"canCrit":true},
          "2": {"kind":"damage","scaling":{"atk":1},"hits":[1.584],"canCrit":true},
          "3": {"kind":"damage","scaling":{"atk":1},"hits":[1.848],"canCrit":true},
          "4": {"kind":"damage","scaling":{"atk":1},"hits":[2.112],"canCrit":true},
          "5": {"kind":"damage","scaling":{"atk":1},"hits":[2.376],"canCrit":true}
        }
      }
    }
  },
  "6000243": {
    "id":"6000243","name":"Ceto","description":"Summon Ceto to attack enemies, dealing 273.60% Spectro DMG.\nThe Resonator with this Echo equipped in their main slot gains 12.00% Spectro DMG Bonus.\nCD: 20s","sourceId":"echo:6000243","reviewFingerprint":"0c5a86d3253d17136c832cbe049128474e1bf3654d0bf04936312c9e5e0fda84:52324d4c210c523b15324b9d7f9caa696068aca12777d526391bceafac8444a3","cooldownSeconds":20,"effects":[],
    actions: {
      "echo:6000243:skill": {
        "id":"echo:6000243:skill","name":"Ceto - Echo Skill","description":"Summon Ceto to attack enemies, dealing 152.00% Spectro DMG.\nThe Resonator with this Echo equipped in their main slot gains 12.00% Spectro DMG Bonus.\nCD: 20s · Summon Ceto to attack enemies, dealing 182.40% Spectro DMG.\nThe Resonator with this Echo equipped in their main slot gains 12.00% Spectro DMG Bonus.\nCD: 20s · Summon Ceto to attack enemies, dealing 212.80% Spectro DMG.\nThe Resonator with this Echo equipped in their main slot gains 12.00% Spectro DMG Bonus.\nCD: 20s · Summon Ceto to attack enemies, dealing 243.20% Spectro DMG.\nThe Resonator with this Echo equipped in their main slot gains 12.00% Spectro DMG Bonus.\nCD: 20s · Summon Ceto to attack enemies, dealing 273.60% Spectro DMG.\nThe Resonator with this Echo equipped in their main slot gains 12.00% Spectro DMG Bonus.\nCD: 20s","sourceId":"echo:6000243:echo:6000243:skill","reviewFingerprint":"0c5a86d3253d17136c832cbe049128474e1bf3654d0bf04936312c9e5e0fda84","kind":"damage","damageType":"echo","element":"spectro",
        formulas: {
          "1": {"kind":"damage","scaling":{"atk":1},"hits":[1.52],"canCrit":true},
          "2": {"kind":"damage","scaling":{"atk":1},"hits":[1.824],"canCrit":true},
          "3": {"kind":"damage","scaling":{"atk":1},"hits":[2.128],"canCrit":true},
          "4": {"kind":"damage","scaling":{"atk":1},"hits":[2.432],"canCrit":true},
          "5": {"kind":"damage","scaling":{"atk":1},"hits":[2.736],"canCrit":true}
        }
      }
    }
  },
  "6000244": {
    "id":"6000244","name":"Polemos","description":"Summon Polemos to attack enemies from the air, dealing 1 instance of 41.04% and 6 instances of 9.12% Fusion DMG, and then dive down to deal 177.84% Fusion DMG.\nCasting Outro Skill within 15s after summoning Polemos increases the incoming Resonator's ATK by 10.00% for 15s.\nCD: 20s","sourceId":"echo:6000244","reviewFingerprint":"b11d4edeefe990be3efb9cb554b327c5d7b26d92fd8b22a7a7986756a8cb95e3:2f064d39d241f3a0de418eeb6474a44b4026a8e69201c14623d2a7ec9813cc51","cooldownSeconds":20,"effects":[],
    actions: {
      "echo:6000244:skill": {
        "id":"echo:6000244:skill","name":"Polemos - Echo Skill","description":"Summon Polemos to attack enemies from the air, dealing 1 instance of 22.80% and 6 instances of 5.06% Fusion DMG, and then dive down to deal 98.80% Fusion DMG.\nCasting Outro Skill within 15s after summoning Polemos increases the incoming Resonator's ATK by 10.00% for 15s.\nCD: 20s · Summon Polemos to attack enemies from the air, dealing 1 instance of 27.36% and 6 instances of 6.07% Fusion DMG, and then dive down to deal 118.56% Fusion DMG.\nCasting Outro Skill within 15s after summoning Polemos increases the incoming Resonator's ATK by 10.00% for 15s.\nCD: 20s · Summon Polemos to attack enemies from the air, dealing 1 instance of 31.92% and 6 instances of 7.08% Fusion DMG, and then dive down to deal 138.32% Fusion DMG.\nCasting Outro Skill within 15s after summoning Polemos increases the incoming Resonator's ATK by 10.00% for 15s.\nCD: 20s · Summon Polemos to attack enemies from the air, dealing 1 instance of 36.48% and 6 instances of 8.09% Fusion DMG, and then dive down to deal 158.08% Fusion DMG.\nCasting Outro Skill within 15s after summoning Polemos increases the incoming Resonator's ATK by 10.00% for 15s.\nCD: 20s · Summon Polemos to attack enemies from the air, dealing 1 instance of 41.04% and 6 instances of 9.12% Fusion DMG, and then dive down to deal 177.84% Fusion DMG.\nCasting Outro Skill within 15s after summoning Polemos increases the incoming Resonator's ATK by 10.00% for 15s.\nCD: 20s","sourceId":"echo:6000244:echo:6000244:skill","reviewFingerprint":"b11d4edeefe990be3efb9cb554b327c5d7b26d92fd8b22a7a7986756a8cb95e3","kind":"damage","damageType":"echo","element":"fusion",
        formulas: {
          "1": {"kind":"damage","scaling":{"atk":1},"hits":[0.228,0.0506,0.0506,0.0506,0.0506,0.0506,0.0506,0.988],"canCrit":true},
          "2": {"kind":"damage","scaling":{"atk":1},"hits":[0.2736,0.060700000000000004,0.060700000000000004,0.060700000000000004,0.060700000000000004,0.060700000000000004,0.060700000000000004,1.1856],"canCrit":true},
          "3": {"kind":"damage","scaling":{"atk":1},"hits":[0.31920000000000004,0.0708,0.0708,0.0708,0.0708,0.0708,0.0708,1.3832],"canCrit":true},
          "4": {"kind":"damage","scaling":{"atk":1},"hits":[0.36479999999999996,0.0809,0.0809,0.0809,0.0809,0.0809,0.0809,1.5808000000000002],"canCrit":true},
          "5": {"kind":"damage","scaling":{"atk":1},"hits":[0.4104,0.09119999999999999,0.09119999999999999,0.09119999999999999,0.09119999999999999,0.09119999999999999,0.09119999999999999,1.7784],"canCrit":true}
        }
      }
    }
  },
  "6000245": {
    "id":"6000245","name":"Reminiscence: Satoris","description":"Cast Echo Skill to deal Spectro DMG equal to 9.40% of the Resonator's Max HP and summon 6 thunderbolts, each dealing Spectro DMG equal to 1.28% of the Resonator's Max HP.\nThe Resonator with this Echo equipped in their main slot gains 10.00% Energy Regen.\nCD: 20s","sourceId":"echo:6000245","reviewFingerprint":"834e8e2691efaefdfb06c8320a5aef0e2ab9c7c3f448dcbc076a212f39bb020e:805f1105eb7954b708448b7e417c3ee555b355f159ae3a0d4f9ca9bfd124b879","cooldownSeconds":20,"effects":[],
    actions: {
      "echo:6000245:skill": {
        "id":"echo:6000245:skill","name":"Reminiscence: Satoris - Echo Skill","description":"Cast Echo Skill to deal Spectro DMG equal to 5.22% of the Resonator's Max HP and summon 6 thunderbolts, each dealing Spectro DMG equal to 0.71% of the Resonator's Max HP.\nThe Resonator with this Echo equipped in their main slot gains 10.00% Energy Regen.\nCD: 20s · Cast Echo Skill to deal Spectro DMG equal to 6.27% of the Resonator's Max HP and summon 6 thunderbolts, each dealing Spectro DMG equal to 0.85% of the Resonator's Max HP.\nThe Resonator with this Echo equipped in their main slot gains 10.00% Energy Regen.\nCD: 20s · Cast Echo Skill to deal Spectro DMG equal to 7.31% of the Resonator's Max HP and summon 6 thunderbolts, each dealing Spectro DMG equal to 0.99% of the Resonator's Max HP.\nThe Resonator with this Echo equipped in their main slot gains 10.00% Energy Regen.\nCD: 20s · Cast Echo Skill to deal Spectro DMG equal to 8.36% of the Resonator's Max HP and summon 6 thunderbolts, each dealing Spectro DMG equal to 1.14% of the Resonator's Max HP.\nThe Resonator with this Echo equipped in their main slot gains 10.00% Energy Regen.\nCD: 20s · Cast Echo Skill to deal Spectro DMG equal to 9.40% of the Resonator's Max HP and summon 6 thunderbolts, each dealing Spectro DMG equal to 1.28% of the Resonator's Max HP.\nThe Resonator with this Echo equipped in their main slot gains 10.00% Energy Regen.\nCD: 20s","sourceId":"echo:6000245:echo:6000245:skill","reviewFingerprint":"834e8e2691efaefdfb06c8320a5aef0e2ab9c7c3f448dcbc076a212f39bb020e","kind":"damage","damageType":"echo","element":"spectro",
        formulas: {
          "1": {"kind":"damage","scaling":{"hp":1},"hits":[0.052199999999999996,0.0070999999999999995,0.0070999999999999995,0.0070999999999999995,0.0070999999999999995,0.0070999999999999995,0.0070999999999999995],"canCrit":true},
          "2": {"kind":"damage","scaling":{"hp":1},"hits":[0.06269999999999999,0.0085,0.0085,0.0085,0.0085,0.0085,0.0085],"canCrit":true},
          "3": {"kind":"damage","scaling":{"hp":1},"hits":[0.0731,0.009899999999999999,0.009899999999999999,0.009899999999999999,0.009899999999999999,0.009899999999999999,0.009899999999999999],"canCrit":true},
          "4": {"kind":"damage","scaling":{"hp":1},"hits":[0.0836,0.011399999999999999,0.011399999999999999,0.011399999999999999,0.011399999999999999,0.011399999999999999,0.011399999999999999],"canCrit":true},
          "5": {"kind":"damage","scaling":{"hp":1},"hits":[0.094,0.0128,0.0128,0.0128,0.0128,0.0128,0.0128],"canCrit":true}
        }
      }
    }
  },
  "6000246": {
    "id":"6000246","name":"Mirabelle MBD-01: Fractured","description":"Summon a Mirabelle MBD-01: Fractured to continuously attack enemies, dealing up to 2 instances of 38.52% and 4 instances of 28.89% Spectro DMG.\nCD: 15s","sourceId":"echo:6000246","reviewFingerprint":"1cfd2a02b89b0e1f1ec360835f8fb377be81a773243cf2cb341b9478f18f161e:d801aa1fb7ddcc330a5e3173372ea6af4a3d08ec58074478e85aa5603e926658","cooldownSeconds":15,"effects":[],
    actions: {
      "echo:6000246:skill": {
        "id":"echo:6000246:skill","name":"Mirabelle MBD-01: Fractured - Echo Skill","description":"Summon a Mirabelle MBD-01: Fractured to continuously attack enemies, dealing up to 2 instances of 21.40% and 4 instances of 16.05% Spectro DMG.\nCD: 15s · Summon a Mirabelle MBD-01: Fractured to continuously attack enemies, dealing up to 2 instances of 25.68% and 4 instances of 19.26% Spectro DMG.\nCD: 15s · Summon a Mirabelle MBD-01: Fractured to continuously attack enemies, dealing up to 2 instances of 29.96% and 4 instances of 22.47% Spectro DMG.\nCD: 15s · Summon a Mirabelle MBD-01: Fractured to continuously attack enemies, dealing up to 2 instances of 34.24% and 4 instances of 25.68% Spectro DMG.\nCD: 15s · Summon a Mirabelle MBD-01: Fractured to continuously attack enemies, dealing up to 2 instances of 38.52% and 4 instances of 28.89% Spectro DMG.\nCD: 15s","sourceId":"echo:6000246:echo:6000246:skill","reviewFingerprint":"1cfd2a02b89b0e1f1ec360835f8fb377be81a773243cf2cb341b9478f18f161e","kind":"damage","damageType":"echo","element":"spectro",
        formulas: {
          "1": {"kind":"damage","scaling":{"atk":1},"hits":[0.214,0.214,0.1605,0.1605,0.1605,0.1605],"canCrit":true},
          "2": {"kind":"damage","scaling":{"atk":1},"hits":[0.2568,0.2568,0.19260000000000002,0.19260000000000002,0.19260000000000002,0.19260000000000002],"canCrit":true},
          "3": {"kind":"damage","scaling":{"atk":1},"hits":[0.29960000000000003,0.29960000000000003,0.22469999999999998,0.22469999999999998,0.22469999999999998,0.22469999999999998],"canCrit":true},
          "4": {"kind":"damage","scaling":{"atk":1},"hits":[0.34240000000000004,0.34240000000000004,0.2568,0.2568,0.2568,0.2568],"canCrit":true},
          "5": {"kind":"damage","scaling":{"atk":1},"hits":[0.38520000000000004,0.38520000000000004,0.2889,0.2889,0.2889,0.2889],"canCrit":true}
        }
      }
    }
  },
  "6000252": {
    "id":"6000252","name":"Spiny Saucer","description":"Summon a Spiny Saucer to attack enemies, dealing 192.60% Spectro DMG.\nCD: 15s","sourceId":"echo:6000252","reviewFingerprint":"0604833857206cd8ec0b7356144abf544e95523dbef1727b55aef9485b6b23cc:d801aa1fb7ddcc330a5e3173372ea6af4a3d08ec58074478e85aa5603e926658","cooldownSeconds":15,"effects":[],
    actions: {
      "echo:6000252:skill": {
        "id":"echo:6000252:skill","name":"Spiny Saucer - Echo Skill","description":"Summon a Spiny Saucer to attack enemies, dealing 107.00% Spectro DMG.\nCD: 15s · Summon a Spiny Saucer to attack enemies, dealing 128.40% Spectro DMG.\nCD: 15s · Summon a Spiny Saucer to attack enemies, dealing 149.80% Spectro DMG.\nCD: 15s · Summon a Spiny Saucer to attack enemies, dealing 171.20% Spectro DMG.\nCD: 15s · Summon a Spiny Saucer to attack enemies, dealing 192.60% Spectro DMG.\nCD: 15s","sourceId":"echo:6000252:echo:6000252:skill","reviewFingerprint":"0604833857206cd8ec0b7356144abf544e95523dbef1727b55aef9485b6b23cc","kind":"damage","damageType":"echo","element":"spectro",
        formulas: {
          "1": {"kind":"damage","scaling":{"atk":1},"hits":[1.07],"canCrit":true},
          "2": {"kind":"damage","scaling":{"atk":1},"hits":[1.284],"canCrit":true},
          "3": {"kind":"damage","scaling":{"atk":1},"hits":[1.4980000000000002],"canCrit":true},
          "4": {"kind":"damage","scaling":{"atk":1},"hits":[1.712],"canCrit":true},
          "5": {"kind":"damage","scaling":{"atk":1},"hits":[1.926],"canCrit":true}
        }
      }
    }
  }
}
