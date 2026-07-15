import React from 'react';
import './ResultsPanel.css';

interface ResultsPanelProps {
  result: any;
}

export const ResultsPanel: React.FC<ResultsPanelProps> = ({ result }) => {
  if (!result) {
    return (
      <div className="results-panel network-glass-panel">
        <h2 className="panel-title network-text">Scan Results</h2>
        <div className="empty-state">
          <div className="empty-icon">🌐</div>
          <h3>Ready to Scan</h3>
          <p>Configure and start an OpenVAS scan to discover vulnerabilities</p>
        </div>
      </div>
    );
  }

  const formatDuration = (ms?: number) => {
    if (!ms) return 'N/A';
    const seconds = Math.floor(ms / 1000);
    const minutes = Math.floor(seconds / 60);
    return minutes > 0 ? `${minutes}m ${seconds % 60}s` : `${seconds}s`;
  };

  const vulnsBySeverity = result.vulnerabilities?.reduce((acc: any, v: any) => {
    acc[v.severity] = (acc[v.severity] || 0) + 1;
    return acc;
  }, {}) || {};

  return (
    <div className="results-panel network-glass-panel">
      <h2 className="panel-title network-text">Scan Results</h2>
      <div className="results-summary">
        <div className="summary-item">
          <strong>Status:</strong> 
          <span className={`status-${result.status}`}>{result.status}</span>
        </div>
        {result.duration && (
          <div className="summary-item">
            <strong>Duration:</strong> {formatDuration(result.duration)}
          </div>
        )}
        <div className="summary-item">
          <strong>Target:</strong> {result.target}
        </div>
        {result.scanConfig && (
          <div className="summary-item">
            <strong>Scan Config:</strong> {result.scanConfig}
          </div>
        )}
        <div className="summary-item">
          <strong>Vulnerabilities Found:</strong> {result.vulnerabilities?.length || 0}
        </div>
        {Object.keys(vulnsBySeverity).length > 0 && (
          <div className="summary-item">
            <strong>By Severity:</strong>
            {Object.entries(vulnsBySeverity).map(([sev, count]: [string, any]) => (
              <span key={sev} className={`severity-badge severity-${sev}`}>
                {sev}: {count}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="results-content">
        {result.vulnerabilities && result.vulnerabilities.length > 0 ? (
          <div className="vulnerabilities-list">
            {result.vulnerabilities.map((vuln: any, index: number) => (
              <div key={index} className={`vuln-card severity-${vuln.severity}`}>
                <div className="vuln-header">
                  <div className="vuln-name">{vuln.name}</div>
                  <div className={`vuln-severity severity-${vuln.severity}`}>
                    {vuln.severity.toUpperCase()}
                  </div>
                </div>
                <div className="vuln-details">
                  <div className="detail-row">
                    <span className="detail-label">Host:</span>
                    <span className="detail-value">{vuln.host}</span>
                  </div>
                  {vuln.port && (
                    <div className="detail-row">
                      <span className="detail-label">Port:</span>
                      <span className="detail-value">{vuln.port}</span>
                    </div>
                  )}
                  {vuln.protocol && (
                    <div className="detail-row">
                      <span className="detail-label">Protocol:</span>
                      <span className="detail-value">{vuln.protocol}</span>
                    </div>
                  )}
                  {vuln.cvss && (
                    <div className="detail-row">
                      <span className="detail-label">CVSS Score:</span>
                      <span className="detail-value">{vuln.cvss}</span>
                    </div>
                  )}
                  {vuln.qod && (
                    <div className="detail-row">
                      <span className="detail-label">QoD:</span>
                      <span className="detail-value">{vuln.qod}%</span>
                    </div>
                  )}
                  {vuln.cve && vuln.cve.length > 0 && (
                    <div className="detail-row">
                      <span className="detail-label">CVE:</span>
                      <span className="detail-value code-text">{vuln.cve.join(', ')}</span>
                    </div>
                  )}
                  <div className="detail-row">
                    <span className="detail-label">Description:</span>
                    <span className="detail-value">{vuln.description}</span>
                  </div>
                  {vuln.solution && (
                    <div className="detail-row">
                      <span className="detail-label">Solution:</span>
                      <span className="detail-value">{vuln.solution}</span>
                    </div>
                  )}
                  {vuln.threat && (
                    <div className="detail-row">
                      <span className="detail-label">Threat:</span>
                      <span className="detail-value">{vuln.threat}</span>
                    </div>
                  )}
                  {vuln.impact && (
                    <div className="detail-row">
                      <span className="detail-label">Impact:</span>
                      <span className="detail-value">{vuln.impact}</span>
                    </div>
                  )}
                  {vuln.references && vuln.references.length > 0 && (
                    <div className="vuln-references">
                      <strong>References:</strong>
                      <ul>
                        {vuln.references.map((ref: string, i: number) => (
                          <li key={i}>
                            <a href={ref} target="_blank" rel="noopener noreferrer">{ref}</a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : result.status === 'completed' ? (
          <div className="empty-state">
            <div className="empty-icon">✅</div>
            <h3>No Vulnerabilities Found</h3>
            <p>The scan completed successfully with no findings.</p>
          </div>
        ) : null}
      </div>
    </div>
  );
};
