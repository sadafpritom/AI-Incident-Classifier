import React from 'react';
import { AlertTriangle, AlertCircle, Info, CheckCircle } from 'lucide-react';
import { SeverityStats } from '../types';
import Tooltip from './Tooltip';

interface SeverityCardsProps {
  stats: SeverityStats;
  isDark: boolean;
}

export default function SeverityCards({ stats, isDark }: SeverityCardsProps) {
  const cards = [
    {
      severity: 'Critical',
      count: stats.Critical,
      icon: AlertTriangle,
      color: 'red',
      bgColor: isDark ? 'bg-red-900/20' : 'bg-red-50',
      borderColor: 'border-red-500',
      textColor: isDark ? 'text-red-400' : 'text-red-600',
      iconColor: 'text-red-500',
      description: 'Immediate action required - potential system compromise or data breach'
    },
    {
      severity: 'High',
      count: stats.High,
      icon: AlertCircle,
      color: 'orange',
      bgColor: isDark ? 'bg-orange-900/20' : 'bg-orange-50',
      borderColor: 'border-orange-500',
      textColor: isDark ? 'text-orange-400' : 'text-orange-600',
      iconColor: 'text-orange-500',
      description: 'Urgent attention needed - suspicious activities detected'
    },
    {
      severity: 'Medium',
      count: stats.Medium,
      icon: Info,
      color: 'yellow',
      bgColor: isDark ? 'bg-yellow-900/20' : 'bg-yellow-50',
      borderColor: 'border-yellow-500',
      textColor: isDark ? 'text-yellow-400' : 'text-yellow-600',
      iconColor: 'text-yellow-500',
      description: 'Investigation required - policy violations or system warnings'
    },
    {
      severity: 'Low',
      count: stats.Low,
      icon: CheckCircle,
      color: 'green',
      bgColor: isDark ? 'bg-green-900/20' : 'bg-green-50',
      borderColor: 'border-green-500',
      textColor: isDark ? 'text-green-400' : 'text-green-600',
      iconColor: 'text-green-500',
      description: 'Routine events - minimal security impact'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {cards.map((card) => {
        const Icon = card.icon;
        const percentage = stats.total > 0 ? Math.round((card.count / stats.total) * 100) : 0;
        
        return (
          <Tooltip key={card.severity} content={card.description}>
            <div
              className={`
                p-6 rounded-xl border-l-4 transition-all duration-300 ease-in-out
                hover:scale-105 hover:shadow-lg cursor-pointer
                ${card.bgColor} ${card.borderColor}
                ${isDark ? 'shadow-slate-900/10' : 'shadow-gray-200'}
              `}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className={`text-sm font-medium ${isDark ? 'text-slate-400' : 'text-gray-600'}`}>
                    {card.severity}
                  </p>
                  <p className={`text-2xl font-bold ${card.textColor} mt-1`}>
                    {card.count}
                  </p>
                  <p className={`text-xs ${isDark ? 'text-slate-500' : 'text-gray-500'} mt-1`}>
                    {percentage}% of total
                  </p>
                </div>
                <div className={`p-3 rounded-lg ${isDark ? 'bg-slate-800' : 'bg-white'} shadow-sm`}>
                  <Icon className={`w-6 h-6 ${card.iconColor}`} />
                </div>
              </div>
              
              {/* Progress bar */}
              <div className={`mt-4 w-full bg-gray-200 rounded-full h-2 ${isDark ? 'bg-slate-700' : ''}`}>
                <div
                  className={`h-2 rounded-full transition-all duration-1000 ease-out ${
                    card.color === 'red' ? 'bg-red-500' :
                    card.color === 'orange' ? 'bg-orange-500' :
                    card.color === 'yellow' ? 'bg-yellow-500' :
                    'bg-green-500'
                  }`}
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>
          </Tooltip>
        );
      })}
    </div>
  );
}