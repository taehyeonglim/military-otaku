import React from 'react';
import { Weapon, Battle } from '../../types/military';
import { WeaponVisual } from '../common/WeaponVisual';
import { FlagBadge } from '../common/FlagBadge';
import { RadarChart } from '../common/RadarChart';
import { getBattlesForWeapon } from '../../data';
import {
  X,
  Shield,
  Gauge,
  Crosshair,
  Award,
  AlertTriangle,
  CheckCircle2,
  Calendar,
  Sparkles,
  Swords,
  ChevronRight,
} from 'lucide-react';

interface WeaponDetailModalProps {
  weapon: Weapon | null;
  onClose: () => void;
  onSelectBattle?: (battle: Battle) => void;
}

export const WeaponDetailModal: React.FC<WeaponDetailModalProps> = ({
  weapon,
  onClose,
  onSelectBattle,
}) => {
  if (!weapon) return null;

  const linkedBattles = getBattlesForWeapon(weapon);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
      {/* Modal Container */}
      <div
        className="relative w-full max-w-4xl max-h-[92vh] flex flex-col bg-slate-950 border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden my-auto text-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900/90 sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <FlagBadge country={weapon.country} size="md" />
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-slate-100 flex items-center gap-2">
                {weapon.koreanName}
                {weapon.nickname && (
                  <span className="text-xs font-normal text-amber-400 font-mono">
                    "{weapon.nickname}"
                  </span>
                )}
              </h2>
              <div className="text-xs text-slate-400 font-mono">{weapon.name}</div>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg bg-slate-800/80 text-slate-400 hover:text-slate-100 hover:bg-slate-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-6 space-y-6 overflow-y-auto">
          {/* Top Section: Visual & Key Radar Chart */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-7">
              <WeaponVisual weapon={weapon} aspectRatio="video" />
              <p className="mt-3 text-xs text-slate-300 leading-relaxed bg-slate-900/60 p-3 rounded-lg border border-slate-800">
                {weapon.summary}
              </p>
            </div>

            <div className="md:col-span-5 flex flex-col items-center bg-slate-900/50 p-4 rounded-xl border border-slate-800">
              <div className="text-xs font-mono font-bold text-amber-400 mb-2 flex items-center gap-1.5">
                <Crosshair className="w-4 h-4 text-amber-400" />
                종합 전투 능력치 평가 (5축 분석)
              </div>
              <RadarChart
                size={240}
                series={[
                  {
                    name: weapon.koreanName,
                    scores: weapon.radarScores,
                    color: '#f59e0b',
                    fillColor: 'rgba(245, 158, 11, 0.25)',
                  },
                ]}
              />
              <div className="grid grid-cols-2 gap-2 w-full mt-2 text-[11px] font-mono text-slate-400 pt-2 border-t border-slate-800">
                <div>화력: <span className="text-amber-400 font-bold">{weapon.radarScores.firepower}/10</span></div>
                <div>기동성: <span className="text-sky-400 font-bold">{weapon.radarScores.mobility}/10</span></div>
                <div>방호력: <span className="text-emerald-400 font-bold">{weapon.radarScores.armorProtection}/10</span></div>
                <div>양산성: <span className="text-purple-400 font-bold">{weapon.radarScores.productionCost}/10</span></div>
              </div>
            </div>
          </div>

          {/* Technical Specifications Table */}
          <div>
            <div className="flex items-center gap-2 text-sm font-bold text-slate-200 mb-3 border-b border-slate-800 pb-1.5">
              <Gauge className="w-4 h-4 text-amber-400" />
              <span>정밀 기술 제원 (Technical Specifications)</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {weapon.spec.caliber && (
                <div className="bg-slate-900/70 p-3 rounded-lg border border-slate-800/80">
                  <div className="text-[11px] font-mono text-slate-400">주무장 / 주포 구경</div>
                  <div className="text-xs font-semibold text-slate-200 mt-0.5">{weapon.spec.caliber}</div>
                </div>
              )}

              {weapon.spec.secondaryArmament && (
                <div className="bg-slate-900/70 p-3 rounded-lg border border-slate-800/80">
                  <div className="text-[11px] font-mono text-slate-400">부무장 (기관총/어뢰/미사일)</div>
                  <div className="text-xs font-semibold text-slate-200 mt-0.5">{weapon.spec.secondaryArmament}</div>
                </div>
              )}

              {weapon.spec.armor && (
                <div className="bg-slate-900/70 p-3 rounded-lg border border-slate-800/80">
                  <div className="text-[11px] font-mono text-slate-400">장갑 방호력 (Armor)</div>
                  <div className="text-xs font-semibold text-slate-200 mt-0.5">{weapon.spec.armor}</div>
                </div>
              )}

              <div className="bg-slate-900/70 p-3 rounded-lg border border-slate-800/80">
                <div className="text-[11px] font-mono text-slate-400">최고 속도 (Speed)</div>
                <div className="text-xs font-semibold text-slate-200 mt-0.5">{weapon.spec.speed}</div>
              </div>

              <div className="bg-slate-900/70 p-3 rounded-lg border border-slate-800/80">
                <div className="text-[11px] font-mono text-slate-400">작전 반경 / 항속거리</div>
                <div className="text-xs font-semibold text-slate-200 mt-0.5">{weapon.spec.range}</div>
              </div>

              <div className="bg-slate-900/70 p-3 rounded-lg border border-slate-800/80">
                <div className="text-[11px] font-mono text-slate-400">총 생산 수량</div>
                <div className="text-xs font-semibold text-amber-400 font-mono mt-0.5">{weapon.spec.productionCount}</div>
              </div>

              <div className="bg-slate-900/70 p-3 rounded-lg border border-slate-800/80">
                <div className="text-[11px] font-mono text-slate-400">전투 중량 / 승무원</div>
                <div className="text-xs font-semibold text-slate-200 mt-0.5">{weapon.spec.weight} ({weapon.spec.crew}명 탑승)</div>
              </div>

              {weapon.spec.powerplant && (
                <div className="bg-slate-900/70 p-3 rounded-lg border border-slate-800/80 sm:col-span-2">
                  <div className="text-[11px] font-mono text-slate-400">동력계 / 엔진 마력 (Powerplant)</div>
                  <div className="text-xs font-semibold text-slate-200 mt-0.5">{weapon.spec.powerplant}</div>
                </div>
              )}
            </div>
          </div>

          {/* Combat Records (전과 및 활약상) */}
          <div>
            <div className="flex items-center gap-2 text-sm font-bold text-slate-200 mb-3 border-b border-slate-800 pb-1.5">
              <Award className="w-4 h-4 text-amber-400" />
              <span>주요 전과 및 실전 기록 (Combat Records)</span>
            </div>
            <div className="space-y-2">
              {weapon.combatRecord.map((record, i) => (
                <div key={i} className="flex items-start gap-2 text-xs text-slate-300 bg-slate-900/40 p-2.5 rounded-lg border border-slate-800">
                  <span className="font-mono text-amber-400 font-bold shrink-0">#{i + 1}</span>
                  <span>{record}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Strengths & Weaknesses */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-emerald-950/20 border border-emerald-800/30 rounded-xl p-4">
              <div className="text-xs font-bold text-emerald-400 flex items-center gap-1.5 mb-2.5">
                <CheckCircle2 className="w-4 h-4" />
                전술적 강점 (Tactical Strengths)
              </div>
              <ul className="space-y-2 text-xs text-slate-300">
                {weapon.strengths.map((str, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <span className="text-emerald-400 mt-0.5">•</span>
                    <span>{str}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-red-950/20 border border-red-800/30 rounded-xl p-4">
              <div className="text-xs font-bold text-red-400 flex items-center gap-1.5 mb-2.5">
                <AlertTriangle className="w-4 h-4" />
                설계 및 운용상 한계점 (Weaknesses)
              </div>
              <ul className="space-y-2 text-xs text-slate-300">
                {weapon.weaknesses.map((wk, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <span className="text-red-400 mt-0.5">•</span>
                    <span>{wk}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Historical Note */}
          <div className="bg-amber-950/20 border border-amber-800/30 rounded-xl p-4">
            <div className="text-xs font-bold text-amber-400 flex items-center gap-1.5 mb-1.5">
              <Shield className="w-4 h-4" />
              역사적 고증 및 평가
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              {weapon.historicalNote}
            </p>
          </div>

          {/* Linked Battles */}
          {linkedBattles.length > 0 && (
            <div>
              <div className="flex items-center gap-2 text-sm font-bold text-slate-200 mb-3 border-b border-slate-800 pb-1.5">
                <Swords className="w-4 h-4 text-amber-400" />
                <span>참전 주요 전투 (Linked Battles)</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {linkedBattles.map((battle) => (
                  <div
                    key={battle.id}
                    onClick={() => onSelectBattle && onSelectBattle(battle)}
                    className="flex items-center justify-between p-3 rounded-lg bg-slate-900 border border-slate-800 hover:border-amber-500/50 cursor-pointer group transition-all"
                  >
                    <div>
                      <div className="text-xs font-bold text-slate-200 group-hover:text-amber-300">
                        {battle.koreanName}
                      </div>
                      <div className="text-[11px] font-mono text-slate-400 flex items-center gap-1 mt-0.5">
                        <Calendar className="w-3 h-3 text-slate-500" />
                        {battle.dateRange}
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-amber-400 transition-transform group-hover:translate-x-1" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Gemini AI Prompt Info (Historical accuracy reference) */}
          {weapon.imagePrompt && (
            <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3.5 text-xs font-mono text-slate-400">
              <div className="flex items-center gap-1.5 text-amber-400 font-bold mb-1">
                <Sparkles className="w-3.5 h-3.5" />
                Gemini 고증 프롬프트 메타데이터:
              </div>
              <p className="text-[11px] text-slate-400 italic bg-black/40 p-2.5 rounded border border-slate-800">
                "{weapon.imagePrompt}"
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
