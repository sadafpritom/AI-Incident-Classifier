import React, { useState, useMemo, useEffect } from 'react';
import { Shield, Activity, TrendingUp, Database } from 'lucide-react';
import { IncidentReport, SeverityStats, ChartData } from './types';
import DarkModeToggle from './components/DarkModeToggle';
import IncidentUpload from './components/IncidentUpload';
import SeverityCards from './components/SeverityCards';
import IncidentChart from './components/IncidentChart';
import IncidentTimeline from './components/IncidentTimeline';
import Tooltip from './components/Tooltip';

function App() {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('darkMode') === 'true' || 
             (!localStorage.getItem('darkMode') && window.matchMedia('(prefers-color-scheme: dark)').matches);
    }
    return false;
  });
  
  const [incidents, setIncidents] = useState<IncidentReport[]>([]);

  // Update document class and localStorage when theme changes
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('darkMode', isDark.toString());
  }, [isDark]);

  const stats: SeverityStats = useMemo(() => {
    const severityCounts = incidents.reduce(
      (acc, incident) => {
        acc[incident.severity]++;
        acc.total++;
        return acc;
      },
      { Critical: 0, High: 0, Medium: 0, Low: 0, total: 0 }
    );
    return severityCounts;
  }, [incidents]);

  const chartData: ChartData[] = useMemo(() => [
    { name: 'Critical', value: stats.Critical, color: '#EF4444' },
    { name: 'High', value: stats.High, color: '#F97316' },
    { name: 'Medium', value: stats.Medium, color: '#EAB308' },
    { name: 'Low', value: stats.Low, color: '#22C55E' },
  ], [stats]);

  const handleIncidentsProcessed = (newIncidents: IncidentReport[]) => {
    setIncidents(prev => [...newIncidents, ...prev]);
  };

  const totalIncidents = incidents.length;
  const avgConfidence = incidents.length > 0 
    ? Math.round(incidents.reduce((sum, inc) => sum + inc.classification.confidence, 0) / incidents.length)
    : 0;

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      isDark ? 'bg-slate-900' : 'bg-gray-50'
    }`}>
      {/* Header */}
      <header className={`border-b transition-colors duration-300 ${
        isDark ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <div className={`p-2 rounded-lg ${isDark ? 'bg-blue-900' : 'bg-blue-100'}`}>
                <Shield className={`w-6 h-6 ${isDark ? 'text-blue-400' : 'text-blue-600'}`} />
              </div>
              <div>
                <h1 className={`text-xl font-bold ${isDark ? 'text-slate-200' : 'text-gray-900'}`}>
                  AI Incident Classifier
                </h1>
                <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-gray-600'}`}>
                  Security Operations Center Dashboard
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              {/* Quick Stats */}
              {totalIncidents > 0 && (
                <div className="flex items-center space-x-6 mr-6">
                  <Tooltip content="Total incidents processed">
                    <div className="flex items-center space-x-2">
                      <Database className={`w-4 h-4 ${isDark ? 'text-slate-400' : 'text-gray-500'}`} />
                      <span className={`text-sm font-medium ${isDark ? 'text-slate-300' : 'text-gray-700'}`}>
                        {totalIncidents}
                      </span>
                    </div>
                  </Tooltip>
                  <Tooltip content="Average classification confidence">
                    <div className="flex items-center space-x-2">
                      <TrendingUp className={`w-4 h-4 ${isDark ? 'text-slate-400' : 'text-gray-500'}`} />
                      <span className={`text-sm font-medium ${isDark ? 'text-slate-300' : 'text-gray-700'}`}>
                        {avgConfidence}%
                      </span>
                    </div>
                  </Tooltip>
                  <div className="flex items-center space-x-2">
                    <Activity className={`w-4 h-4 text-green-500`} />
                    <span className={`text-sm font-medium text-green-500`}>
                      Live
                    </span>
                  </div>
                </div>
              )}
              
              <DarkModeToggle isDark={isDark} onToggle={() => setIsDark(!isDark)} />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          {/* Upload Section */}
          <div>
            <div className="mb-6">
              <h2 className={`text-2xl font-bold ${isDark ? 'text-slate-200' : 'text-gray-900'}`}>
                Incident Analysis
              </h2>
              <p className={`mt-2 ${isDark ? 'text-slate-400' : 'text-gray-600'}`}>
                Upload or paste incident reports for AI-powered security classification and analysis.
              </p>
            </div>
            <IncidentUpload 
              onIncidentsProcessed={handleIncidentsProcessed}
              isDark={isDark}
            />
          </div>

          {/* Results Section */}
          {incidents.length > 0 && (
            <>
              {/* Severity Overview Cards */}
              <div>
                <h2 className={`text-xl font-semibold mb-4 ${isDark ? 'text-slate-200' : 'text-gray-900'}`}>
                  Severity Overview
                </h2>
                <SeverityCards stats={stats} isDark={isDark} />
              </div>

              {/* Charts and Timeline */}
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                <IncidentChart data={chartData} isDark={isDark} />
                <IncidentTimeline incidents={incidents} isDark={isDark} />
              </div>
            </>
          )}

          {/* Welcome Message */}
          {incidents.length === 0 && (
            <div className={`text-center py-12 px-6 rounded-xl border-2 border-dashed ${
              isDark ? 'border-slate-600 bg-slate-800/50' : 'border-gray-300 bg-gray-50/50'
            }`}>
              <Shield className={`mx-auto h-16 w-16 mb-4 ${isDark ? 'text-slate-400' : 'text-gray-400'}`} />
              <h3 className={`text-lg font-semibold mb-2 ${isDark ? 'text-slate-200' : 'text-gray-900'}`}>
                Welcome to AI Incident Classifier
              </h3>
              <p className={`max-w-md mx-auto ${isDark ? 'text-slate-400' : 'text-gray-600'}`}>
                Upload incident reports or paste incident data above to get started with AI-powered 
                security classification and analysis. The system will automatically categorize incidents 
                by severity and provide detailed insights.
              </p>
              <div className={`mt-8 grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto text-sm ${
                isDark ? 'text-slate-400' : 'text-gray-600'
              }`}>
                <div className={`p-4 rounded-lg ${isDark ? 'bg-slate-700' : 'bg-white'} border ${
                  isDark ? 'border-slate-600' : 'border-gray-200'
                }`}>
                  <h4 className={`font-semibold mb-1 ${isDark ? 'text-slate-200' : 'text-gray-800'}`}>
                    Supported Formats
                  </h4>
                  <p>JSON arrays, individual JSON objects, plain text logs</p>
                </div>
                <div className={`p-4 rounded-lg ${isDark ? 'bg-slate-700' : 'bg-white'} border ${
                  isDark ? 'border-slate-600' : 'border-gray-200'
                }`}>
                  <h4 className={`font-semibold mb-1 ${isDark ? 'text-slate-200' : 'text-gray-800'}`}>
                    AI Classification
                  </h4>
                  <p>Automatic severity assessment with confidence scoring</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;