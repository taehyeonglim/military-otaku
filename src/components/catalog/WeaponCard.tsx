import React from 'react';
import { Weapon } from '../../types/military';
import { WeaponVisual } from '../common/WeaponVisual';
import { FlagBadge } from '../common/FlagBadge';
import { Plane, ShieldAlert, Anchor, Plus, Check, ChevronRight, Star } from 'lucide-react';
import { soundEngine } from '../../utils/sound';

interface WeaponCardProps {
  weapon: Weapon;
  onSelect: (weapon: Weapon) => void;
  isCompared: boolean;
  onToggleCompare: (weapon: Weapon) => void;
  onZoom?: (weapon: Weapon) => void;
  isFavorite?: boolean;
  onToggleFavorite?: (weapon: Weapon) => void;
}

export const WeaponCard: React.FC<WeaponCardProps> = ({
  weapon,
  onSelect,
  isCompared,
  onToggleCompare,
  onZoom,
  isFavorite = false,
  onToggleFavorite,
}) => {
  const domainMeta = {
    land: {
      icon: <ShieldAlert className="w-3.5 h-3.5 text-amber-400" />,
      label: '육상 (Land)',
      badgeClass: 'bg-amber-950/60 border-amber-600/40 text-amber-300',
      cardClass: 'domain-card-land',
    },
    sea: {
      icon: <Anchor className="w-3.5 h-3.5 text-cyan-400" />,
      label: '해상 (Sea)',
      badgeClass: 'bg-blue-950/60 border-cyan-600/40 text-cyan-300',
      cardClass: 'domain-card-sea',
    },
    air: {
      icon: <Plane className="w-3.5 h-3.5 text-sky-400" />,
      label: '항공 (Air)',
      badgeClass: 'bg-sky-950/60 border-sky-600/40 text-sky-300',
      cardClass: 'domain-card-air',
    },
  };

  const currentDomain = domainMeta[weapon.domain];

  const handleSelect = () => {
    soundEngine.playClick();
    onSelect(weapon);
  };

  const handleCompare = (e: React.MouseEvent) => {
    e.stopPropagation();
    soundEngine.playTacticalBlip(isCompared ? 500 : 900, 0.04);
    onToggleCompare(weapon);
  };

  const handleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation();
    soundEngine.playTacticalBlip(isFavorite ? 600 : 1200, 0.05);
    if (onToggleFavorite) onToggleFavorite(weapon);
  };

  return (
    <div
      className={`military-panel ${currentDomain.cardClass} rounded-2xl overflow-hidden transition-all duration-300 flex flex-col group hover:-translate-y-1 relative`}
    >
      {/* Top Visual Box */}
      <div className="cursor-pointer relative" onClick={handleSelect}>
        <WeaponVisual weapon={weapon} aspectRatio="video" onZoom={onZoom} />

        {/* Favorite Bookmark Badge */}
        {onToggleFavorite && (
          <button
            onClick={handleFavorite}
            className={`absolute top-2.5 right-2.5 p-1.5 rounded-lg backdrop-blur-md transition-all z-10 ${
              isFavorite
                ? 'bg-amber-500 text-slate-950 shadow-md scale-110'
                : 'bg-black/60 text-slate-400 hover:text-amber-300 hover:bg-black/80'
            }`}
            title={isFavorite ? '즐겨찾기 해제' : '즐겨찾기에 추가'}
          >
            <Star className={`w-3.5 h-3.5 ${isFavorite ? 'fill-slate-950' : ''}`} />
          </button>
        )}
      </div>

      {/* Card Content Body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Tags Header */}
          <div className="flex items-center justify-between mb-2.5">
            <FlagBadge country={weapon.country} size="sm" />
            <div className={`flex items-center gap-1.5 text-[11px] font-mono px-2 py-0.5 rounded-md border ${currentDomain.badgeClass}`}>
              {currentDomain.icon}
              <span className="font-semibold">{currentDomain.label}</span>
            </div>
          </div>

          {/* Title & Korean Name */}
          <h3
            onClick={handleSelect}
            className="text-base font-bold text-slate-100 group-hover:text-amber-300 transition-colors cursor-pointer"
          >
            {weapon.koreanName}
          </h3>
          <p className="text-xs text-slate-400 font-mono line-clamp-1 mb-2">
            {weapon.name}
          </p>

          {/* Quick Summary */}
          <p className="text-xs text-slate-300/90 line-clamp-2 leading-relaxed mb-3">
            {weapon.summary}
          </p>
        </div>

        {/* Bottom Metrics and Action Buttons */}
        <div>
          {/* Quick Stat Bars */}
          <div className="grid grid-cols-3 gap-2 py-2.5 border-t border-slate-800/80 text-[10px] font-mono text-slate-400 mb-3 bg-slate-900/60 px-2 rounded-xl">
            <div>
              <div className="text-slate-500">화력 (Fire)</div>
              <div className="text-amber-400 font-bold text-xs">{weapon.radarScores.firepower}/10</div>
            </div>
            <div>
              <div className="text-slate-500">기동 (Mobility)</div>
              <div className="text-sky-400 font-bold text-xs">{weapon.radarScores.mobility}/10</div>
            </div>
            <div>
              <div className="text-slate-500">방호 (Armor)</div>
              <div className="text-emerald-400 font-bold text-xs">{weapon.radarScores.armorProtection}/10</div>
            </div>
          </div>

          {/* Action Row */}
          <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-800/60">
            <button
              onClick={handleCompare}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
                isCompared
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/50 font-bold'
                  : 'bg-slate-800/80 text-slate-300 hover:text-slate-100 hover:bg-slate-800'
              }`}
              title="1:1 비교함에 추가"
            >
              {isCompared ? <Check className="w-3.5 h-3.5 text-amber-400" /> : <Plus className="w-3.5 h-3.5" />}
              <span>{isCompared ? '비교중' : '비교 추가'}</span>
            </button>

            <button
              onClick={handleSelect}
              className="flex items-center gap-1 text-xs font-semibold text-amber-400 hover:text-amber-300 transition-colors group-hover:translate-x-0.5"
            >
              <span>상세 제원</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
