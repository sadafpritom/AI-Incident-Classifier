export interface IncidentReport {
  id: string;
  timestamp: string;
  title: string;
  description: string;
  source: string;
  severity: 'Critical' | 'High' | 'Medium' | 'Low';
  score: number;
  classification: {
    confidence: number;
    reasoning: string;
    indicators: string[];
  };
  metadata?: {
    ip?: string;
    user?: string;
    system?: string;
    location?: string;
  };
}

export interface SeverityStats {
  Critical: number;
  High: number;
  Medium: number;
  Low: number;
  total: number;
}

export interface ChartData {
  name: string;
  value: number;
  color: string;
}