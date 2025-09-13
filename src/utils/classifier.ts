import { IncidentReport } from '../types';

// Mock classification keywords and weights
const SEVERITY_KEYWORDS = {
  Critical: [
    'ransomware', 'breach', 'compromised', 'malware', 'exploit', 'attack',
    'unauthorized access', 'data theft', 'system down', 'critical failure'
  ],
  High: [
    'suspicious', 'anomaly', 'intrusion', 'vulnerability', 'threat',
    'unusual activity', 'security alert', 'potential breach'
  ],
  Medium: [
    'warning', 'policy violation', 'outdated', 'misconfiguration',
    'failed login', 'disk space', 'performance'
  ],
  Low: [
    'info', 'routine', 'scheduled', 'maintenance', 'update',
    'successful', 'normal', 'backup'
  ]
};

export function classifyIncident(text: string): IncidentReport['classification'] {
  const lowerText = text.toLowerCase();
  let scores = { Critical: 0, High: 0, Medium: 0, Low: 0 };
  let foundIndicators: string[] = [];

  // Calculate scores based on keyword matches
  Object.entries(SEVERITY_KEYWORDS).forEach(([severity, keywords]) => {
    keywords.forEach(keyword => {
      if (lowerText.includes(keyword.toLowerCase())) {
        scores[severity as keyof typeof scores] += 1;
        foundIndicators.push(keyword);
      }
    });
  });

  // Determine severity based on highest score
  const maxScore = Math.max(...Object.values(scores));
  let severity = 'Low' as keyof typeof scores;
  
  if (maxScore > 0) {
    severity = (Object.entries(scores).find(([_, score]) => score === maxScore)?.[0] ?? 'Low') as keyof typeof scores;
  }

  // Calculate confidence based on number of matches
  const totalMatches = Object.values(scores).reduce((a, b) => a + b, 0);
  const confidence = Math.min(95, Math.max(30, totalMatches * 15 + Math.random() * 20));

  const reasoningMap = {
    Critical: 'High-impact security indicators detected including potential system compromise or data breach',
    High: 'Suspicious activities and security threats identified requiring immediate attention',
    Medium: 'Policy violations or system warnings detected requiring investigation',
    Low: 'Routine operational events with minimal security impact'
  };

  return {
    confidence: Math.round(confidence),
    reasoning: reasoningMap[severity],
    indicators: foundIndicators.slice(0, 5) // Limit to 5 indicators
  };
}

export function generateMockIncident(text: string, index: number): IncidentReport {
  const classification = classifyIncident(text);
  const severity = (Object.entries({ Critical: 0, High: 0, Medium: 0, Low: 0 }).find(([_, score]) => 
    classification.indicators.some(indicator => 
      SEVERITY_KEYWORDS[_ as keyof typeof SEVERITY_KEYWORDS].includes(indicator)
    )
  )?.[0] ?? 'Low') as IncidentReport['severity'];

  const now = new Date();
  const timestamp = new Date(now.getTime() - Math.random() * 7 * 24 * 60 * 60 * 1000);

  return {
    id: `INC-${Date.now()}-${index}`,
    timestamp: timestamp.toISOString(),
    title: `Incident ${index + 1}`,
    description: text.substring(0, 200) + (text.length > 200 ? '...' : ''),
    source: `System-${Math.floor(Math.random() * 10) + 1}`,
    severity,
    score: Math.round((4 - ['Critical', 'High', 'Medium', 'Low'].indexOf(severity)) * 2.5),
    classification,
    metadata: {
      ip: `192.168.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`,
      user: `user${Math.floor(Math.random() * 100)}`,
      system: `SRV-${Math.floor(Math.random() * 20).toString().padStart(2, '0')}`,
      location: ['US-East', 'US-West', 'EU-Central', 'APAC'][Math.floor(Math.random() * 4)]
    }
  };
}

export function parsePotentialJSON(input: string): string[] {
  try {
    const parsed = JSON.parse(input);
    if (Array.isArray(parsed)) {
      return parsed.map(item => typeof item === 'string' ? item : JSON.stringify(item));
    } else if (typeof parsed === 'object') {
      return [JSON.stringify(parsed, null, 2)];
    }
    return [parsed.toString()];
  } catch {
    // If not JSON, split by common delimiters
    return input.split(/\n\s*\n|\r\n\s*\r\n/).filter(line => line.trim());
  }
}