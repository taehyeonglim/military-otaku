import {
  filterBattles,
  filterWeapons,
  getWeaponById,
  getBattleById,
  getWeaponsForBattle,
  getBattlesForWeapon,
  WEAPONS_DATA,
  BATTLES_DATA,
  TECH_NODES_DATA,
  MILITARY_DOCTRINES_DATA,
  WHAT_IF_PRESETS,
  QUIZ_QUESTIONS,
} from '../src/data';

console.log('🧪 Starting Automated Functionality & Edge Case Unit Tests...\n');

let passCount = 0;
let failCount = 0;

function assert(condition: boolean, testName: string) {
  if (condition) {
    console.log(`  ✅ PASS: ${testName}`);
    passCount++;
  } else {
    console.error(`  ❌ FAIL: ${testName}`);
    failCount++;
  }
}

// Test 1: getWeaponById
assert(getWeaponById('tiger-1')?.koreanName === '티거 1호 전차', 'getWeaponById returns correct Tiger I');
assert(getWeaponById('non-existent-id') === undefined, 'getWeaponById returns undefined for non-existent ID');

// Test 2: getBattleById
assert(getBattleById('stalingrad')?.koreanName === '스탈린그라드 전투', 'getBattleById returns correct Stalingrad');
assert(getBattleById('el-alamein')?.koreanName.includes('엘 알라메인'), 'getBattleById returns correct El Alamein');
assert(getBattleById('non-existent-id') === undefined, 'getBattleById returns undefined for non-existent ID');

// Test 3: filterBattles by theater
const euroBattles = filterBattles('european');
assert(euroBattles.length > 0 && euroBattles.every((b) => b.theaterId === 'european'), 'filterBattles(european) filters correctly');
const pacificBattles = filterBattles('pacific');
assert(pacificBattles.length > 0 && pacificBattles.every((b) => b.theaterId === 'pacific'), 'filterBattles(pacific) filters correctly');
const allBattles = filterBattles('all');
assert(allBattles.length === BATTLES_DATA.length, 'filterBattles(all) returns all battles');

// Test 4: filterBattles search query
const midwayQuery = filterBattles('all', '미드웨이');
assert(midwayQuery.length === 1 && midwayQuery[0].id === 'midway', 'filterBattles search query finds Midway');
const englishQuery = filterBattles('all', 'Normandy');
assert(englishQuery.length === 1 && englishQuery[0].id === 'normandy', 'filterBattles search query finds Normandy in English');
const noResultBattle = filterBattles('all', 'xyz999nonsense');
assert(noResultBattle.length === 0, 'filterBattles search query handles zero results gracefully');

// Test 5: filterWeapons by domain
const landWeapons = filterWeapons('land', 'all');
assert(landWeapons.length === 12 && landWeapons.every((w) => w.domain === 'land'), 'filterWeapons(land) returns exactly 12 land weapons');
const seaWeapons = filterWeapons('sea', 'all');
assert(seaWeapons.length === 12 && seaWeapons.every((w) => w.domain === 'sea'), 'filterWeapons(sea) returns exactly 12 sea weapons');
const airWeapons = filterWeapons('air', 'all');
assert(airWeapons.length === 12 && airWeapons.every((w) => w.domain === 'air'), 'filterWeapons(air) returns exactly 12 air weapons');

// Test 6: filterWeapons by country
const gerWeapons = filterWeapons('all', 'GER');
assert(gerWeapons.length > 0 && gerWeapons.every((w) => w.country === 'GER'), 'filterWeapons by country (GER) filters accurately');

// Test 7: filterWeapons search query
const zeroQuery = filterWeapons('all', 'all', '제로센');
assert(zeroQuery.some((w) => w.id === 'mitsubishi-a6m-zero'), 'filterWeapons finds Zero-sen by Korean name');
const spitfireQuery = filterWeapons('all', 'all', 'Spitfire');
assert(spitfireQuery.length === 1 && spitfireQuery[0].id === 'supermarine-spitfire', 'filterWeapons finds Spitfire by English name');
const jetQuery = filterWeapons('all', 'all', '슈발베');
assert(jetQuery.length === 1 && jetQuery[0].id === 'me-262', 'filterWeapons finds Me 262 by nickname');
const kingTigerQuery = filterWeapons('all', 'all', '킹타이거');
assert(kingTigerQuery.length === 1 && kingTigerQuery[0].id === 'tiger-2', 'filterWeapons finds Tiger II by nickname');

// Test 8: filterWeapons sorting
const sortedByFirepower = filterWeapons('all', 'all', '', 'firepower');
assert(sortedByFirepower[0].radarScores.firepower >= sortedByFirepower[1].radarScores.firepower, 'filterWeapons sorts by firepower correctly');

// Test 9: getWeaponsForBattle
const kursk = getBattleById('kursk')!;
const kurskWeapons = getWeaponsForBattle(kursk);
assert(kurskWeapons.length === kursk.keyWeaponIds.length, 'getWeaponsForBattle resolves all keyWeaponIds');

// Test 10: getBattlesForWeapon
const t34 = getWeaponById('t-34-85')!;
const t34Battles = getBattlesForWeapon(t34);
assert(t34Battles.length === t34.usedInBattleIds.length, 'getBattlesForWeapon resolves all usedInBattleIds');

// Test 11: Tech tree data completeness
assert(TECH_NODES_DATA.length >= 10, 'Tech tree contains at least 10 evolution nodes');
assert(MILITARY_DOCTRINES_DATA.length === 5, 'Military doctrines defined for all 5 major powers');

// Test 12: What-If Presets & Quiz Data
assert(WHAT_IF_PRESETS.length >= 5, 'Contains at least 5 What-If tactical simulation presets');
assert(QUIZ_QUESTIONS.length >= 12, 'Contains at least 12 trivia quiz questions');

console.log(`\n📊 Unit Test Results: ${passCount} Passed, ${failCount} Failed.`);

if (failCount > 0) {
  process.exit(1);
}
