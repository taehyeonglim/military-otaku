import React, { useState, useMemo } from 'react';
import { Weapon, MilitaryDomain, CountryCode, Battle } from '../../types/military';
import { WEAPONS_DATA, COUNTRY_NAMES, DOMAIN_LABELS } from '../../data';
import { WeaponCard } from './WeaponCard';
import { WeaponDetailModal } from './WeaponDetailModal';
import { useFavorites } from '../../utils/favorites';
import { soundEngine } from '../../utils/sound';
import {
  Shield,
  Plane,
  ShieldAlert,
  Anchor,
  SlidersHorizontal,
  ArrowUpDown,
  Tag,
  Star,
} from 'lucide-react';

interface CatalogViewProps {
  searchQuery: string;
  comparedWeapons: Weapon[];
  onToggleCompare: (weapon: Weapon) => void;
  onSelectBattle?: (battle: Battle) => void;
  onZoomImage?: (weapon: Weapon) => void;
}

export const CatalogView: React.FC<CatalogViewProps> = ({
  searchQuery,
  comparedWeapons,
  onToggleCompare,
  onSelectBattle,
  onZoomImage,
}) => {
  const [selectedDomain, setSelectedDomain] = useState<MilitaryDomain>('all');
  const [selectedCountry, setSelectedCountry] = useState<CountryCode | 'all'>('all');
  const [sortBy, setSortBy] = useState<'default' | 'firepower' | 'mobility' | 'armor' | 'production'>('default');
  const [activeWeaponModal, setActiveWeaponModal] = useState<Weapon | null>(null);
  const [activeTagFilter, setActiveTagFilter] = useState<string | null>(null);
  const [onlyFavorites, setOnlyFavorites] = useState<boolean>(false);

  const { favorites, toggleFavorite, isFavorite } = useFavorites();

  const countries: (CountryCode | 'all')[] = ['all', 'USA', 'GER', 'URS', 'GBR', 'JPN'];

  const quickTags = [
    { label: '전차/기갑 (Tank)', query: '전차' },
    { label: '구축전차 (TD)', query: '구축전차' },
    { label: '로켓포 (Rocket)', query: '로켓' },
    { label: '전투기 (Fighter)', query: '전투기' },
    { label: '제트기 (Jet)', query: '제트' },
    { label: '급강하/공격기 (Attack)', query: '공격' },
    { label: '폭격기 (Bomber)', query: '폭격' },
    { label: '전함/순양전함 (Battleship)', query: '전함' },
    { label: '항공모함 (Carrier)', query: '항공모함' },
    { label: '구축함 (Destroyer)', query: '구축함' },
    { label: '잠수함 (Submarine)', query: '잠수함' },
  ];

  const filteredWeapons = useMemo(() => {
    let result = WEAPONS_DATA.filter((weapon) => {
      if (onlyFavorites && !favorites.includes(weapon.id)) return false;
      if (selectedDomain !== 'all' && weapon.domain !== selectedDomain) return false;
      if (selectedCountry !== 'all' && weapon.country !== selectedCountry) return false;

      if (activeTagFilter) {
        const matchTag =
          weapon.category.includes(activeTagFilter) ||
          weapon.summary.includes(activeTagFilter) ||
          weapon.koreanName.includes(activeTagFilter);
        if (!matchTag) return false;
      }

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchName = weapon.name.toLowerCase().includes(q) || weapon.koreanName.toLowerCase().includes(q);
        const matchSummary = weapon.summary.toLowerCase().includes(q) || weapon.category.toLowerCase().includes(q);
        const matchNick = weapon.nickname?.toLowerCase().includes(q);
        if (!matchName && !matchSummary && !matchNick) return false;
      }
      return true;
    });

    if (sortBy === 'firepower') {
      result = [...result].sort((a, b) => b.radarScores.firepower - a.radarScores.firepower);
    } else if (sortBy === 'mobility') {
      result = [...result].sort((a, b) => b.radarScores.mobility - a.radarScores.mobility);
    } else if (sortBy === 'armor') {
      result = [...result].sort((a, b) => b.radarScores.armorProtection - a.radarScores.armorProtection);
    } else if (sortBy === 'production') {
      result = [...result].sort((a, b) => b.radarScores.productionCost - a.radarScores.productionCost);
    }

    return result;
  }, [selectedDomain, selectedCountry, activeTagFilter, onlyFavorites, favorites, searchQuery, sortBy]);

  const domainIconMap: Record<MilitaryDomain, React.ReactNode> = {
    all: <Shield className="w-4 h-4" />,
    land: <ShieldAlert className="w-4 h-4" />,
    sea: <Anchor className="w-4 h-4" />,
    air: <Plane className="w-4 h-4" />,
  };

  return (
    <div className="space-y-6">
      {/* Filters & Control Panel */}
      <div className="military-panel rounded-2xl p-4 sm:p-6 space-y-4">
        {/* Domain Tabs, Favorites, and Sort Row */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          {/* Domain Tabs & Favorite toggle */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-slate-900/90 border border-slate-800">
            {(['all', 'land', 'sea', 'air'] as MilitaryDomain[]).map((dom) => (
              <button
                key={dom}
                onClick={() => {
                  setSelectedDomain(dom);
                  soundEngine.playClick();
                }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-all ${
                  selectedDomain === dom
                    ? 'bg-amber-500 text-slate-950 font-bold shadow-md'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                }`}
              >
                {domainIconMap[dom]}
                <span>{DOMAIN_LABELS[dom].label}</span>
              </button>
            ))}

            <div className="w-[1px] h-5 bg-slate-800 mx-1 hidden sm:block" />

            {/* Favorite Filter Toggle */}
            <button
              onClick={() => {
                setOnlyFavorites(!onlyFavorites);
                soundEngine.playTacticalBlip(onlyFavorites ? 500 : 1000, 0.05);
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-all ${
                onlyFavorites
                  ? 'bg-amber-500 text-slate-950 font-bold shadow-md'
                  : 'text-amber-400/80 hover:text-amber-300 hover:bg-slate-800/60'
              }`}
            >
              <Star className={`w-3.5 h-3.5 ${onlyFavorites ? 'fill-slate-950' : 'fill-amber-400/20'}`} />
              <span>즐겨찾기 ({favorites.length})</span>
            </button>
          </div>

          {/* Sort By Dropdown */}
          <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
            <ArrowUpDown className="w-3.5 h-3.5 text-amber-400" />
            <span>정렬 기준:</span>
            <select
              value={sortBy}
              onChange={(e) => {
                setSortBy(e.target.value as any);
                soundEngine.playClick();
              }}
              className="bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-amber-500 font-mono"
            >
              <option value="default">기본 고증 분류순</option>
              <option value="firepower">화력 (Firepower) 높은순</option>
              <option value="mobility">기동성 (Mobility) 높은순</option>
              <option value="armor">방호력 (Armor) 높은순</option>
              <option value="production">양산성 (Production) 높은순</option>
            </select>
          </div>
        </div>

        {/* Quick Tag Pills */}
        <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-slate-800/60">
          <span className="text-xs font-mono text-slate-400 flex items-center gap-1 mr-1">
            <Tag className="w-3.5 h-3.5 text-amber-400" />
            특수병과:
          </span>
          {quickTags.map((tag) => {
            const isTagActive = activeTagFilter === tag.query;
            return (
              <button
                key={tag.query}
                onClick={() => {
                  setActiveTagFilter(isTagActive ? null : tag.query);
                  soundEngine.playClick();
                }}
                className={`px-2.5 py-0.5 rounded-full text-[11px] font-mono transition-all ${
                  isTagActive
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/60 font-bold shadow-sm'
                    : 'bg-slate-900/80 text-slate-400 hover:text-slate-200 border border-slate-800'
                }`}
              >
                #{tag.label}
              </button>
            );
          })}
        </div>

        {/* Country Filter Badges */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-800/80">
          <span className="text-xs font-mono text-slate-400 flex items-center gap-1 mr-1">
            <SlidersHorizontal className="w-3.5 h-3.5 text-amber-400" />
            참전국:
          </span>
          {countries.map((c) => {
            const meta = c === 'all' ? null : COUNTRY_NAMES[c];
            const isSelected = selectedCountry === c;
            return (
              <button
                key={c}
                onClick={() => {
                  setSelectedCountry(c);
                  soundEngine.playClick();
                }}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-mono transition-all ${
                  isSelected
                    ? 'bg-slate-700 text-amber-300 font-bold border border-amber-500/50 shadow-sm'
                    : 'bg-slate-900/60 text-slate-400 hover:text-slate-200 border border-slate-800'
                }`}
              >
                {c === 'all' ? (
                  <span>전체 국가</span>
                ) : (
                  <>
                    <span>{meta?.flag}</span>
                    <span>{meta?.korean}</span>
                  </>
                )}
              </button>
            );
          })}

          <div className="ml-auto text-xs font-mono text-slate-400">
            총 <span className="text-amber-400 font-bold">{filteredWeapons.length}</span> / {WEAPONS_DATA.length}종 장비
          </div>
        </div>
      </div>

      {/* Weapons Cards Grid */}
      {filteredWeapons.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredWeapons.map((weapon) => {
            const isCompared = comparedWeapons.some((w) => w.id === weapon.id);
            return (
              <WeaponCard
                key={weapon.id}
                weapon={weapon}
                onSelect={(w) => setActiveWeaponModal(w)}
                isCompared={isCompared}
                onToggleCompare={onToggleCompare}
                onZoom={onZoomImage}
                isFavorite={isFavorite(weapon.id)}
                onToggleFavorite={(w) => toggleFavorite(w.id)}
              />
            );
          })}
        </div>
      ) : (
        <div className="text-center py-16 bg-slate-900/40 border border-dashed border-slate-800 rounded-2xl">
          <ShieldAlert className="w-12 h-12 text-slate-600 mx-auto mb-3" />
          <p className="text-slate-400 text-sm font-mono">조건에 일치하는 결전병기가 없습니다.</p>
          <button
            onClick={() => {
              setSelectedDomain('all');
              setSelectedCountry('all');
              setActiveTagFilter(null);
              setOnlyFavorites(false);
            }}
            className="mt-3 text-xs text-amber-400 underline font-mono"
          >
            필터 초기화
          </button>
        </div>
      )}

      {/* Modal Popup */}
      <WeaponDetailModal
        weapon={activeWeaponModal}
        onClose={() => setActiveWeaponModal(null)}
        onSelectBattle={(b) => {
          setActiveWeaponModal(null);
          if (onSelectBattle) onSelectBattle(b);
        }}
        onZoomImage={onZoomImage}
      />
    </div>
  );
};
