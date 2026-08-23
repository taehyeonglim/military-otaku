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
}

const AXES: { key: keyof WeaponRadarScores; label: string }[] = [
  { key: 'firepower', label: '화력 (Firepower)' },
  { key: 'mobility', label: '기동성 (Mobility)' },
  { key: 'armorProtection', label: '방호력 (Armor)' },
  { key: 'productionCost', label: '양산성 (Production)' },
  { key: 'operationalImpact', label: '전황 영향도 (Impact)' },
];

export const RadarChart: React.FC<RadarChartProps> = ({
  series,
  size = 280,
  showLegend = false,
}) => {
  const center = size / 2;
  const radius = (size - 70) / 2;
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
      <svg width={size} height={size} className="overflow-visible select-none">
        {/* Background Grid Circles / Polygons */}
        {levels.map((level) => {
          const points = AXES.map((_, i) => {
            const { x, y } = getCoordinates(level, i);
            return `${x},${y}`;
          }).join(' ');

          return (
            <polygon
              key={level}
              points={points}
              fill="none"
              stroke="rgba(148, 163, 184, 0.15)"
              strokeWidth="1"
              strokeDasharray={level === 10 ? 'none' : '2,2'}
            />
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
              stroke="rgba(148, 163, 184, 0.25)"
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
                    r="4"
                    fill={item.color}
                    stroke="#0b0f14"
                    strokeWidth="1.5"
                  />
                );
              })}
            </g>
          );
        })}

        {/* Axis Labels */}
        {AXES.map((axis, i) => {
          const angle = i * angleSlice - Math.PI / 2;
          const labelRadius = radius + 22;
          const x = center + labelRadius * Math.cos(angle);
          const y = center + labelRadius * Math.sin(angle);

          let textAnchor: 'start' | 'middle' | 'end' = 'middle';
          if (Math.cos(angle) > 0.3) textAnchor = 'start';
          if (Math.cos(angle) < -0.3) textAnchor = 'end';

          return (
            <text
              key={axis.key}
              x={x}
              y={y + 4}
              textAnchor={textAnchor}
              className="text-[11px] font-medium fill-slate-300 tracking-tight"
            >
              {axis.label}
            </text>
          );
        })}
      </svg>

      {/* Optional Legend */}
      {showLegend && (
        <div className="flex flex-wrap gap-4 mt-3 justify-center text-xs">
          {series.map((s, idx) => (
            <div key={idx} className="flex items-center gap-1.5">
              <span
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: s.color }}
              />
              <span className="text-slate-300 font-medium">{s.name}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
