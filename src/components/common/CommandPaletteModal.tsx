import React, { useState, useEffect, useMemo } from 'react';
import { WEAPONS_DATA, BATTLES_DATA } from '../../data';
import { Weapon, Battle } from '../../types/military';
import { FlagBadge } from './FlagBadge';
import { Search, ShieldAlert, Crosshair, Calendar, MapPin, X, ArrowRight } from 'lucide-react';
import { soundEngine } from '../../utils/sound';

interface CommandPaletteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectWeapon: (weapon: Weapon) => void;
  onSelectBattle: (battle: Battle) => void;
}

export const CommandPaletteModal: React.FC<CommandPaletteModalProps> = ({
  isOpen,
  onClose,
  onSelectWeapon,
  onSelectBattle,
}) => {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    if (!isOpen) return;
    setQuery('');
    setSelectedIndex(0);
    soundEngine.playTacticalBlip(880, 0.05);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const results = useMemo(() => {
    if (!query.trim()) {
      return {
        weapons: WEAPONS_DATA.slice(0, 4),
        battles: BATTLES_DATA.slice(0, 3),
      };
    }
    const q = query.toLowerCase().trim();

    const matchedWeapons = WEAPONS_DATA.filter((w) =>
      w.name.toLowerCase().includes(q) ||
      w.koreanName.toLowerCase().includes(q) ||
      w.summary.toLowerCase().includes(q) ||
      w.category.toLowerCase().includes(q) ||
      w.nickname?.toLowerCase().includes(q)
    );

    const matchedBattles = BATTLES_DATA.filter((b) =>
      b.name.toLowerCase().includes(q) ||
      b.koreanName.toLowerCase().includes(q) ||
      b.location.toLowerCase().includes(q) ||
      b.significance.toLowerCase().includes(q)
    );

    return {
      weapons: matchedWeapons,
      battles: matchedBattles,
    };
  }, [query]);

  const allItems = useMemo(() => {
    return [
      ...results.weapons.map((w) => ({ type: 'weapon' as const, item: w })),
      ...results.battles.map((b) => ({ type: 'battle' as const, item: b })),
    ];
  }, [results]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  const handleKeyDownInput = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % Math.max(allItems.length, 1));
      soundEngine.playClick();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + allItems.length) % Math.max(allItems.length, 1));
      soundEngine.playClick();
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (allItems[selectedIndex]) {
        const selected = allItems[selectedIndex];
        if (selected.type === 'weapon') {
          onSelectWeapon(selected.item as Weapon);
        } else {
          onSelectBattle(selected.item as Battle);
        }
        onClose();
      }
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 p-3 bg-black/80 backdrop-blur-md animate-in fade-in duration-150"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl bg-slate-950 border border-slate-700/90 rounded-2xl shadow-2xl overflow-hidden text-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Input Bar */}
        <div className="flex items-center px-4 py-3.5 border-b border-slate-800 bg-slate-900/90 gap-3">
          <Search className="w-5 h-5 text-amber-400 shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDownInput}
            placeholder="결전병기 (티거, 셔먼, 머스탱...) 또는 전투명 (노르망디, 스탈린그라드...) 검색..."
            autoFocus
            className="w-full bg-transparent border-none outline-none text-slate-100 placeholder-slate-500 text-sm sm:text-base font-mono"
          />
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-500 hover:text-slate-300 hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-[60vh] overflow-y-auto p-2 sm:p-3 space-y-4">
          {/* Weapons Section */}
          {results.weapons.length > 0 && (
            <div>
              <div className="px-3 py-1 text-[11px] font-mono text-amber-400 uppercase tracking-wider flex items-center gap-1.5 font-bold">
                <Crosshair className="w-3.5 h-3.5" />
                결전병기 ({results.weapons.length})
              </div>
              <div className="space-y-1 mt-1">
                {results.weapons.map((weapon, idx) => {
                  const isSelected = selectedIndex === idx;
                  return (
                    <div
                      key={weapon.id}
                      onClick={() => {
                        onSelectWeapon(weapon);
                        onClose();
                      }}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      className={`flex items-center justify-between p-2.5 rounded-xl cursor-pointer transition-all ${
                        isSelected
                          ? 'bg-amber-500/15 border border-amber-500/40 text-amber-200'
                          : 'hover:bg-slate-900 text-slate-300'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <FlagBadge country={weapon.country} size="sm" showName={false} />
                        <div className="truncate">
                          <div className="text-sm font-bold text-slate-100 flex items-center gap-2">
                            <span>{weapon.koreanName}</span>
                            <span className="text-xs text-slate-400 font-mono font-normal">
                              ({weapon.name})
                            </span>
                          </div>
                          <div className="text-xs text-slate-400 font-mono truncate">
                            {weapon.category} • 화력 {weapon.radarScores.firepower}/10 • 기동 {weapon.radarScores.mobility}/10
                          </div>
                        </div>
                      </div>
                      <ArrowRight className={`w-4 h-4 shrink-0 transition-transform ${isSelected ? 'text-amber-400 translate-x-1' : 'text-slate-600'}`} />
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Battles Section */}
          {results.battles.length > 0 && (
            <div>
              <div className="px-3 py-1 text-[11px] font-mono text-sky-400 uppercase tracking-wider flex items-center gap-1.5 font-bold">
                <Calendar className="w-3.5 h-3.5" />
                역사적 결전 ({results.battles.length})
              </div>
              <div className="space-y-1 mt-1">
                {results.battles.map((battle, bIdx) => {
                  const itemIndex = results.weapons.length + bIdx;
                  const isSelected = selectedIndex === itemIndex;
                  return (
                    <div
                      key={battle.id}
                      onClick={() => {
                        onSelectBattle(battle);
                        onClose();
                      }}
                      onMouseEnter={() => setSelectedIndex(itemIndex)}
                      className={`flex items-center justify-between p-2.5 rounded-xl cursor-pointer transition-all ${
                        isSelected
                          ? 'bg-sky-500/15 border border-sky-500/40 text-sky-200'
                          : 'hover:bg-slate-900 text-slate-300'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="text-sm font-bold text-slate-100 flex items-center gap-2">
                          <span>{battle.koreanName}</span>
                          <span className="text-xs font-mono text-slate-400 font-normal">
                            ({battle.dateRange})
                          </span>
                        </div>
                        <div className="text-xs text-slate-400 flex items-center gap-1.5 font-mono truncate">
                          <MapPin className="w-3 h-3 text-slate-500 shrink-0" />
                          <span className="truncate">{battle.location}</span>
                        </div>
                      </div>
                      <ArrowRight className={`w-4 h-4 shrink-0 transition-transform ${isSelected ? 'text-sky-400 translate-x-1' : 'text-slate-600'}`} />
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {results.weapons.length === 0 && results.battles.length === 0 && (
            <div className="text-center py-8 text-slate-500 font-mono text-xs">
              <ShieldAlert className="w-8 h-8 mx-auto mb-2 text-slate-600" />
              <span>검색어 "{query}"에 일치하는 병기나 전투가 없습니다.</span>
            </div>
          )}
        </div>

        {/* Footer info */}
        <div className="px-4 py-2 border-t border-slate-800 bg-slate-900/60 text-[11px] font-mono text-slate-500 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span><kbd className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300">↑</kbd> <kbd className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300">↓</kbd> 이동</span>
            <span><kbd className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300">Enter</kbd> 선택</span>
            <span><kbd className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300">ESC</kbd> 닫기</span>
          </div>
          <span>WWII Command Palette</span>
        </div>
      </div>
    </div>
  );
};
