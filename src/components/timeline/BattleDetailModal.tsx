import React, { useEffect } from 'react';
import { Battle, Weapon } from '../../types/military';
import { getWeaponsForBattle } from '../../data';
import { FlagBadge } from '../common/FlagBadge';
import { WeaponVisual } from '../common/WeaponVisual';
import {
  X,
  Calendar,
  MapPin,
  Flame,
  Award,
  Users,
  Shield,
  ArrowRight,
  Crosshair,
  Bot,
  Sparkles,
} from 'lucide-react';

interface BattleDetailModalProps {
  battle: Battle | null;
  onClose: () => void;
  onSelectWeapon?: (weapon: Weapon) => void;
  onOpenWhatIf?: (scenarioId?: string) => void;
}

export const BattleDetailModal: React.FC<BattleDetailModalProps> = ({
  battle,
  onClose,
  onSelectWeapon,
  onOpenWhatIf,
}) => {
  useEffect(() => {
    if (!battle) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [battle, onClose]);

  if (!battle) return null;

  const deployedWeapons = getWeaponsForBattle(battle);

  const outcomeColors = {
    decisive_allied_victory: 'bg-emerald-950/60 border-emerald-700/60 text-emerald-300',
    allied_victory: 'bg-blue-950/60 border-blue-700/60 text-blue-300',
    axis_victory: 'bg-red-950/60 border-red-700/60 text-red-300',
    stalemate: 'bg-amber-950/60 border-amber-700/60 text-amber-300',
  };

  const scenarioMap: Record<string, string> = {
    normandy: 'whatif-normandy-rommel-armor',
    midway: 'whatif-midway-nagumo-recon',
    stalingrad: 'whatif-stalingrad-paulus-breakout',
  };

  const matchedScenarioId = scenarioMap[battle.id];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[92vh] flex flex-col bg-slate-950 border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden my-auto text-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-slate-800 bg-slate-900/95 sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <span className="px-2.5 py-1 rounded-md bg-amber-500/10 text-amber-400 border border-amber-500/30 text-xs font-mono font-bold">
              {battle.theaterId === 'european' ? '유럽 전선' : '태평양 전선'}
            </span>
            <div>
              <h2 className="text-base sm:text-xl font-bold text-slate-100">
                {battle.koreanName}
              </h2>
              <div className="text-xs text-slate-400 font-mono">{battle.name}</div>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800/80 text-slate-400 hover:text-slate-100 hover:bg-slate-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-5 sm:p-6 space-y-6 overflow-y-auto">
          {/* Key Facts Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-slate-900/60 p-4 rounded-xl border border-slate-800 text-xs font-mono">
            <div className="flex items-center gap-2 text-slate-300">
              <Calendar className="w-4 h-4 text-amber-400 shrink-0" />
              <span>전투 일시: <strong className="text-slate-100">{battle.dateRange}</strong></span>
            </div>
            <div className="flex items-center gap-2 text-slate-300">
              <MapPin className="w-4 h-4 text-sky-400 shrink-0" />
              <span>전장 위치: <strong className="text-slate-100">{battle.location}</strong></span>
            </div>
          </div>

          {/* AI What-If Scenario Trigger Button */}
          {onOpenWhatIf && (
            <div className="bg-gradient-to-r from-amber-950/40 via-slate-900 to-slate-900 p-4 rounded-xl border border-amber-500/30 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <Bot className="w-5 h-5 text-amber-400 shrink-0" />
                <div className="text-xs">
                  <div className="font-bold text-amber-300">AI 역사적 What-If 전술 분석</div>
                  <div className="text-slate-400 text-[11px] font-mono">
                    이 전투에서 다른 전술적 결단이나 전력이 투입되었다면?
                  </div>
                </div>
              </div>
              <button
                onClick={() => {
                  onClose();
                  onOpenWhatIf(matchedScenarioId);
                }}
                className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold font-mono text-xs flex items-center gap-1 shrink-0 transition-colors shadow-md"
              >
                <Sparkles className="w-3 h-3" />
                <span>가상 시뮬레이션</span>
              </button>
            </div>
          )}

          {/* Outcome & Significance */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-slate-400">결과:</span>
              <span className={`px-3 py-1 rounded-md text-xs font-mono font-bold border ${outcomeColors[battle.outcome]}`}>
                {battle.outcomeTitle}
              </span>
            </div>

            <div className="bg-amber-950/20 border border-amber-800/30 rounded-xl p-4">
              <div className="text-xs font-bold text-amber-400 flex items-center gap-1.5 mb-1.5">
                <Award className="w-4 h-4" />
                역사적 전략 의의
              </div>
              <p className="text-xs text-slate-300 leading-relaxed font-medium">
                {battle.significance}
              </p>
            </div>
          </div>

          {/* Detailed Narrative */}
          <div>
            <div className="flex items-center gap-2 text-sm font-bold text-slate-200 mb-2 border-b border-slate-800 pb-1.5">
              <Flame className="w-4 h-4 text-amber-400" />
              <span>전황 배경 및 전투 전개</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed bg-slate-900/40 p-4 rounded-xl border border-slate-800/80">
              {battle.description}
            </p>
          </div>

          {/* Participants & Casualties */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800 space-y-3">
              <div className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                <Users className="w-4 h-4 text-sky-400" />
                참전 진영 (Combatants)
              </div>
              <div className="space-y-2">
                <div>
                  <div className="text-[10px] font-mono text-blue-400 mb-1">연합군 (Allies):</div>
                  <div className="flex flex-wrap gap-1.5">
                    {battle.participants.allies.map((c) => (
                      <FlagBadge key={c} country={c} size="sm" />
                    ))}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] font-mono text-red-400 mb-1">추축군 (Axis):</div>
                  <div className="flex flex-wrap gap-1.5">
                    {battle.participants.axis.map((c) => (
                      <FlagBadge key={c} country={c} size="sm" />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800">
              <div className="text-xs font-bold text-slate-300 flex items-center gap-1.5 mb-2">
                <Shield className="w-4 h-4 text-red-400" />
                사상자 및 손실 규모
              </div>
              <p className="text-xs text-slate-300 font-mono leading-relaxed bg-black/40 p-3 rounded-lg border border-slate-800">
                {battle.casualties}
              </p>
            </div>
          </div>

          {/* Deployed Key Weapons */}
          {deployedWeapons.length > 0 && (
            <div>
              <div className="flex items-center gap-2 text-sm font-bold text-slate-200 mb-3 border-b border-slate-800 pb-1.5">
                <Crosshair className="w-4 h-4 text-amber-400" />
                <span>투입된 대표 결전병기 ({deployedWeapons.length}종)</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {deployedWeapons.map((weapon) => (
                  <div
                    key={weapon.id}
                    onClick={() => onSelectWeapon && onSelectWeapon(weapon)}
                    className="flex items-center gap-3 p-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-amber-500/50 cursor-pointer group transition-all"
                  >
                    <div className="w-20 shrink-0">
                      <WeaponVisual weapon={weapon} aspectRatio="video" showOverlay={false} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5 mb-0.5">
                        <FlagBadge country={weapon.country} size="sm" showName={false} />
                        <span className="text-xs font-bold text-slate-200 truncate group-hover:text-amber-300">
                          {weapon.koreanName}
                        </span>
                      </div>
                      <div className="text-[11px] font-mono text-slate-400 truncate">
                        {weapon.category}
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-amber-400 group-hover:translate-x-1 transition-transform shrink-0" />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
