import React, { useEffect } from 'react';
import { Weapon } from '../../types/military';
import { FlagBadge } from './FlagBadge';
import { X, Download, Sparkles } from 'lucide-react';

interface ImageLightboxModalProps {
  weapon: Weapon | null;
  onClose: () => void;
}

export const ImageLightboxModal: React.FC<ImageLightboxModalProps> = ({
  weapon,
  onClose,
}) => {
  useEffect(() => {
    if (!weapon) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [weapon, onClose]);

  if (!weapon) return null;

  const imageSrc = `./assets/weapons/${weapon.id}.jpg`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/90 backdrop-blur-lg animate-in fade-in duration-200 select-none"
      onClick={onClose}
    >
      <div
        className="relative max-w-5xl w-full flex flex-col bg-slate-950/90 border border-slate-700/80 rounded-2xl overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="flex items-center justify-between px-5 py-3 border-b border-slate-800 bg-slate-900/90">
          <div className="flex items-center gap-3">
            <FlagBadge country={weapon.country} size="md" />
            <div>
              <h3 className="text-sm sm:text-base font-bold text-slate-100">
                {weapon.koreanName}
              </h3>
              <p className="text-[11px] font-mono text-slate-400">{weapon.name}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={imageSrc}
              download={`${weapon.id}.jpg`}
              className="p-2 rounded-lg bg-slate-800 text-slate-300 hover:text-amber-300 hover:bg-slate-700 transition-colors"
              title="이미지 다운로드"
            >
              <Download className="w-4 h-4" />
            </a>
            <button
              onClick={onClose}
              className="p-2 rounded-lg bg-slate-800 text-slate-400 hover:text-slate-100 hover:bg-slate-700 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Large Image Box */}
        <div className="relative bg-black flex items-center justify-center min-h-[300px] max-h-[75vh] overflow-hidden">
          <img
            src={imageSrc}
            alt={weapon.name}
            className="max-w-full max-h-[75vh] object-contain"
          />
        </div>

        {/* Bottom Caption & Prompt Bar */}
        <div className="p-4 bg-slate-900/90 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <p className="text-slate-300 leading-relaxed max-w-2xl">
            {weapon.summary}
          </p>
          <div className="flex items-center gap-1.5 text-[11px] font-mono text-amber-400 bg-black/40 px-3 py-1.5 rounded-lg border border-slate-800 shrink-0">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Gemini AI High-Res Visual</span>
          </div>
        </div>
      </div>
    </div>
  );
};
