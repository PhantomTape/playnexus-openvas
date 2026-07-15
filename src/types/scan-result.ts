export interface OpenVASResult {
  id: string;
  target: string;
  scanConfig?: string;
  startTime: Date;
  endTime?: Date;
  duration?: number;
  vulnerabilities: OpenVASVulnerability[];
  status: 'running' | 'completed' | 'stopped' | 'error';
  progress: number;
  error?: string;
}

export interface OpenVASVulnerability {
  id: string;
  name: string;
  severity: 'critical' | 'high' | 'medium' | 'low' | 'info';
  description: string;
  solution: string;
  cvss?: number;
  cve?: string[];
  host: string;
  port?: number;
  protocol?: string;
  timestamp: Date;
  qod?: number;
  threat?: string;
  impact?: string;
  references?: string[];
}

export interface OpenVASOptions {
  target: string;
  scanConfig?: string;
  scanner?: string;
  portList?: string;
  credentials?: string;
  alerts?: string;
  schedule?: string;
  schedulePeriods?: number;
  schedulePeriodsUnit?: string;
  scheduleDuration?: number;
  scheduleDurationUnit?: string;
  hostsOrdering?: string;
  maxHosts?: number;
  maxChecks?: number;
  autoDelete?: boolean;
  autoDeleteReports?: number;
  reportFormat?: string;
  verbose?: boolean;
}

