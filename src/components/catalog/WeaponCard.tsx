import React from 'react';
import { Weapon } from '../../types/military';
import { WeaponVisual } from '../common/WeaponVisual';
import { FlagBadge } from '../common/FlagBadge';
import { Plane, ShieldAlert, Anchor, Plus, Check, ChevronRight } from 'lucide-react';

interface WeaponCardProps {
  weapon: Weapon;
  onSelect: (weapon: Weapon) => void;
  isCompared: boolean;
  onToggleCompare: (weapon: Weapon) => void;
  onZoom?: (weapon: Weapon) => void;
}

export const WeaponCard: React.FC<WeaponCardProps> = ({
  weapon,
  onSelect,
  isCompared,
  onToggleCompare,
  onZoom,
}) => {
  const domainIcons = {
    land: <ShieldAlert className="w-3.5 h-3.5 text-amber-400" />,
    sea: <Anchor className="w-3.5 h-3.5 text-cyan-400" />,
    air: <Plane className="w-3.5 h-3.5 text-sky-400" />,
  };

  return (
    <div className="military-panel rounded-2xl overflow-hidden hover:border-amber-500/40 transition-all duration-300 flex flex-col group hover:-translate-y-1 hover:shadow-2xl hover:shadow-amber-500/5">
      {/* Top Visual Box */}
      <div className="cursor-pointer relative" onClick={() => onSelect(weapon)}>
        <WeaponVisual weapon={weapon} aspectRatio="video" onZoom={onZoom} />
      </div>

      {/* Card Content Body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Tags Header */}
          <div className="flex items-center justify-between mb-2.5">
            <FlagBadge country={weapon.country} size="sm" />
            <div className="flex items-center gap-1.5 text-[11px] font-mono text-slate-300 bg-slate-800/90 px-2 py-0.5 rounded-md border border-slate-700/60">
              {domainIcons[weapon.domain]}
              <span className="capitalize">{weapon.domain}</span>
            </div>
          </div>

          {/* Title & Korean Name */}
          <h3
            onClick={() => onSelect(weapon)}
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
          <div className="grid grid-cols-3 gap-2 py-2.5 border-t border-slate-800/80 text-[10px] font-mono text-slate-400 mb-3 bg-slate-900/40 px-2 rounded-lg">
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
              onClick={() => onToggleCompare(weapon)}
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
              onClick={() => onSelect(weapon)}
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
