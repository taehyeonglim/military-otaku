import {
  BATTLES_DATA,
  WEAPONS_DATA,
  THEATERS_DATA,
  TECH_NODES_DATA,
  MILITARY_DOCTRINES_DATA,
  WHAT_IF_PRESETS,
  QUIZ_QUESTIONS,
  MILITARY_RANKS,
  getWeaponById,
  getBattleById,
} from '../src/data';
import * as fs from 'fs';
import * as path from 'path';

console.log('🔍 [QA Audit 1/5] Checking Data Models & Schema Completeness...');

let errors: string[] = [];

// 1. Check Theaters
if (THEATERS_DATA.length !== 2) {
  errors.push(`Expected 2 theaters, found ${THEATERS_DATA.length}`);
}

// 2. Check Battles
if (BATTLES_DATA.length < 13) {
  errors.push(`Expected at least 13 battles, found ${BATTLES_DATA.length}`);
}

BATTLES_DATA.forEach((battle) => {
  if (!battle.id || !battle.name || !battle.koreanName) {
    errors.push(`Battle missing basic identity: ${JSON.stringify(battle)}`);
  }
  if (!battle.dateRange || !battle.year || !battle.month) {
    errors.push(`Battle ${battle.id} missing date fields`);
  }
  if (!battle.participants.allies.length || !battle.participants.axis.length) {
    errors.push(`Battle ${battle.id} missing participants`);
  }
  if (!battle.mapCoordinates || typeof battle.mapCoordinates.x !== 'number' || typeof battle.mapCoordinates.y !== 'number') {
    errors.push(`Battle ${battle.id} missing mapCoordinates`);
  }
  // Check keyWeaponIds referential integrity
  battle.keyWeaponIds.forEach((wId) => {
    const weapon = getWeaponById(wId);
    if (!weapon) {
      errors.push(`Dangling weapon reference in battle ${battle.id}: weapon id "${wId}" not found in WEAPONS_DATA!`);
    }
  });
});

// 3. Check Weapons
if (WEAPONS_DATA.length !== 36) {
  errors.push(`Expected 36 weapons, found ${WEAPONS_DATA.length}`);
}

WEAPONS_DATA.forEach((weapon) => {
  if (!weapon.id || !weapon.name || !weapon.koreanName || !weapon.country || !weapon.domain) {
    errors.push(`Weapon missing basic identity: ${JSON.stringify(weapon)}`);
  }
  const { firepower, mobility, armorProtection, productionCost, operationalImpact } = weapon.radarScores;
  [firepower, mobility, armorProtection, productionCost, operationalImpact].forEach((score) => {
    if (typeof score !== 'number' || isNaN(score) || score < 1 || score > 10) {
      errors.push(`Weapon ${weapon.id} has invalid radar score: ${score}`);
    }
  });

  if (!weapon.combatRecord || weapon.combatRecord.length === 0) {
    errors.push(`Weapon ${weapon.id} has empty combatRecord`);
  }
  if (!weapon.strengths || weapon.strengths.length === 0) {
    errors.push(`Weapon ${weapon.id} has empty strengths`);
  }
  if (!weapon.weaknesses || weapon.weaknesses.length === 0) {
    errors.push(`Weapon ${weapon.id} has empty weaknesses`);
  }

  // Check usedInBattleIds referential integrity
  weapon.usedInBattleIds.forEach((bId) => {
    const battle = getBattleById(bId);
    if (!battle) {
      errors.push(`Dangling battle reference in weapon ${weapon.id}: battle id "${bId}" not found in BATTLES_DATA!`);
    }
  });

  // Check weapon asset file on disk
  const imgPath = path.resolve(process.cwd(), `public/assets/weapons/${weapon.id}.jpg`);
  if (!fs.existsSync(imgPath)) {
    errors.push(`Missing weapon image asset on disk: ${imgPath}`);
  } else {
    const stat = fs.statSync(imgPath);
    if (stat.size < 1000) {
      errors.push(`Weapon image ${weapon.id}.jpg is suspiciously small (${stat.size} bytes)`);
    }
  }
});

console.log('🔍 [QA Audit 2/5] Checking Tech Tree & Doctrines Integrity...');
TECH_NODES_DATA.forEach((node) => {
  if (!node.id || !node.name || !node.koreanName || !node.era || !node.innovations.length) {
    errors.push(`Tech node missing fields: ${JSON.stringify(node)}`);
  }
  if (node.weaponId) {
    const weapon = getWeaponById(node.weaponId);
    if (!weapon) {
      errors.push(`Dangling weaponId reference in tech node ${node.id}: ${node.weaponId}`);
    }
  }
});

MILITARY_DOCTRINES_DATA.forEach((doc) => {
  if (!doc.id || !doc.name || !doc.koreanName || !doc.coreTenets.length) {
    errors.push(`Military doctrine missing fields: ${JSON.stringify(doc)}`);
  }
  doc.signatureWeaponIds.forEach((wId) => {
    const weapon = getWeaponById(wId);
    if (!weapon) {
      errors.push(`Dangling signatureWeaponId reference in doctrine ${doc.id}: ${wId}`);
    }
  });
});

console.log('🔍 [QA Audit 3/5] Checking What-If Presets & Quiz Data...');
WHAT_IF_PRESETS.forEach((scenario) => {
  if (!scenario.id || !scenario.title || !scenario.aiSimulationResult.detailedAnalysis) {
    errors.push(`What-If preset incomplete: ${scenario.id}`);
  }
});

QUIZ_QUESTIONS.forEach((q) => {
  if (!q.id || !q.question || q.options.length !== 4 || q.correctIndex < 0 || q.correctIndex > 3) {
    errors.push(`Quiz question invalid: ${q.id}`);
  }
  if (q.weaponId) {
    const weapon = getWeaponById(q.weaponId);
    if (!weapon) {
      errors.push(`Dangling weapon reference in quiz ${q.id}: ${q.weaponId}`);
    }
  }
});

if (MILITARY_RANKS.length < 5) {
  errors.push(`Expected at least 5 military ranks, found ${MILITARY_RANKS.length}`);
}

console.log('🔍 [QA Audit 4/5] Checking Bidirectional Cross-Link Symmetry...');
WEAPONS_DATA.forEach((weapon) => {
  weapon.usedInBattleIds.forEach((bId) => {
    const battle = getBattleById(bId);
    if (battle && !battle.keyWeaponIds.includes(weapon.id)) {
      console.warn(`⚠️ Warning: Weapon ${weapon.id} lists battle ${bId}, but battle ${bId} doesn't list ${weapon.id} in keyWeaponIds`);
    }
  });
});

console.log('🔍 [QA Audit 5/5] Finalizing Integrity Verdict...');
if (errors.length === 0) {
  console.log(`✅ ALL ${WEAPONS_DATA.length} WEAPONS, ${BATTLES_DATA.length} BATTLES, ${TECH_NODES_DATA.length} TECH NODES, AND ${QUIZ_QUESTIONS.length} QUIZ QUESTIONS PASSED AUDIT WITH 0 ERRORS!`);
} else {
  console.error(`❌ FOUND ${errors.length} DATA/ASSET INTEGRITY ERRORS:`);
  errors.forEach((err) => console.error(`  - ${err}`));
  process.exit(1);
}
