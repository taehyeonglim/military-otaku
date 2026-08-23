import React, { useState } from 'react';
import { Weapon } from '../../types/military';
import { Plane, ShieldAlert, Anchor, Crosshair, Sparkles, Maximize2 } from 'lucide-react';
import { COUNTRY_NAMES } from '../../data';

interface WeaponVisualProps {
  weapon: Weapon;
  className?: string;
  showOverlay?: boolean;
  aspectRatio?: 'video' | 'square' | 'wide';
  onZoom?: (weapon: Weapon) => void;
}

export const WeaponVisual: React.FC<WeaponVisualProps> = ({
  weapon,
  className = '',
  showOverlay = true,
  aspectRatio = 'video',
  onZoom,
}) => {
  const [imgError, setImgError] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);
  const imageSrc = `./assets/weapons/${weapon.id}.jpg`;
  const meta = COUNTRY_NAMES[weapon.country];

  const aspectClasses = {
    video: 'aspect-[16/9]',
    square: 'aspect-square',
    wide: 'aspect-[21/9]',
  };

  const domainIcons = {
    land: <ShieldAlert className="w-4 h-4 text-amber-400" />,
    sea: <Anchor className="w-4 h-4 text-cyan-400" />,
    air: <Plane className="w-4 h-4 text-sky-400" />,
  };

  const domainColors = {
    land: 'from-amber-950/40 to-stone-900',
    sea: 'from-blue-950/50 to-slate-950',
    air: 'from-sky-950/40 to-slate-950',
  };

  return (
    <div
      className={`relative overflow-hidden rounded-xl bg-slate-950 border border-slate-800/80 group select-none ${aspectClasses[aspectRatio]} ${className}`}
    >
      {/* Loading Skeleton Shimmer */}
      {!imgLoaded && !imgError && (
        <div className="absolute inset-0 bg-slate-900 overflow-hidden flex items-center justify-center">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-slate-800/40 to-transparent animate-shimmer" />
          <Crosshair className="w-8 h-8 text-slate-700 animate-spin" style={{ animationDuration: '6s' }} />
        </div>
      )}

      {!imgError ? (
        <img
          src={imageSrc}
          alt={`${weapon.koreanName} (${weapon.name})`}
          loading="lazy"
          decoding="async"
          onLoad={() => setImgLoaded(true)}
          onError={() => setImgError(true)}
          className={`w-full h-full object-cover object-center transition-all duration-700 group-hover:scale-105 ${
            imgLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ) : (
        /* Tactical Blueprint SVG Fallback */
        <div
          className={`w-full h-full relative flex flex-col justify-between p-4 bg-gradient-to-br ${domainColors[weapon.domain]} overflow-hidden`}
        >
          {/* Blueprint Grid Pattern */}
          <div
            className="absolute inset-0 opacity-15 pointer-events-none"
            style={{
              backgroundImage: `linear-gradient(to right, #38bdf8 1px, transparent 1px), linear-gradient(to bottom, #38bdf8 1px, transparent 1px)`,
              backgroundSize: '24px 24px',
            }}
          />

          {/* Tactical Crosshair Background */}
          <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
            <Crosshair className="w-64 h-64 text-sky-300 animate-pulse" />
          </div>

          {/* Top Info Bar */}
          <div className="relative z-10 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="p-1.5 rounded-lg bg-slate-800/80 border border-slate-700">
                {domainIcons[weapon.domain]}
              </span>
              <div>
                <div className="text-[10px] font-mono tracking-widest text-sky-400 uppercase">
                  CLASSIFIED BLUEPRINT // {weapon.category}
                </div>
                <div className="text-xs font-semibold text-slate-200">
                  {meta?.flag} {meta?.korean} • {weapon.period}
                </div>
              </div>
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-sky-950/80 text-sky-300 border border-sky-800/50">
              SPEC: {weapon.spec.caliber || weapon.spec.speed}
            </span>
          </div>

          {/* Center Graphic Title */}
          <div className="relative z-10 text-center my-auto py-2">
            <div className="text-2xl sm:text-3xl font-extrabold tracking-wider text-slate-100 font-cinzel drop-shadow-md">
              {weapon.koreanName}
            </div>
            <div className="text-xs sm:text-sm font-mono text-slate-400 mt-1">
              {weapon.name}
            </div>
            {weapon.nickname && (
              <div className="text-xs text-amber-400/90 italic mt-0.5">
                "{weapon.nickname}"
              </div>
            )}
          </div>

          {/* Bottom HUD Specs */}
          <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-slate-400 border-t border-slate-800/80 pt-2">
            <div>생산량: <span className="text-slate-200 font-medium">{weapon.spec.productionCount}</span></div>
            <div>최고속도: <span className="text-slate-200 font-medium">{weapon.spec.speed}</span></div>
            <div>전투중량: <span className="text-slate-200 font-medium">{weapon.spec.weight}</span></div>
          </div>
        </div>
      )}

      {/* Aesthetic Vignette & Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-black/30 pointer-events-none" />

      {/* Floating Badges Overlay */}
      {showOverlay && (
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
          <div className="flex items-center gap-1.5">
            <span className="px-2 py-0.5 rounded-md bg-black/70 backdrop-blur-md text-[11px] font-mono text-amber-300 border border-amber-500/30 flex items-center gap-1 shadow-sm">
              <Sparkles className="w-3 h-3 text-amber-400" />
              {weapon.category.split(' ')[0]}
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="px-2 py-0.5 rounded-md bg-black/70 backdrop-blur-md text-[11px] font-mono text-slate-200 border border-slate-700/60 shadow-sm">
              {weapon.period}
            </span>
            {onZoom && !imgError && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onZoom(weapon);
                }}
                className="p-1 rounded-md bg-black/70 backdrop-blur-md text-slate-300 hover:text-amber-300 border border-slate-700/60 pointer-events-auto transition-colors"
                title="이미지 원본 확대"
              >
                <Maximize2 className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
