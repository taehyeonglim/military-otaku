import React from 'react';
import { CountryCode } from '../../types/military';
import { COUNTRY_NAMES } from '../../data';

interface FlagBadgeProps {
  country: CountryCode;
  showName?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export const FlagBadge: React.FC<FlagBadgeProps> = ({
  country,
  showName = true,
  size = 'md',
}) => {
  const meta = COUNTRY_NAMES[country] || { name: country, korean: country, flag: '🏳️' };

  const sizeClasses = {
    sm: 'text-xs px-2 py-0.5 gap-1',
    md: 'text-sm px-2.5 py-1 gap-1.5',
    lg: 'text-base px-3.5 py-1.5 gap-2 font-medium',
  };

  const countryTheme: Record<CountryCode, string> = {
    USA: 'bg-blue-950/60 border-blue-700/50 text-blue-200',
    GER: 'bg-stone-900/80 border-stone-600/50 text-stone-200',
    URS: 'bg-red-950/60 border-red-700/50 text-red-200',
    GBR: 'bg-indigo-950/60 border-indigo-700/50 text-indigo-200',
    JPN: 'bg-amber-950/60 border-amber-700/50 text-amber-200',
  };

  return (
    <span
      className={`inline-flex items-center rounded-md border font-mono-code ${countryTheme[country] || 'bg-slate-800 border-slate-700 text-slate-200'} ${sizeClasses[size]}`}
      title={`${meta.korean} (${meta.name})`}
    >
      <span className="leading-none">{meta.flag}</span>
      {showName && <span>{meta.korean}</span>}
    </span>
  );
};
