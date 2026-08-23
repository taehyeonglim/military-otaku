import React from 'react';
import { WeaponRadarScores } from '../../types/military';

interface SeriesItem {
  name: string;
  scores: WeaponRadarScores;
  color: string;
  fillColor: string;
}

interface RadarChartProps {
  series: SeriesItem[];
  size?: number;
  showLegend?: boolean;
  showValues?: boolean;
}

const AXES: { key: keyof WeaponRadarScores; label: string; shortLabel: string }[] = [
  { key: 'firepower', label: '화력 (Firepower)', shortLabel: '화력' },
  { key: 'mobility', label: '기동성 (Mobility)', shortLabel: '기동성' },
  { key: 'armorProtection', label: '방호력 (Armor)', shortLabel: '방호력' },
  { key: 'productionCost', label: '양산성 (Production)', shortLabel: '양산성' },
  { key: 'operationalImpact', label: '전황 영향도 (Impact)', shortLabel: '영향력' },
];

export const RadarChart: React.FC<RadarChartProps> = ({
  series,
  size = 280,
  showLegend = false,
  showValues = true,
}) => {
  const center = size / 2;
  const radius = (size - 76) / 2;
  const levels = [2, 4, 6, 8, 10];
  const angleSlice = (Math.PI * 2) / AXES.length;

  const getCoordinates = (value: number, index: number) => {
    const angle = index * angleSlice - Math.PI / 2;
    const r = (value / 10) * radius;
    const x = center + r * Math.cos(angle);
    const y = center + r * Math.sin(angle);
    return { x, y };
  };

  return (
    <div className="flex flex-col items-center">
      <svg width={size} height={size} className="overflow-visible select-none drop-shadow-md">
        <defs>
          <filter id="radar-glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Background Grid Circles / Polygons */}
        {levels.map((level) => {
          const points = AXES.map((_, i) => {
            const { x, y } = getCoordinates(level, i);
            return `${x},${y}`;
          }).join(' ');

          return (
            <g key={level}>
              <polygon
                points={points}
                fill="none"
                stroke={level === 10 ? 'rgba(148, 163, 184, 0.3)' : 'rgba(148, 163, 184, 0.12)'}
                strokeWidth={level === 10 ? '1.5' : '1'}
                strokeDasharray={level === 10 ? 'none' : '2,2'}
              />
              {/* Level value indicators */}
              <text
                x={center + 4}
                y={center - (level / 10) * radius + 4}
                className="text-[9px] font-mono fill-slate-500 font-bold"
              >
                {level}
              </text>
            </g>
          );
        })}

        {/* Axis Lines */}
        {AXES.map((_, i) => {
          const { x, y } = getCoordinates(10, i);
          return (
            <line
              key={i}
              x1={center}
              y1={center}
              x2={x}
              y2={y}
              stroke="rgba(148, 163, 184, 0.22)"
              strokeWidth="1"
            />
          );
        })}

        {/* Series Polygons */}
        {series.map((item, sIndex) => {
          const points = AXES.map((axis, i) => {
            const val = item.scores[axis.key];
            const { x, y } = getCoordinates(val, i);
            return `${x},${y}`;
          }).join(' ');

          return (
            <g key={sIndex}>
              <polygon
                points={points}
                fill={item.fillColor}
                stroke={item.color}
                strokeWidth="2.5"
                strokeLinejoin="round"
                filter="url(#radar-glow)"
                className="transition-all duration-300"
              />
              {AXES.map((axis, i) => {
                const val = item.scores[axis.key];
                const { x, y } = getCoordinates(val, i);
                return (
                  <circle
                    key={i}
                    cx={x}
                    cy={y}
                    r="4.5"
                    fill={item.color}
                    stroke="#0b0f14"
                    strokeWidth="2"
                    className="shadow-sm"
                  />
                );
              })}
            </g>
          );
        })}

        {/* Axis Labels and Values */}
        {AXES.map((axis, i) => {
          const angle = i * angleSlice - Math.PI / 2;
          const labelRadius = radius + 22;
          const x = center + labelRadius * Math.cos(angle);
          const y = center + labelRadius * Math.sin(angle);

          let textAnchor: 'start' | 'middle' | 'end' = 'middle';
          if (Math.cos(angle) > 0.3) textAnchor = 'start';
          if (Math.cos(angle) < -0.3) textAnchor = 'end';

          const primaryScore = series[0]?.scores[axis.key];

          return (
            <g key={axis.key}>
              <text
                x={x}
                y={y + (showValues && series.length === 1 ? -2 : 4)}
                textAnchor={textAnchor}
                className="text-[11px] font-bold fill-slate-200 tracking-tight"
              >
                {axis.shortLabel}
              </text>
              {showValues && series.length === 1 && (
                <text
                  x={x}
                  y={y + 11}
                  textAnchor={textAnchor}
                  className="text-[10px] font-mono font-extrabold fill-amber-400"
                >
                  {primaryScore}
                </text>
              )}
            </g>
          );
        })}
      </svg>

      {/* Legend for multi-series */}
      {showLegend && (
        <div className="flex flex-wrap gap-3 mt-3 justify-center text-xs font-mono">
          {series.map((s, idx) => (
            <div key={idx} className="flex items-center gap-1.5 bg-slate-900/90 px-3 py-1.5 rounded-xl border border-slate-700/80 shadow-md">
              <span
                className="w-3 h-3 rounded-full shadow-sm"
                style={{ backgroundColor: s.color }}
              />
              <span className="text-slate-100 font-bold">{s.name}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
