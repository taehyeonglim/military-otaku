import React from 'react';
import { Weapon } from '../../types/military';
import { Scale, X, ArrowRight } from 'lucide-react';
import { FlagBadge } from '../common/FlagBadge';

interface FloatingCompareBarProps {
  comparedWeapons: Weapon[];
  onRemoveWeapon: (weapon: Weapon) => void;
  onOpenCompareTab: () => void;
  onClearAll: () => void;
}

export const FloatingCompareBar: React.FC<FloatingCompareBarProps> = ({
  comparedWeapons,
  onRemoveWeapon,
  onOpenCompareTab,
  onClearAll,
}) => {
  if (comparedWeapons.length === 0) return null;

  return (
    <div className="fixed bottom-6 right-4 sm:right-8 z-40 animate-in slide-in-from-bottom-5 duration-300">
      <div className="flex items-center gap-3 bg-slate-950/90 border-2 border-amber-500/60 p-2.5 sm:p-3 rounded-2xl shadow-2xl backdrop-blur-xl max-w-[95vw] sm:max-w-md">
        {/* Left Icon & Count */}
        <div className="flex items-center gap-2 pl-1 shrink-0">
          <div className="w-8 h-8 rounded-xl bg-amber-500 flex items-center justify-center text-slate-950 font-bold">
            <Scale className="w-4 h-4" />
          </div>
          <div className="hidden sm:block">
            <div className="text-xs font-bold text-slate-100">비교함</div>
            <div className="text-[10px] font-mono text-amber-400 font-bold">{comparedWeapons.length}/3종 선택됨</div>
          </div>
        </div>

        {/* Selected Weapon Avatars */}
        <div className="flex items-center gap-2 overflow-x-auto py-0.5">
          {comparedWeapons.map((weapon) => (
            <div
              key={weapon.id}
              className="relative group flex items-center gap-1.5 bg-slate-900 border border-slate-700/80 px-2 py-1 rounded-xl text-xs shrink-0"
            >
              <FlagBadge country={weapon.country} size="sm" showName={false} />
              <span className="font-medium text-slate-200 text-[11px] max-w-[70px] truncate">
                {weapon.koreanName}
              </span>
              <button
                onClick={() => onRemoveWeapon(weapon)}
                className="text-slate-400 hover:text-red-400 ml-0.5"
                title="제거"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-1.5 ml-auto shrink-0">
          <button
            onClick={onClearAll}
            className="text-[10px] font-mono text-slate-400 hover:text-slate-200 px-2 py-1 rounded hover:bg-slate-800 hidden sm:block"
          >
            비우기
          </button>
          <button
            onClick={onOpenCompareTab}
            className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-mono font-bold shadow-md transition-all hover:scale-105"
          >
            <span>비교하기</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
