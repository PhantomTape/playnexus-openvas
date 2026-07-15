import React, { useState } from 'react';
import './ScanPanel.css';

interface ScanPanelProps {
  onScanStart: (options: any) => void;
  onScanStop: () => void;
  isScanning: boolean;
  progress: number;
}

export const ScanPanel: React.FC<ScanPanelProps> = ({ onScanStart, onScanStop, isScanning, progress }) => {
  const [target, setTarget] = useState('192.168.1.1');
  const [scanConfig, setScanConfig] = useState('Full and fast');
  const [portList, setPortList] = useState('');
  const [maxHosts, setMaxHosts] = useState(10);
  const [maxChecks, setMaxChecks] = useState(5);
  const [verbose, setVerbose] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isScanning) {
      onScanStop();
    } else {
      onScanStart({
        target,
        scanConfig: scanConfig || undefined,
        portList: portList || undefined,
        maxHosts: maxHosts > 0 ? maxHosts : undefined,
        maxChecks: maxChecks > 0 ? maxChecks : undefined,
        verbose
      });
    }
  };

  return (
    <div className="scan-panel network-glass-panel">
      <h2 className="panel-title network-text">OpenVAS Configuration</h2>
      <form onSubmit={handleSubmit} className="scan-form">
        <div className="form-group">
          <label className="form-label">Target</label>
          <input 
            type="text" 
            value={target} 
            onChange={(e) => setTarget(e.target.value)} 
            placeholder="192.168.1.1 or 192.168.1.0/24" 
            className="network-input" 
            disabled={isScanning} 
            required 
          />
        </div>
        <div className="form-group">
          <label className="form-label">Scan Config</label>
          <select 
            value={scanConfig} 
            onChange={(e) => setScanConfig(e.target.value)} 
            className="network-input network-select" 
            disabled={isScanning}
          >
            <option value="Full and fast">Full and fast</option>
            <option value="Full and fast ultimate">Full and fast ultimate</option>
            <option value="Full and very deep">Full and very deep</option>
            <option value="Full and very deep ultimate">Full and very deep ultimate</option>
            <option value="Host Discovery">Host Discovery</option>
            <option value="System Discovery">System Discovery</option>
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Port List (optional)</label>
          <input 
            type="text" 
            value={portList} 
            onChange={(e) => setPortList(e.target.value)} 
            placeholder="T:80,443,22,3389" 
            className="network-input" 
            disabled={isScanning} 
          />
        </div>
        <div className="form-group">
          <label className="form-label">Max Hosts: {maxHosts}</label>
          <input 
            type="range" 
            min="1" 
            max="50" 
            value={maxHosts} 
            onChange={(e) => setMaxHosts(parseInt(e.target.value))} 
            className="network-slider" 
            disabled={isScanning} 
          />
        </div>
        <div className="form-group">
          <label className="form-label">Max Checks: {maxChecks}</label>
          <input 
            type="range" 
            min="1" 
            max="10" 
            value={maxChecks} 
            onChange={(e) => setMaxChecks(parseInt(e.target.value))} 
            className="network-slider" 
            disabled={isScanning} 
          />
        </div>
        <div className="form-group checkbox-group">
          <label className="checkbox-label">
            <input 
              type="checkbox" 
              checked={verbose} 
              onChange={(e) => setVerbose(e.target.checked)} 
              disabled={isScanning} 
              className="network-checkbox" 
            />
            <span>Verbose Output</span>
          </label>
        </div>
        {isScanning && (
          <div className="progress-container">
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${progress}%` }}></div>
            </div>
            <span className="progress-text">{progress}%</span>
          </div>
        )}
        <button 
          type="submit" 
          className={`scan-button ${isScanning ? 'pulsing' : ''}`}
        >
          {isScanning ? 'Stop Scan' : 'Start OpenVAS Scan'}
        </button>
      </form>
    </div>
  );
};
