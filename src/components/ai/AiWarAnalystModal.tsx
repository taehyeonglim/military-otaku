import React, { useState, useEffect } from 'react';
import { WHAT_IF_PRESETS } from '../../data';
import {
  getStoredApiKey,
  saveApiKey,
  clearApiKey,
  analyzeCustomWhatIfScenario,
  AiAnalysisResponse,
} from '../../utils/gemini';
import {
  X,
  Sparkles,
  Bot,
  Key,
  Flame,
  Swords,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Zap,
  Copy,
  Check,
} from 'lucide-react';
import { soundEngine } from '../../utils/sound';

interface AiWarAnalystModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialScenarioId?: string;
}

export const AiWarAnalystModal: React.FC<AiWarAnalystModalProps> = ({
  isOpen,
  onClose,
  initialScenarioId,
}) => {
  const [selectedPresetId, setSelectedPresetId] = useState<string>(
    initialScenarioId || WHAT_IF_PRESETS[0].id
  );
  const [isCustomMode, setIsCustomMode] = useState<boolean>(false);
  const [customPrompt, setCustomPrompt] = useState<string>('');
  const [apiKeyInput, setApiKeyInput] = useState<string>('');
  const [hasSavedKey, setHasSavedKey] = useState<boolean>(false);
  const [showKeyConfig, setShowKeyConfig] = useState<boolean>(false);

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [customResult, setCustomResult] = useState<AiAnalysisResponse | null>(null);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);

  useEffect(() => {
    const key = getStoredApiKey();
    setHasSavedKey(Boolean(key));
    if (key) setApiKeyInput(key);
    if (isOpen && initialScenarioId) {
      setSelectedPresetId(initialScenarioId);
      setIsCustomMode(false);
    }
  }, [isOpen, initialScenarioId]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const currentPreset =
    WHAT_IF_PRESETS.find((s) => s.id === selectedPresetId) || WHAT_IF_PRESETS[0];

  const handleSaveKey = () => {
    if (apiKeyInput.trim()) {
      saveApiKey(apiKeyInput.trim());
      setHasSavedKey(true);
      setShowKeyConfig(false);
      soundEngine.playTacticalBlip(1000, 0.04);
    }
  };

  const handleClearKey = () => {
    clearApiKey();
    setApiKeyInput('');
    setHasSavedKey(false);
    soundEngine.playClick();
  };

  const handleRunCustomAnalysis = async () => {
    if (!customPrompt.trim()) return;
    setIsLoading(true);
    setErrorMessage('');
    setCustomResult(null);
    soundEngine.playSonarPing();

    try {
      const result = await analyzeCustomWhatIfScenario(customPrompt);
      setCustomResult(result);
      soundEngine.playVictoryFanfare();
    } catch (err: any) {
      if (err.message === 'API_KEY_REQUIRED') {
        setShowKeyConfig(true);
        setErrorMessage('Google Gemini API Key를 입력해야 실시간 맞춤 분석을 실행할 수 있습니다.');
      } else {
        setErrorMessage(`AI 분석 오류: ${err.message || '요청 처리에 실패했습니다.'}`);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopyAnalysis = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl max-h-[92vh] flex flex-col bg-slate-950 border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden my-auto text-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900/95 sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 via-amber-600 to-amber-700 flex items-center justify-center shadow-lg shadow-amber-500/20 text-slate-950">
              <Bot className="w-5 h-5 stroke-[2.5]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base sm:text-xl font-bold font-cinzel text-slate-100">
                  AI 전술 전략관 & 역사적 What-If 시뮬레이터
                </h2>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/30">
                  Gemini 2.5 Flash
                </span>
              </div>
              <p className="text-xs text-slate-400 font-mono">
                역사적 고증과 병기 제원을 기반으로 가상 전황 및 전술 매치업을 심층 시뮬레이션합니다.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setShowKeyConfig(!showKeyConfig);
                soundEngine.playClick();
              }}
              className={`p-2 rounded-xl border text-xs font-mono flex items-center gap-1.5 transition-all ${
                hasSavedKey
                  ? 'bg-emerald-950/40 text-emerald-300 border-emerald-800/60'
                  : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-amber-300'
              }`}
              title="Gemini API Key 설정"
            >
              <Key className="w-4 h-4" />
              <span className="hidden sm:inline">{hasSavedKey ? 'API Key 등록됨' : 'API Key 설정'}</span>
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-slate-800/80 text-slate-400 hover:text-slate-100 hover:bg-slate-700 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* API Key Modal Banner (collapsible) */}
        {showKeyConfig && (
          <div className="bg-slate-900 border-b border-slate-800 p-4 animate-in slide-in-from-top-2 duration-200">
            <div className="max-w-2xl mx-auto space-y-3">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-amber-400 font-bold flex items-center gap-1.5">
                  <Key className="w-3.5 h-3.5" />
                  Google Gemini API Key 설정 (브라우저 로컬 저장)
                </span>
                <a
                  href="https://aistudio.google.com/app/apikey"
                  target="_blank"
                  rel="noreferrer"
                  className="text-sky-400 hover:underline text-[11px]"
                >
                  API Key 무료 발급받기 →
                </a>
              </div>
              <div className="flex gap-2">
                <input
                  type="password"
                  value={apiKeyInput}
                  onChange={(e) => setApiKeyInput(e.target.value)}
                  placeholder="AIzaSy... (Gemini API Key 입력)"
                  className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-200 font-mono focus:outline-none focus:border-amber-500"
                />
                <button
                  onClick={handleSaveKey}
                  className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-mono font-bold text-xs rounded-xl transition-colors"
                >
                  저장
                </button>
                {hasSavedKey && (
                  <button
                    onClick={handleClearKey}
                    className="px-3 py-2 bg-red-950/60 hover:bg-red-900 text-red-300 border border-red-800 text-xs font-mono rounded-xl transition-colors"
                  >
                    삭제
                  </button>
                )}
              </div>
              <p className="text-[11px] text-slate-400">
                * 입력된 API Key는 오직 사용자 브라우저의 LocalStorage에만 저장되며 외부 서버로 전송되지 않습니다.
              </p>
            </div>
          </div>
        )}

        {/* Content Layout */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
          {/* Left Sidebar (4 Cols): Scenario Presets & Custom Simulator Toggle */}
          <div className="lg:col-span-4 border-r border-slate-800 bg-slate-950/50 p-4 space-y-4 overflow-y-auto max-h-[75vh]">
            {/* Custom Mode Switch */}
            <div className="grid grid-cols-2 gap-1.5 p-1 bg-slate-900 rounded-xl border border-slate-800 text-xs font-mono">
              <button
                onClick={() => {
                  setIsCustomMode(false);
                  soundEngine.playClick();
                }}
                className={`py-2 px-2 rounded-lg font-bold transition-all ${
                  !isCustomMode
                    ? 'bg-amber-500 text-slate-950 shadow-md'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                사전 고증 프리셋
              </button>
              <button
                onClick={() => {
                  setIsCustomMode(true);
                  soundEngine.playClick();
                }}
                className={`py-2 px-2 rounded-lg font-bold transition-all flex items-center justify-center gap-1 ${
                  isCustomMode
                    ? 'bg-amber-500 text-slate-950 shadow-md'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Sparkles className="w-3 h-3" />
                <span>실시간 맞춤 분석</span>
              </button>
            </div>

            {/* Mode 1: Presets List */}
            {!isCustomMode ? (
              <div className="space-y-2.5">
                <div className="text-[11px] font-mono text-slate-500 font-bold px-1">
                  엄선된 역사적 What-If 시나리오 ({WHAT_IF_PRESETS.length}개):
                </div>

                {WHAT_IF_PRESETS.map((scenario) => {
                  const isSelected = scenario.id === selectedPresetId;
                  return (
                    <div
                      key={scenario.id}
                      onClick={() => {
                        setSelectedPresetId(scenario.id);
                        soundEngine.playSonarPing();
                      }}
                      className={`p-3 rounded-xl border cursor-pointer transition-all ${
                        isSelected
                          ? 'bg-slate-900 border-amber-500/80 shadow-md shadow-amber-500/10'
                          : 'bg-slate-900/40 border-slate-800 hover:border-slate-700 hover:bg-slate-900/70'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span
                          className={`text-[10px] font-mono px-2 py-0.5 rounded border ${
                            scenario.category === 'battle'
                              ? 'bg-blue-950/60 text-blue-300 border-blue-800/40'
                              : 'bg-red-950/60 text-red-300 border-red-800/40'
                          }`}
                        >
                          {scenario.category === 'battle' ? '전역 결전' : '1:1 병기 결투'}
                        </span>
                        <span className="text-[10px] font-mono text-slate-500">{scenario.era}</span>
                      </div>
                      <h4 className="text-xs font-bold text-slate-200 leading-snug line-clamp-2">
                        {scenario.title}
                      </h4>
                      <div className="text-[11px] font-mono text-slate-400 mt-1 truncate">
                        {scenario.primarySubject}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              /* Mode 2: Custom Prompt Creator */
              <div className="space-y-4 text-xs font-mono">
                <div>
                  <label className="block text-amber-400 font-bold mb-1.5 flex items-center gap-1.5">
                    <Swords className="w-3.5 h-3.5" />
                    <span>가상 시나리오 / 매치업 입력</span>
                  </label>
                  <textarea
                    rows={6}
                    value={customPrompt}
                    onChange={(e) => setCustomPrompt(e.target.value)}
                    placeholder="예: 1943년 쿠르스크 전투에서 독일군이 판터 전차 대신 4호 전차 개량형 1,000대를 집중 투입했다면 전황이 어떻게 달라졌을까?"
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-amber-500 leading-relaxed resize-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <div className="text-[11px] text-slate-400 font-bold">추천 질문 템플릿:</div>
                  <button
                    type="button"
                    onClick={() =>
                      setCustomPrompt(
                        '야마토급 전함과 미 해군 아이오와급 전함이 1944년 레이테만에서 25km 거리 함포 결투를 벌인다면 탄도학과 레이더 관제 측면에서 누가 승리하는가?'
                      )
                    }
                    className="w-full text-left p-2 rounded-lg bg-slate-900 border border-slate-800 text-[11px] text-slate-300 hover:text-amber-300 hover:border-amber-500/40 truncate"
                  >
                    🎯 야마토 vs 아이오와 전함 25km 포격전
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setCustomPrompt(
                        '독일 Me 262 제트전투기가 1944년 초 히틀러의 폭격기 개조 고집 없이 순수 요격기로 6개월 일찍 대량 실전 배치되었다면 연합군 주간 폭격은 중단되었을까?'
                      )
                    }
                    className="w-full text-left p-2 rounded-lg bg-slate-900 border border-slate-800 text-[11px] text-slate-300 hover:text-amber-300 hover:border-amber-500/40 truncate"
                  >
                    ⚡ Me 262 제트기 6개월 조기 전력화
                  </button>
                </div>

                <button
                  onClick={handleRunCustomAnalysis}
                  disabled={isLoading || !customPrompt.trim()}
                  className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-50 disabled:cursor-not-allowed text-slate-950 font-bold flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20 transition-all"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Gemini AI 전술 사관 분석 중...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      <span>시뮬레이션 실행 (AI 분석)</span>
                    </>
                  )}
                </button>
              </div>
            )}
          </div>

          {/* Right Main Analysis Screen (8 Cols) */}
          <div className="lg:col-span-8 p-6 space-y-6 overflow-y-auto max-h-[75vh]">
            {/* Custom Mode Error Notice */}
            {errorMessage && (
              <div className="p-4 rounded-xl bg-red-950/40 border border-red-800/60 text-xs text-red-300 flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <div className="leading-relaxed">{errorMessage}</div>
              </div>
            )}

            {/* Custom Loading State */}
            {isLoading && (
              <div className="py-20 flex flex-col items-center justify-center space-y-4 text-center">
                <div className="relative">
                  <div className="w-16 h-16 rounded-full border-4 border-slate-800 border-t-amber-400 animate-spin" />
                  <Bot className="w-6 h-6 text-amber-400 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                </div>
                <div className="space-y-1">
                  <div className="text-sm font-bold font-mono text-slate-200">
                    전술 데이터 및 탄도·보급 방정식 연산 중...
                  </div>
                  <div className="text-xs font-mono text-slate-500">
                    Google Gemini 2.5 Flash가 당시 역사적 상황을 교차 검증하고 있습니다.
                  </div>
                </div>
              </div>
            )}

            {/* Displaying Scenario Analysis (either customResult or currentPreset) */}
            {!isLoading && (
              <div className="space-y-6 animate-in fade-in duration-300">
                {/* Title & Premise Header */}
                <div className="border-b border-slate-800 pb-4">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="px-2.5 py-0.5 rounded-md bg-amber-500/10 text-amber-400 border border-amber-500/30 text-xs font-mono font-bold">
                      {isCustomMode && customResult ? '실시간 맞춤 분석 리포트' : currentPreset.subtitle}
                    </span>
                    <span className="text-xs font-mono text-slate-500">
                      {isCustomMode ? 'Custom Simulation' : currentPreset.era}
                    </span>
                  </div>

                  <h2 className="text-base sm:text-2xl font-bold font-cinzel text-slate-100 leading-snug">
                    {isCustomMode && customResult ? customPrompt : currentPreset.title}
                  </h2>

                  {!isCustomMode && (
                    <div className="mt-3 p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 text-xs text-slate-300 space-y-1.5">
                      <div>
                        <strong className="text-amber-400 font-mono mr-2">가상 전제:</strong>
                        <span>{currentPreset.whatIfPremise}</span>
                      </div>
                      <div className="text-slate-400 pt-1 border-t border-slate-800/60">
                        <strong className="text-slate-300 font-mono mr-2">역사적 실제 결과:</strong>
                        <span>{currentPreset.historicalOutcome}</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Score & Key Metrics Grid */}
                {(() => {
                  const analysis = isCustomMode && customResult ? customResult : currentPreset.aiSimulationResult;
                  return (
                    <>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* Tactical Shift */}
                        <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-xl space-y-1">
                          <div className="text-xs font-mono font-bold text-sky-400 flex items-center gap-1.5">
                            <Zap className="w-3.5 h-3.5" />
                            <span>단기 전술적 전황 변화</span>
                          </div>
                          <p className="text-xs text-slate-300 leading-relaxed">
                            {analysis.tacticalShift}
                          </p>
                        </div>

                        {/* Success Probability */}
                        <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-xl space-y-1">
                          <div className="text-xs font-mono font-bold text-amber-400 flex items-center gap-1.5">
                            <Flame className="w-3.5 h-3.5" />
                            <span>성공 및 우세 확률 평가</span>
                          </div>
                          <div className="text-sm font-bold font-mono text-amber-300 mt-1">
                            {analysis.probabilityOfSuccess}
                          </div>
                          <p className="text-[11px] text-slate-400 leading-relaxed">
                            {analysis.strategicImpact}
                          </p>
                        </div>
                      </div>

                      {/* Decisive Factors */}
                      <div className="bg-slate-900/60 border border-slate-800 p-4 rounded-xl space-y-2.5">
                        <div className="text-xs font-mono font-bold text-emerald-400 flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>전투 승패를 가를 핵심 고증 요인 (Decisive Factors)</span>
                        </div>
                        <div className="space-y-1.5">
                          {analysis.decisiveFactors.map((factor, idx) => (
                            <div
                              key={idx}
                              className="flex items-start gap-2 text-xs text-slate-300 bg-slate-950/60 p-2.5 rounded-lg border border-slate-800"
                            >
                              <span className="font-mono text-amber-400 font-bold">0{idx + 1}.</span>
                              <span className="leading-relaxed">{factor}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Detailed Analysis Narrative */}
                      <div className="military-panel rounded-2xl p-5 space-y-3">
                        <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                          <div className="text-xs font-mono font-bold text-amber-400 flex items-center gap-1.5">
                            <Bot className="w-4 h-4" />
                            <span>전략 분석관 종합 심층 평가 리포트</span>
                          </div>
                          <button
                            onClick={() => handleCopyAnalysis(analysis.detailedAnalysis)}
                            className="flex items-center gap-1 text-[11px] font-mono text-slate-400 hover:text-amber-300 bg-slate-900 px-2.5 py-1 rounded-lg border border-slate-800 transition-colors"
                          >
                            {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                            <span>{copied ? '복사됨' : '리포트 복사'}</span>
                          </button>
                        </div>

                        <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-sans whitespace-pre-line">
                          {analysis.detailedAnalysis}
                        </p>
                      </div>
                    </>
                  );
                })()}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
