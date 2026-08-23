import React, { useState } from 'react';
import {
  TECH_NODES_DATA,
  MILITARY_DOCTRINES_DATA,
  COUNTRY_NAMES,
  getWeaponById,
} from '../../data';
import { TechNode } from '../../types/techtree';
import { Weapon, CountryCode, MilitaryDomain } from '../../types/military';
import { FlagBadge } from '../common/FlagBadge';
import {
  GitFork,
  BookOpen,
  ArrowRight,
  Zap,
  Sparkles,
  ExternalLink,
} from 'lucide-react';
import { soundEngine } from '../../utils/sound';

interface TechTreeViewProps {
  onSelectWeapon: (weapon: Weapon) => void;
}

export const TechTreeView: React.FC<TechTreeViewProps> = ({ onSelectWeapon }) => {
  const [activeTab, setActiveTab] = useState<'techtree' | 'doctrines'>('techtree');
  const [selectedCountry, setSelectedCountry] = useState<CountryCode | 'all'>('GER');
  const [selectedDomain, setSelectedDomain] = useState<MilitaryDomain>('all');

  const filteredNodes = TECH_NODES_DATA.filter((node) => {
    if (selectedCountry !== 'all' && node.country !== selectedCountry) return false;
    if (selectedDomain !== 'all' && node.domain !== selectedDomain) return false;
    return true;
  });

  const earlyNodes = filteredNodes.filter((n) => n.era === 'early');
  const midNodes = filteredNodes.filter((n) => n.era === 'mid');
  const lateNodes = filteredNodes.filter((n) => n.era === 'late');

  const handleNodeClick = (node: TechNode) => {
    if (node.weaponId) {
      const weapon = getWeaponById(node.weaponId);
      if (weapon) {
        onSelectWeapon(weapon);
        soundEngine.playSonarPing();
      }
    }
  };

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/80 p-6 sm:p-8 backdrop-blur-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-amber-400 font-mono text-xs mb-1">
              <GitFork className="w-4 h-4" />
              <span>군사 기술 발전사 & 5대 열강 전략 교리</span>
            </div>
            <h1 className="text-xl sm:text-3xl font-bold font-cinzel text-slate-100">
              무기 기술 계통도 (Tech Tree) & 군사 교리
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-2xl">
              1939년 개전 초기 무기체계부터 1945년 제트기·원자폭탄에 이르기까지 6개년간 폭발적으로 진화한 기술 혁신과 국가별 전쟁 교리를 체계적으로 탐색합니다.
            </p>
          </div>

          {/* Sub Navigation: Tech Tree vs Doctrines */}
          <div className="flex items-center gap-2 bg-slate-950/80 p-1.5 rounded-xl border border-slate-800 shrink-0">
            <button
              onClick={() => {
                setActiveTab('techtree');
                soundEngine.playClick();
              }}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-mono font-bold transition-all ${
                activeTab === 'techtree'
                  ? 'bg-amber-500 text-slate-950 shadow-md'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <GitFork className="w-3.5 h-3.5" />
              <span>기술 발전 계통도</span>
            </button>
            <button
              onClick={() => {
                setActiveTab('doctrines');
                soundEngine.playClick();
              }}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-mono font-bold transition-all ${
                activeTab === 'doctrines'
                  ? 'bg-amber-500 text-slate-950 shadow-md'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>5대 열강 군사 교리</span>
            </button>
          </div>
        </div>
      </div>

      {/* VIEW 1: Tech Tree */}
      {activeTab === 'techtree' && (
        <div className="space-y-6">
          {/* Country & Domain Filter Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
            {/* Country Selector */}
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-mono text-slate-400 mr-1">국가 선택:</span>
              <button
                onClick={() => {
                  setSelectedCountry('all');
                  soundEngine.playClick();
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-all ${
                  selectedCountry === 'all'
                    ? 'bg-amber-500 text-slate-950 font-bold'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                전체
              </button>
              {(['GER', 'URS', 'USA', 'GBR', 'JPN'] as CountryCode[]).map((c) => {
                const isSelected = selectedCountry === c;
                return (
                  <button
                    key={c}
                    onClick={() => {
                      setSelectedCountry(c);
                      soundEngine.playClick();
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-all flex items-center gap-1.5 ${
                      isSelected
                        ? 'bg-amber-500 text-slate-950 font-bold shadow-md'
                        : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                    }`}
                  >
                    <span>{COUNTRY_NAMES[c].flag}</span>
                    <span>{COUNTRY_NAMES[c].korean}</span>
                  </button>
                );
              })}
            </div>

            {/* Domain Filter */}
            <div className="flex items-center gap-1.5 bg-slate-950 p-1 rounded-lg border border-slate-800">
              <button
                onClick={() => {
                  setSelectedDomain('all');
                  soundEngine.playClick();
                }}
                className={`px-2.5 py-1 rounded text-xs font-mono ${
                  selectedDomain === 'all' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400'
                }`}
              >
                전체 병과
              </button>
              <button
                onClick={() => {
                  setSelectedDomain('land');
                  soundEngine.playClick();
                }}
                className={`px-2.5 py-1 rounded text-xs font-mono ${
                  selectedDomain === 'land' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400'
                }`}
              >
                육상
              </button>
              <button
                onClick={() => {
                  setSelectedDomain('air');
                  soundEngine.playClick();
                }}
                className={`px-2.5 py-1 rounded text-xs font-mono ${
                  selectedDomain === 'air' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400'
                }`}
              >
                항공
              </button>
              <button
                onClick={() => {
                  setSelectedDomain('sea');
                  soundEngine.playClick();
                }}
                className={`px-2.5 py-1 rounded text-xs font-mono ${
                  selectedDomain === 'sea' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400'
                }`}
              >
                해상
              </button>
            </div>
          </div>

          {/* 3-Column Era Evolution Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Era 1: Early (1939~1941) */}
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                  <h3 className="font-mono text-sm font-bold text-slate-200">1단계: 개전 초기</h3>
                </div>
                <span className="text-xs font-mono text-emerald-400 font-bold">1939 ~ 1941</span>
              </div>

              <div className="space-y-3">
                {earlyNodes.length === 0 ? (
                  <div className="text-xs font-mono text-slate-500 p-4 rounded-xl bg-slate-900/30 text-center border border-slate-800/40">
                    해당 조건의 초기형 계통 무기가 없습니다.
                  </div>
                ) : (
                  earlyNodes.map((node) => (
                    <TechNodeCard
                      key={node.id}
                      node={node}
                      onClick={() => handleNodeClick(node)}
                    />
                  ))
                )}
              </div>
            </div>

            {/* Era 2: Mid (1942~1943) */}
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  <h3 className="font-mono text-sm font-bold text-slate-200">2단계: 기술 도약 & 중장갑화</h3>
                </div>
                <span className="text-xs font-mono text-amber-400 font-bold">1942 ~ 1943</span>
              </div>

              <div className="space-y-3">
                {midNodes.length === 0 ? (
                  <div className="text-xs font-mono text-slate-500 p-4 rounded-xl bg-slate-900/30 text-center border border-slate-800/40">
                    해당 조건의 중기형 계통 무기가 없습니다.
                  </div>
                ) : (
                  midNodes.map((node) => (
                    <TechNodeCard
                      key={node.id}
                      node={node}
                      onClick={() => handleNodeClick(node)}
                    />
                  ))
                )}
              </div>
            </div>

            {/* Era 3: Late (1944~1945) */}
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-purple-400" />
                  <h3 className="font-mono text-sm font-bold text-slate-200">3단계: 결전병기 & 제트/원자력</h3>
                </div>
                <span className="text-xs font-mono text-purple-400 font-bold">1944 ~ 1945</span>
              </div>

              <div className="space-y-3">
                {lateNodes.length === 0 ? (
                  <div className="text-xs font-mono text-slate-500 p-4 rounded-xl bg-slate-900/30 text-center border border-slate-800/40">
                    해당 조건의 후기형 계통 무기가 없습니다.
                  </div>
                ) : (
                  lateNodes.map((node) => (
                    <TechNodeCard
                      key={node.id}
                      node={node}
                      onClick={() => handleNodeClick(node)}
                    />
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* VIEW 2: Military Doctrines */}
      {activeTab === 'doctrines' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {MILITARY_DOCTRINES_DATA.map((doctrine) => (
              <div
                key={doctrine.id}
                className="military-panel rounded-2xl p-6 space-y-4 relative overflow-hidden"
              >
                {/* Doctrine Card Header */}
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <FlagBadge country={doctrine.country} size="sm" />
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/30 font-bold">
                        {doctrine.doctrineTag}
                      </span>
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-slate-100">{doctrine.koreanName}</h3>
                    <div className="text-xs font-mono text-slate-400">{doctrine.name}</div>
                  </div>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed bg-slate-900/70 p-3.5 rounded-xl border border-slate-800">
                  {doctrine.summary}
                </p>

                {/* Core Tenets */}
                <div className="space-y-2">
                  <div className="text-xs font-bold font-mono text-amber-400 flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5" />
                    <span>핵심 군사 원칙 및 작전 형태:</span>
                  </div>
                  <div className="space-y-2">
                    {doctrine.coreTenets.map((tenet, idx) => (
                      <div
                        key={idx}
                        className="bg-slate-950/60 p-2.5 rounded-lg border border-slate-800 text-xs"
                      >
                        <div className="font-bold text-slate-200 mb-0.5">
                          {idx + 1}. {tenet.title}
                        </div>
                        <div className="text-[11px] text-slate-400 leading-relaxed">
                          {tenet.description}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tactical Pros & Cons */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono">
                  <div className="bg-emerald-950/20 border border-emerald-800/30 p-2.5 rounded-lg text-emerald-300">
                    <strong className="block text-emerald-400 mb-0.5">전술적 강점:</strong>
                    <span className="text-[11px] text-slate-300 leading-tight">
                      {doctrine.tacticalAdvantage}
                    </span>
                  </div>
                  <div className="bg-red-950/20 border border-red-800/30 p-2.5 rounded-lg text-red-300">
                    <strong className="block text-red-400 mb-0.5">작전적 한계/병목:</strong>
                    <span className="text-[11px] text-slate-300 leading-tight">
                      {doctrine.operationalBottleneck}
                    </span>
                  </div>
                </div>

                {/* Signature Weapons Links */}
                <div className="pt-2 border-t border-slate-800/80">
                  <div className="text-[11px] font-mono text-slate-400 mb-2">교리 구현 대표 병기:</div>
                  <div className="flex flex-wrap gap-1.5">
                    {doctrine.signatureWeaponIds.map((wId) => {
                      const weapon = getWeaponById(wId);
                      if (!weapon) return null;
                      return (
                        <button
                          key={wId}
                          onClick={() => {
                            onSelectWeapon(weapon);
                            soundEngine.playSonarPing();
                          }}
                          className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-amber-300 border border-slate-800 hover:border-amber-500/40 text-[11px] font-mono flex items-center gap-1 transition-all"
                        >
                          <span>{weapon.koreanName}</span>
                          <ExternalLink className="w-2.5 h-2.5 text-slate-500" />
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

interface TechNodeCardProps {
  node: TechNode;
  onClick: () => void;
}

const TechNodeCard: React.FC<TechNodeCardProps> = ({ node, onClick }) => {
  const hasWeaponLink = Boolean(node.weaponId);

  return (
    <div
      onClick={onClick}
      className={`p-4 rounded-xl border transition-all ${
        hasWeaponLink
          ? 'bg-slate-900/90 border-slate-700/90 hover:border-amber-500/70 hover:shadow-lg hover:shadow-amber-500/10 cursor-pointer group'
          : 'bg-slate-950/60 border-slate-800/80'
      }`}
    >
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-1.5">
          <FlagBadge country={node.country} size="sm" showName={false} />
          <span className="text-[10px] font-mono text-slate-400">{node.category}</span>
        </div>
        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
          {node.yearRange}
        </span>
      </div>

      <h4 className="text-xs sm:text-sm font-bold text-slate-100 group-hover:text-amber-300 transition-colors">
        {node.koreanName}
      </h4>
      <div className="text-[11px] font-mono text-slate-400 mt-0.5 truncate">{node.name}</div>

      <p className="text-xs text-slate-300 mt-2.5 line-clamp-3 leading-relaxed">
        {node.description}
      </p>

      {/* Key Innovations */}
      <div className="mt-3 pt-2.5 border-t border-slate-800/80 space-y-1">
        <div className="text-[10px] font-mono text-amber-400 font-bold flex items-center gap-1">
          <Sparkles className="w-3 h-3 text-amber-400" />
          <span>핵심 기술 혁신점:</span>
        </div>
        <div className="space-y-0.5">
          {node.innovations.map((inn, i) => (
            <div key={i} className="text-[11px] text-slate-400 flex items-start gap-1">
              <span className="text-amber-400">•</span>
              <span className="leading-tight">{inn}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Link button if connected to weapon modal */}
      {hasWeaponLink && (
        <div className="mt-3 pt-2 border-t border-slate-800/60 flex items-center justify-between text-[11px] font-mono text-amber-400 group-hover:translate-x-0.5 transition-transform">
          <span>병기 도감 상세 스펙 보기</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </div>
      )}
    </div>
  );
};
