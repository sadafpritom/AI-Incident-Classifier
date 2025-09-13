import React from 'react';
import { Clock, Shield, AlertTriangle, AlertCircle, Info, CheckCircle } from 'lucide-react';
import { IncidentReport } from '../types';
import Tooltip from './Tooltip';

interface IncidentTimelineProps {
  incidents: IncidentReport[];
  isDark: boolean;
}

export default function IncidentTimeline({ incidents, isDark }: IncidentTimelineProps) {
  // Sort incidents by timestamp (newest first)
  const sortedIncidents = [...incidents].sort((a, b) => 
    new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  );

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'Critical': return AlertTriangle;
      case 'High': return AlertCircle;
      case 'Medium': return Info;
      case 'Low': return CheckCircle;
      default: return Info;
    }
  };

  const getSeverityColors = (severity: string) => {
    switch (severity) {
      case 'Critical':
        return {
          bg: isDark ? 'bg-red-900/20' : 'bg-red-50',
          border: 'border-red-500',
          text: isDark ? 'text-red-400' : 'text-red-600',
          icon: 'text-red-500'
        };
      case 'High':
        return {
          bg: isDark ? 'bg-orange-900/20' : 'bg-orange-50',
          border: 'border-orange-500',
          text: isDark ? 'text-orange-400' : 'text-orange-600',
          icon: 'text-orange-500'
        };
      case 'Medium':
        return {
          bg: isDark ? 'bg-yellow-900/20' : 'bg-yellow-50',
          border: 'border-yellow-500',
          text: isDark ? 'text-yellow-400' : 'text-yellow-600',
          icon: 'text-yellow-500'
        };
      case 'Low':
        return {
          bg: isDark ? 'bg-green-900/20' : 'bg-green-50',
          border: 'border-green-500',
          text: isDark ? 'text-green-400' : 'text-green-600',
          icon: 'text-green-500'
        };
      default:
        return {
          bg: isDark ? 'bg-gray-900/20' : 'bg-gray-50',
          border: 'border-gray-500',
          text: isDark ? 'text-gray-400' : 'text-gray-600',
          icon: 'text-gray-500'
        };
    }
  };

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    
    if (diff < 60000) return 'Just now';
    if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
    if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`;
    return `${Math.floor(diff / 86400000)}d ago`;
  };

  if (incidents.length === 0) {
    return (
      <div className={`p-8 rounded-xl border ${isDark ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200'}`}>
        <h3 className={`text-lg font-semibold mb-4 ${isDark ? 'text-slate-200' : 'text-gray-800'}`}>
          Recent Incidents Timeline
        </h3>
        <div className="flex items-center justify-center h-32">
          <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-gray-500'}`}>
            No incidents to display
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={`p-6 rounded-xl border ${isDark ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200'}`}>
      <div className="flex items-center mb-6">
        <Clock className={`w-5 h-5 mr-2 ${isDark ? 'text-slate-400' : 'text-gray-600'}`} />
        <h3 className={`text-lg font-semibold ${isDark ? 'text-slate-200' : 'text-gray-800'}`}>
          Recent Incidents Timeline
        </h3>
      </div>
      
      <div className="space-y-4 max-h-96 overflow-y-auto">
        {sortedIncidents.map((incident, index) => {
          const Icon = getSeverityIcon(incident.severity);
          const colors = getSeverityColors(incident.severity);
          
          return (
            <div
              key={incident.id}
              className={`
                relative pl-8 pb-4 transition-all duration-300 ease-in-out
                ${index !== sortedIncidents.length - 1 ? 'border-l-2 border-gray-300' : ''}
                ${isDark && index !== sortedIncidents.length - 1 ? 'border-l-slate-600' : ''}
              `}
            >
              {/* Timeline dot */}
              <div 
                className={`
                  absolute left-0 top-2 w-4 h-4 rounded-full border-2 transform -translate-x-1/2
                  ${colors.bg} ${colors.border}
                `}
              >
                <div className={`w-2 h-2 rounded-full ${colors.icon.replace('text-', 'bg-')} m-0.5`} />
              </div>
              
              {/* Incident card */}
              <div 
                className={`
                  p-4 rounded-lg border-l-4 transition-all duration-300 ease-in-out
                  hover:scale-[1.02] cursor-pointer
                  ${colors.bg} ${colors.border}
                  ${isDark ? 'shadow-slate-900/10' : 'shadow-gray-200'}
                `}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <Icon className={`w-4 h-4 ${colors.icon}`} />
                      <span className={`text-sm font-medium ${colors.text}`}>
                        {incident.severity}
                      </span>
                      <span className={`text-xs ${isDark ? 'text-slate-500' : 'text-gray-500'}`}>
                        {formatTimestamp(incident.timestamp)}
                      </span>
                    </div>
                    
                    <h4 className={`font-semibold mb-1 ${isDark ? 'text-slate-200' : 'text-gray-800'}`}>
                      {incident.title}
                    </h4>
                    
                    <p className={`text-sm mb-2 ${isDark ? 'text-slate-400' : 'text-gray-600'}`}>
                      {incident.description}
                    </p>
                    
                    <div className="flex items-center space-x-4 text-xs">
                      <span className={`${isDark ? 'text-slate-500' : 'text-gray-500'}`}>
                        Source: {incident.source}
                      </span>
                      {incident.metadata?.ip && (
                        <span className={`${isDark ? 'text-slate-500' : 'text-gray-500'}`}>
                          IP: {incident.metadata.ip}
                        </span>
                      )}
                      <Tooltip content={`Confidence: ${incident.classification.confidence}% - ${incident.classification.reasoning}`}>
                        <div className="flex items-center space-x-1">
                          <Shield className={`w-3 h-3 ${isDark ? 'text-slate-400' : 'text-gray-400'}`} />
                          <span className={`${isDark ? 'text-slate-400' : 'text-gray-400'}`}>
                            {incident.classification.confidence}%
                          </span>
                        </div>
                      </Tooltip>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}