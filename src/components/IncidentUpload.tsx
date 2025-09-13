import React, { useState, useCallback } from 'react';
import { Upload, FileText, AlertCircle } from 'lucide-react';
import { IncidentReport } from '../types';
import { generateMockIncident, parsePotentialJSON } from '../utils/classifier';
import Tooltip from './Tooltip';

interface IncidentUploadProps {
  onIncidentsProcessed: (incidents: IncidentReport[]) => void;
  isDark: boolean;
}

export default function IncidentUpload({ onIncidentsProcessed, isDark }: IncidentUploadProps) {
  const [textInput, setTextInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  const processText = useCallback(async (text: string) => {
    if (!text.trim()) return;

    setIsProcessing(true);
    
    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const incidents = parsePotentialJSON(text);
    const processedIncidents = incidents.map((incident, index) => 
      generateMockIncident(incident, index)
    );
    
    onIncidentsProcessed(processedIncidents);
    setTextInput('');
    setIsProcessing(false);
  }, [onIncidentsProcessed]);

  const handleFileUpload = useCallback(async (files: FileList | null) => {
    if (!files || files.length === 0) return;

    const file = files[0];
    if (file.size > 5 * 1024 * 1024) { // 5MB limit
      alert('File size too large. Please select a file under 5MB.');
      return;
    }

    try {
      const text = await file.text();
      await processText(text);
    } catch (error) {
      console.error('Error reading file:', error);
      alert('Error reading file. Please try again.');
    }
  }, [processText]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    handleFileUpload(e.dataTransfer.files);
  }, [handleFileUpload]);

  const baseClasses = `
    transition-all duration-300 ease-in-out rounded-xl border-2 border-dashed p-8
    ${isDark ? 'bg-slate-800' : 'bg-white'}
    ${dragActive 
      ? (isDark ? 'border-blue-400 bg-slate-700' : 'border-blue-500 bg-blue-50') 
      : (isDark ? 'border-slate-600 hover:border-slate-500' : 'border-gray-300 hover:border-gray-400')
    }
  `;

  return (
    <div className="space-y-6">
      {/* File Upload Area */}
      <div
        className={baseClasses}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <div className="text-center">
          <Upload className={`mx-auto h-12 w-12 mb-4 ${isDark ? 'text-slate-400' : 'text-gray-400'}`} />
          <div className={`mb-4 ${isDark ? 'text-slate-300' : 'text-gray-700'}`}>
            <p className="text-lg font-semibold mb-2">Upload Incident Reports</p>
            <p className="text-sm">Drag and drop files here, or click to select</p>
            <p className="text-xs mt-2 opacity-75">Supports JSON, TXT files (max 5MB)</p>
          </div>
          <input
            type="file"
            className="hidden"
            id="file-upload"
            accept=".json,.txt,.log"
            onChange={(e) => handleFileUpload(e.target.files)}
          />
          <label
            htmlFor="file-upload"
            className={`
              inline-flex items-center px-6 py-3 rounded-lg font-medium cursor-pointer
              transition-all duration-200 ease-in-out
              ${isDark 
                ? 'bg-blue-600 hover:bg-blue-700 text-white' 
                : 'bg-blue-600 hover:bg-blue-700 text-white'
              }
            `}
          >
            <FileText className="w-4 h-4 mr-2" />
            Select Files
          </label>
        </div>
      </div>

      {/* Text Input Area */}
      <div className={`rounded-xl border ${isDark ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200'}`}>
        <div className={`p-4 border-b ${isDark ? 'border-slate-700' : 'border-gray-200'}`}>
          <div className="flex items-center justify-between">
            <h3 className={`font-semibold ${isDark ? 'text-slate-200' : 'text-gray-800'}`}>
              Paste Incident Data
            </h3>
            <Tooltip content="Paste JSON arrays, individual incidents, or plain text logs. The AI will automatically parse and classify them.">
              <AlertCircle className={`w-4 h-4 ${isDark ? 'text-slate-400' : 'text-gray-400'}`} />
            </Tooltip>
          </div>
        </div>
        <div className="p-4">
          <textarea
            value={textInput}
            onChange={(e) => setTextInput(e.target.value)}
            placeholder={`Paste incident reports here (JSON or plain text)...\n\nExample:\n{\n  "alert": "Suspicious login attempt",\n  "ip": "192.168.1.100",\n  "timestamp": "2025-01-07T10:30:00Z"\n}`}
            className={`
              w-full h-40 p-3 rounded-lg border resize-none font-mono text-sm
              transition-all duration-200 ease-in-out
              ${isDark 
                ? 'bg-slate-900 border-slate-600 text-slate-200 placeholder-slate-500 focus:border-blue-500' 
                : 'bg-gray-50 border-gray-300 text-gray-800 placeholder-gray-500 focus:border-blue-500'
              }
              focus:outline-none focus:ring-2 focus:ring-blue-500/20
            `}
          />
          <div className="flex items-center justify-between mt-4">
            <div className={`text-sm ${isDark ? 'text-slate-400' : 'text-gray-500'}`}>
              {textInput.length} characters
            </div>
            <button
              onClick={() => processText(textInput)}
              disabled={!textInput.trim() || isProcessing}
              className={`
                px-6 py-2 rounded-lg font-medium transition-all duration-200 ease-in-out
                ${!textInput.trim() || isProcessing
                  ? (isDark ? 'bg-slate-700 text-slate-500 cursor-not-allowed' : 'bg-gray-200 text-gray-400 cursor-not-allowed')
                  : (isDark ? 'bg-blue-600 hover:bg-blue-700 text-white' : 'bg-blue-600 hover:bg-blue-700 text-white')
                }
              `}
            >
              {isProcessing ? 'Processing...' : 'Analyze Incidents'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}