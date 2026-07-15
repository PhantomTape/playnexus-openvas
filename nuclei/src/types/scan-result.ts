export interface NucleiResult {
  id: string;
  target: string;
  templates: string[];
  startTime: Date;
  endTime?: Date;
  duration?: number;
  findings: NucleiFinding[];
  status: 'running' | 'completed' | 'stopped' | 'error';
  progress: number;
  totalTemplates?: number;
  scannedTemplates?: number;
  error?: string;
}

export interface NucleiFinding {
  template: string;
  name: string;
  severity: 'info' | 'low' | 'medium' | 'high' | 'critical';
  url: string;
  matchedAt: string;
  description?: string;
  reference?: string[];
  tags?: string[];
  timestamp: Date;
  request?: string;
  response?: string;
  curlCommand?: string;
  extraction?: any;
  metadata?: any;
}

export interface NucleiOptions {
  target: string | string[];
  templates?: string[];
  tags?: string[];
  severity?: string[];
  excludeTags?: string[];
  rate?: number;
  timeout?: number;
  retries?: number;
  followRedirects?: boolean;
  noColor?: boolean;
  json?: boolean;
  verbose?: boolean;
  silent?: boolean;
  bulkSize?: number;
  projectPath?: string;
  stats?: boolean;
  statsInterval?: number;
}

export interface NucleiTemplate {
  id: string;
  name: string;
  author: string[];
  tags: string[];
  severity: string;
  description: string;
  reference?: string[];
  classification?: any;
  metadata?: any;
}

