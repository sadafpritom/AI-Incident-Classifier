import React from 'react';
import { ChartData } from '../types';

interface IncidentChartProps {
  data: ChartData[];
  isDark: boolean;
}

export default function IncidentChart({ data, isDark }: IncidentChartProps) {
  const total = data.reduce((sum, item) => sum + item.value, 0);
  
  // Calculate angles for pie chart
  let currentAngle = 0;
  const segments = data.map(item => {
    const percentage = total > 0 ? (item.value / total) * 100 : 0;
    const angle = total > 0 ? (item.value / total) * 360 : 0;
    const segment = {
      ...item,
      percentage,
      startAngle: currentAngle,
      endAngle: currentAngle + angle
    };
    currentAngle += angle;
    return segment;
  });

  const createArcPath = (centerX: number, centerY: number, radius: number, startAngle: number, endAngle: number) => {
    const start = polarToCartesian(centerX, centerY, radius, endAngle);
    const end = polarToCartesian(centerX, centerY, radius, startAngle);
    const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1";
    
    return [
      "M", centerX, centerY,
      "L", start.x, start.y,
      "A", radius, radius, 0, largeArcFlag, 0, end.x, end.y,
      "Z"
    ].join(" ");
  };

  const polarToCartesian = (centerX: number, centerY: number, radius: number, angleInDegrees: number) => {
    const angleInRadians = (angleInDegrees - 90) * Math.PI / 180.0;
    return {
      x: centerX + (radius * Math.cos(angleInRadians)),
      y: centerY + (radius * Math.sin(angleInRadians))
    };
  };

  if (total === 0) {
    return (
      <div className={`p-8 rounded-xl border ${isDark ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200'}`}>
        <h3 className={`text-lg font-semibold mb-4 ${isDark ? 'text-slate-200' : 'text-gray-800'}`}>
          Severity Distribution
        </h3>
        <div className="flex items-center justify-center h-64">
          <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-gray-500'}`}>
            No incidents to display
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={`p-6 rounded-xl border ${isDark ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200'}`}>
      <h3 className={`text-lg font-semibold mb-6 ${isDark ? 'text-slate-200' : 'text-gray-800'}`}>
        Severity Distribution
      </h3>
      
      <div className="flex flex-col lg:flex-row items-center justify-between">
        {/* Pie Chart */}
        <div className="relative">
          <svg width="200" height="200" className="transform transition-all duration-300 ease-in-out">
            {segments.map((segment, index) => (
              <path
                key={segment.name}
                d={createArcPath(100, 100, 80, segment.startAngle, segment.endAngle)}
                fill={segment.color}
                stroke={isDark ? '#1e293b' : '#ffffff'}
                strokeWidth="2"
                className="transition-all duration-300 ease-in-out hover:opacity-80 cursor-pointer"
                style={{
                  filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))'
                }}
              />
            ))}
            <circle
              cx="100"
              cy="100"
              r="40"
              fill={isDark ? '#1e293b' : '#ffffff'}
              stroke={isDark ? '#475569' : '#e5e7eb'}
              strokeWidth="2"
            />
            <text
              x="100"
              y="95"
              textAnchor="middle"
              className={`text-sm font-semibold ${isDark ? 'fill-slate-200' : 'fill-gray-800'}`}
            >
              Total
            </text>
            <text
              x="100"
              y="115"
              textAnchor="middle"
              className={`text-2xl font-bold ${isDark ? 'fill-slate-200' : 'fill-gray-800'}`}
            >
              {total}
            </text>
          </svg>
        </div>

        {/* Legend */}
        <div className="space-y-3 mt-6 lg:mt-0 lg:ml-8">
          {segments.map((segment) => (
            <div key={segment.name} className="flex items-center space-x-3">
              <div
                className="w-4 h-4 rounded-full flex-shrink-0"
                style={{ backgroundColor: segment.color }}
              />
              <div className="flex-1">
                <div className={`text-sm font-medium ${isDark ? 'text-slate-200' : 'text-gray-800'}`}>
                  {segment.name}
                </div>
                <div className={`text-xs ${isDark ? 'text-slate-400' : 'text-gray-500'}`}>
                  {segment.value} incidents ({segment.percentage.toFixed(1)}%)
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}