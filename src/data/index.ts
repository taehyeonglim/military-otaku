import { THEATERS_DATA } from './theaters';
import { BATTLES_DATA } from './battles';
import { WEAPONS_DATA } from './weapons';
import { Weapon, Battle, TheaterId, MilitaryDomain, CountryCode } from '../types/military';

export { THEATERS_DATA, BATTLES_DATA, WEAPONS_DATA };

export const COUNTRY_NAMES: Record<CountryCode, { name: string; korean: string; flag: string }> = {
  USA: { name: 'United States', korean: '미국', flag: '🇺🇸' },
  GER: { name: 'Germany', korean: '독일', flag: '🇩🇪' },
  URS: { name: 'Soviet Union', korean: '소련', flag: '☭' },
  GBR: { name: 'Great Britain', korean: '영국', flag: '🇬🇧' },
  JPN: { name: 'Japan', korean: '일본', flag: '🇯🇵' },
};

export const DOMAIN_LABELS: Record<MilitaryDomain, { label: string; icon: string }> = {
  all: { label: '전체 병과', icon: 'Shield' },
  land: { label: '육상 (Land)', icon: 'ShieldAlert' },
  sea: { label: '해상 (Sea)', icon: 'Anchor' },
  air: { label: '항공 (Air)', icon: 'Plane' },
};

export function getWeaponById(id: string): Weapon | undefined {
  return WEAPONS_DATA.find((w) => w.id === id);
}

export function getBattleById(id: string): Battle | undefined {
  return BATTLES_DATA.find((b) => b.id === id);
}

export function getWeaponsForBattle(battle: Battle): Weapon[] {
  return battle.keyWeaponIds
    .map((id) => getWeaponById(id))
    .filter((w): w is Weapon => Boolean(w));
}

export function getBattlesForWeapon(weapon: Weapon): Battle[] {
  return weapon.usedInBattleIds
    .map((id) => getBattleById(id))
    .filter((b): b is Battle => Boolean(b));
}

export function filterBattles(theaterId: TheaterId, searchQuery: string = ''): Battle[] {
  return BATTLES_DATA.filter((battle) => {
    if (theaterId !== 'all' && battle.theaterId !== theaterId) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = battle.name.toLowerCase().includes(q) || battle.koreanName.toLowerCase().includes(q);
      const matchLoc = battle.location.toLowerCase().includes(q);
      const matchDesc = battle.description.toLowerCase().includes(q) || battle.significance.toLowerCase().includes(q);
      if (!matchName && !matchLoc && !matchDesc) return false;
    }
    return true;
  }).sort((a, b) => (a.year !== b.year ? a.year - b.year : a.month - b.month));
}

export function filterWeapons(
  domain: MilitaryDomain,
  country: CountryCode | 'all',
  searchQuery: string = ''
): Weapon[] {
  return WEAPONS_DATA.filter((weapon) => {
    if (domain !== 'all' && weapon.domain !== domain) return false;
    if (country !== 'all' && weapon.country !== country) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = weapon.name.toLowerCase().includes(q) || weapon.koreanName.toLowerCase().includes(q);
      const matchSummary = weapon.summary.toLowerCase().includes(q) || weapon.category.toLowerCase().includes(q);
      const matchNick = weapon.nickname?.toLowerCase().includes(q);
      if (!matchName && !matchSummary && !matchNick) return false;
    }
    return true;
  });
}
