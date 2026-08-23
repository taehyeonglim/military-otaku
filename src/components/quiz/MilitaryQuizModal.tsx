import React, { useState, useEffect } from 'react';
import {
  QUIZ_QUESTIONS,
  MILITARY_RANKS,
  getWeaponById,
} from '../../data';
import { Weapon } from '../../types/military';
import {
  X,
  Award,
  CheckCircle,
  XCircle,
  RotateCcw,
  ArrowRight,
  ExternalLink,
} from 'lucide-react';
import { soundEngine } from '../../utils/sound';

interface MilitaryQuizModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectWeapon?: (weapon: Weapon) => void;
}

export const MilitaryQuizModal: React.FC<MilitaryQuizModalProps> = ({
  isOpen,
  onClose,
  onSelectWeapon,
}) => {
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all');
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [isFinished, setIsFinished] = useState<boolean>(false);

  // Filter questions based on difficulty
  const questions = QUIZ_QUESTIONS.filter((q) =>
    selectedDifficulty === 'all' ? true : q.difficulty === selectedDifficulty
  );

  const currentQ = questions[currentIndex] || questions[0];

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleResetQuiz = (difficulty: string = selectedDifficulty) => {
    setSelectedDifficulty(difficulty);
    setCurrentIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setIsFinished(false);
    soundEngine.playClick();
  };

  const handleSelectOption = (idx: number) => {
    if (isAnswered) return;
    setSelectedOption(idx);
    setIsAnswered(true);

    const isCorrect = idx === currentQ.correctIndex;
    if (isCorrect) {
      setScore((prev) => prev + 1);
      soundEngine.playVictoryFanfare();
    } else {
      soundEngine.playTacticalBlip(300, 0.15);
    }
  };

  const handleNextQuestion = () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
      soundEngine.playClick();
    } else {
      setIsFinished(true);
      soundEngine.playVictoryFanfare();
    }
  };

  // Determine user rank based on percentage
  const percentage = questions.length > 0 ? Math.round((score / questions.length) * 100) : 0;
  const userRank =
    MILITARY_RANKS.slice()
      .reverse()
      .find((r) => percentage >= r.minScore) || MILITARY_RANKS[0];

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl bg-slate-950 border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden my-auto text-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900/95 sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center shadow-lg shadow-amber-500/20 text-slate-950">
              <Award className="w-5 h-5 stroke-[2.5]" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold font-cinzel text-slate-100 flex items-center gap-2">
                WWII 밀리터리 고증 퀴즈 & 계급 인증
              </h2>
              <div className="text-xs text-slate-400 font-mono">
                총 {questions.length}문항 • 실전 지식 평가
              </div>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800/80 text-slate-400 hover:text-slate-100 hover:bg-slate-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Difficulty Filter Bar */}
        {!isFinished && (
          <div className="flex items-center justify-between px-6 py-3 bg-slate-900/60 border-b border-slate-800 text-xs font-mono">
            <div className="flex items-center gap-1.5">
              <span className="text-slate-400 mr-1">난이도:</span>
              <button
                onClick={() => handleResetQuiz('all')}
                className={`px-2.5 py-1 rounded-lg ${
                  selectedDifficulty === 'all'
                    ? 'bg-amber-500 text-slate-950 font-bold'
                    : 'bg-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                전체
              </button>
              <button
                onClick={() => handleResetQuiz('recruit')}
                className={`px-2.5 py-1 rounded-lg ${
                  selectedDifficulty === 'recruit'
                    ? 'bg-amber-500 text-slate-950 font-bold'
                    : 'bg-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                신병
              </button>
              <button
                onClick={() => handleResetQuiz('officer')}
                className={`px-2.5 py-1 rounded-lg ${
                  selectedDifficulty === 'officer'
                    ? 'bg-amber-500 text-slate-950 font-bold'
                    : 'bg-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                사관
              </button>
              <button
                onClick={() => handleResetQuiz('commander')}
                className={`px-2.5 py-1 rounded-lg ${
                  selectedDifficulty === 'commander'
                    ? 'bg-amber-500 text-slate-950 font-bold'
                    : 'bg-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                사령관
              </button>
            </div>

            <div className="text-amber-400 font-bold">
              진행: {currentIndex + 1} / {questions.length} (정답 {score}개)
            </div>
          </div>
        )}

        {/* Modal Body */}
        <div className="p-6 space-y-6">
          {!isFinished ? (
            <>
              {/* Question Box */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-slate-400 px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800">
                    Question {currentIndex + 1}
                  </span>
                  <span className="text-xs font-mono text-amber-400 font-bold uppercase">
                    [{currentQ.difficulty.toUpperCase()} TIER]
                  </span>
                </div>

                <h3 className="text-base sm:text-lg font-bold text-slate-100 leading-relaxed">
                  {currentQ.question}
                </h3>

                {/* Options List */}
                <div className="space-y-2.5 pt-2">
                  {currentQ.options.map((option, idx) => {
                    const isPicked = selectedOption === idx;
                    const isCorrect = idx === currentQ.correctIndex;

                    let btnStyle =
                      'bg-slate-900/80 border-slate-800 text-slate-200 hover:bg-slate-850 hover:border-slate-700';

                    if (isAnswered) {
                      if (isCorrect) {
                        btnStyle = 'bg-emerald-950/60 border-emerald-500 text-emerald-200 font-bold';
                      } else if (isPicked) {
                        btnStyle = 'bg-red-950/60 border-red-500 text-red-200 font-bold';
                      } else {
                        btnStyle = 'bg-slate-900/40 border-slate-800 text-slate-500 opacity-60';
                      }
                    }

                    return (
                      <button
                        key={idx}
                        onClick={() => handleSelectOption(idx)}
                        disabled={isAnswered}
                        className={`w-full text-left p-3.5 rounded-xl border text-xs sm:text-sm transition-all flex items-center justify-between ${btnStyle}`}
                      >
                        <div className="flex items-center gap-3">
                          <span className="w-6 h-6 rounded-lg bg-slate-800 flex items-center justify-center font-mono text-xs font-bold text-slate-300">
                            {idx + 1}
                          </span>
                          <span>{option}</span>
                        </div>

                        {isAnswered && isCorrect && (
                          <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" />
                        )}
                        {isAnswered && isPicked && !isCorrect && (
                          <XCircle className="w-5 h-5 text-red-400 shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Answer Explanation & Next Button */}
              {isAnswered && (
                <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-3 animate-in fade-in duration-200">
                  <div className="text-xs text-slate-300 leading-relaxed">
                    <strong className="text-amber-400 font-mono block mb-1">고증 해설:</strong>
                    {currentQ.explanation}
                  </div>

                  {currentQ.weaponId && onSelectWeapon && (
                    <div className="pt-2 border-t border-slate-800">
                      {(() => {
                        const weapon = getWeaponById(currentQ.weaponId);
                        if (!weapon) return null;
                        return (
                          <button
                            onClick={() => {
                              onSelectWeapon(weapon);
                              soundEngine.playSonarPing();
                            }}
                            className="text-xs font-mono text-sky-400 hover:text-sky-300 flex items-center gap-1 underline"
                          >
                            <span>관련 결전병기: {weapon.koreanName} 상세 도감 열기</span>
                            <ExternalLink className="w-3 h-3" />
                          </button>
                        );
                      })()}
                    </div>
                  )}

                  <button
                    onClick={handleNextQuestion}
                    className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold font-mono text-xs flex items-center justify-center gap-1.5 shadow-md shadow-amber-500/20 transition-all mt-2"
                  >
                    <span>{currentIndex + 1 < questions.length ? '다음 문항으로' : '최종 계급 확인하기'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </>
          ) : (
            /* Results Screen */
            <div className="py-6 text-center space-y-6 animate-in zoom-in-95 duration-300">
              <div className="inline-block text-5xl sm:text-6xl p-4 bg-slate-900 border border-amber-500/40 rounded-3xl shadow-2xl shadow-amber-500/10">
                {userRank.badge}
              </div>

              <div className="space-y-1">
                <div className="text-xs font-mono text-amber-400 font-bold uppercase tracking-widest">
                  EVALUATION RESULT
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold font-cinzel text-slate-100">
                  {userRank.koreanTitle}
                </h3>
                <div className="text-xs font-mono text-slate-400">{userRank.title}</div>
              </div>

              <div className="max-w-md mx-auto p-4 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-300 leading-relaxed">
                {userRank.description}
              </div>

              <div className="flex justify-center items-center gap-6 font-mono text-sm">
                <div className="text-slate-400">
                  총 점수: <span className="text-amber-400 font-bold text-lg">{percentage}점</span>
                </div>
                <div className="text-slate-400">
                  정답 수: <span className="text-emerald-400 font-bold text-lg">{score}</span> / {questions.length}
                </div>
              </div>

              <div className="pt-4 flex gap-3 max-w-sm mx-auto">
                <button
                  onClick={() => handleResetQuiz()}
                  className="flex-1 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-mono font-bold text-xs flex items-center justify-center gap-1.5 shadow-lg transition-all"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>다시 도전하기</span>
                </button>
                <button
                  onClick={onClose}
                  className="px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-mono text-xs transition-colors"
                >
                  닫기
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
