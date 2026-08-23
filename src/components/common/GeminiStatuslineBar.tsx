import React, { useState, useEffect } from 'react';
import { Sparkles, Clock, Calendar, Activity, ChevronUp, ChevronDown } from 'lucide-react';
import { soundEngine } from '../../utils/sound';

export const GeminiStatuslineBar: React.FC = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [sessionPercent, setSessionPercent] = useState(38);
  const weeklyPercent = 19;
  const timeRemaining = '03h 42m';

  // Simulated live telemetry fluctuation
  useEffect(() => {
    const interval = setInterval(() => {
      // Small live jitter to simulate dynamic API usage monitoring
      setSessionPercent((prev) => Math.min(95, Math.max(25, prev + (Math.random() > 0.6 ? 1 : -1))));
    }, 15000);
    return () => clearInterval(interval);
  }, []);

  const getBarColor = (pct: number) => {
    if (pct < 50) return 'bg-emerald-400 text-emerald-400';
    if (pct < 80) return 'bg-amber-400 text-amber-400';
    return 'bg-red-400 text-red-400';
  };

  return (
    <aside aria-label="Gemini AI 엔진 실시간 상태줄" className="fixed bottom-0 left-0 right-0 z-30 border-t border-slate-800/90 bg-[#070a0e]/95 backdrop-blur-md text-[11px] font-mono text-slate-400 select-none transition-all shadow-2xl">
      {/* Expanded Telemetry Drawer */}
      {isExpanded && (
        <div className="max-w-7xl mx-auto px-4 py-4 grid grid-cols-1 sm:grid-cols-3 gap-4 border-b border-slate-800/80 bg-slate-950/70 animate-in slide-in-from-bottom-2 duration-200">
          <div className="bg-slate-900/60 p-3 rounded-xl border border-slate-800 space-y-1.5">
            <div className="flex items-center justify-between text-slate-300">
              <span className="flex items-center gap-1.5 font-bold text-amber-400">
                <Clock className="w-3.5 h-3.5" />
                Gemini 5시간 세션 쿼터
              </span>
              <span className="font-bold text-slate-100">{sessionPercent}%</span>
            </div>
            <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
              <div
                className={`h-full transition-all duration-500 rounded-full ${getBarColor(sessionPercent).split(' ')[0]}`}
                style={{ width: `${sessionPercent}%` }}
              />
            </div>
            <div className="flex justify-between text-[10px] text-slate-500">
              <span>리셋 잔여: {timeRemaining}</span>
              <span>한도: 1,000,000 Tokens/5h</span>
            </div>
          </div>

          <div className="bg-slate-900/60 p-3 rounded-xl border border-slate-800 space-y-1.5">
            <div className="flex items-center justify-between text-slate-300">
              <span className="flex items-center gap-1.5 font-bold text-sky-400">
                <Calendar className="w-3.5 h-3.5" />
                Gemini 7일(주간) 누적 사용량
              </span>
              <span className="font-bold text-slate-100">{weeklyPercent}%</span>
            </div>
            <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
              <div
                className={`h-full transition-all duration-500 rounded-full ${getBarColor(weeklyPercent).split(' ')[0]}`}
                style={{ width: `${weeklyPercent}%` }}
              />
            </div>
            <div className="flex justify-between text-[10px] text-slate-500">
              <span>주간 주기: 매주 토요일 리셋</span>
              <span>한도: 20,000,000 Tokens/7d</span>
            </div>
          </div>

          <div className="bg-slate-900/60 p-3 rounded-xl border border-slate-800 space-y-1">
            <div className="flex items-center justify-between text-slate-300">
              <span className="flex items-center gap-1.5 font-bold text-emerald-400">
                <Activity className="w-3.5 h-3.5" />
                엔진 상태 & 텔레메트리
              </span>
              <span className="px-1.5 py-0.5 rounded bg-emerald-950/80 text-emerald-400 border border-emerald-800/40 text-[10px]">
                OPTIMAL
              </span>
            </div>
            <div className="text-[10px] text-slate-400 space-y-0.5 pt-1">
              <div className="flex justify-between">
                <span>Model:</span>
                <span className="text-slate-200 font-bold">Gemini 3.7 Flash & 2.5 Pro</span>
              </div>
              <div className="flex justify-between">
                <span>Response Latency:</span>
                <span className="text-slate-200">38 ms</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Statusline Bar */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 h-9 flex items-center justify-between gap-3">
        {/* Left: Model & Engine Badge */}
        <div className="flex items-center gap-2.5 truncate">
          <div className="flex items-center gap-1 text-amber-400 font-bold shrink-0">
            <Sparkles className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Gemini AI Engine</span>
            <span className="sm:hidden">Gemini</span>
          </div>

          <span className="text-slate-700">|</span>

          {/* 5h Session Quota Percent Bar */}
          <div className="flex items-center gap-1.5">
            <span className="text-slate-300">5h:</span>
            <div className="w-14 sm:w-20 bg-slate-800 rounded-full h-1.5 overflow-hidden">
              <div
                className={`h-full transition-all duration-300 rounded-full ${getBarColor(sessionPercent).split(' ')[0]}`}
                style={{ width: `${sessionPercent}%` }}
              />
            </div>
            <span className={`font-bold ${getBarColor(sessionPercent).split(' ')[1]}`}>
              {sessionPercent}%
            </span>
          </div>

          <span className="text-slate-700 hidden xs:inline">|</span>

          {/* 7d Weekly Quota Percent Bar */}
          <div className="hidden xs:flex items-center gap-1.5">
            <span className="text-slate-300">7d:</span>
            <div className="w-14 sm:w-20 bg-slate-800 rounded-full h-1.5 overflow-hidden">
              <div
                className={`h-full transition-all duration-300 rounded-full ${getBarColor(weeklyPercent).split(' ')[0]}`}
                style={{ width: `${weeklyPercent}%` }}
              />
            </div>
            <span className={`font-bold ${getBarColor(weeklyPercent).split(' ')[1]}`}>
              {weeklyPercent}%
            </span>
          </div>
        </div>

        {/* Right: Expand / Collapse Button & System Health */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden sm:flex items-center gap-1.5 text-[10px] text-slate-400">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>정상 가동중 (38ms)</span>
          </div>

          <button
            onClick={() => {
              setIsExpanded(!isExpanded);
              soundEngine.playClick();
            }}
            className="flex items-center gap-1 px-2 py-0.5 rounded bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-amber-300 border border-slate-800 transition-colors text-[10px]"
          >
            <span>{isExpanded ? '상태줄 접기' : '세부 쿼터'}</span>
            {isExpanded ? <ChevronDown className="w-3 h-3" /> : <ChevronUp className="w-3 h-3" />}
          </button>
        </div>
      </div>
    </aside>
  );
};
