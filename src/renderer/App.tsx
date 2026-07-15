import React, { useState, useEffect } from 'react';
import { ScanPanel } from './components/ScanPanel';
import { ResultsPanel } from './components/ResultsPanel';
import { TitleBar } from './components/TitleBar';
import { StatusBar } from './components/StatusBar';
import { NetworkBackground } from './components/NetworkBackground';
import './styles/App.css';

export const App: React.FC = () => {
  const [scanResult, setScanResult] = useState<any>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);

  const handleScanStart = async (options: any) => {
    setIsScanning(true);
    setScanProgress(0);
    setScanResult(null);
    try {
      const result = await window.electronAPI.scan.start(options);
      if (result.success) {
        setScanResult(result.data);
      } else {
        console.error('Scan failed:', result.error);
      }
    } catch (error) {
      console.error('Scan error:', error);
    } finally {
      setIsScanning(false);
      setScanProgress(100);
    }
  };

  const handleScanStop = async () => {
    try {
      await window.electronAPI.scan.stop();
      setIsScanning(false);
    } catch (error) {
      console.error('Stop scan error:', error);
    }
  };

  useEffect(() => {
    const interval = setInterval(async () => {
      if (isScanning) {
        try {
          const status = await window.electronAPI.scan.getStatus();
          if (status.result) {
            setScanProgress(status.result.progress || 0);
            if (status.result.status === 'completed' || status.result.status === 'stopped' || status.result.status === 'error') {
              setIsScanning(false);
              setScanResult(status.result);
            }
          }
        } catch (error) {
          console.error('Status check error:', error);
        }
      }
    }, 500);
    return () => clearInterval(interval);
  }, [isScanning]);

  return (
    <div className="app">
      <NetworkBackground />
      <TitleBar />
      <div className="main-content">
        <ScanPanel 
          onScanStart={handleScanStart} 
          onScanStop={handleScanStop} 
          isScanning={isScanning} 
          progress={scanProgress} 
        />
        <ResultsPanel result={scanResult} />
      </div>
      <StatusBar isScanning={isScanning} progress={scanProgress} />
    </div>
  );
};
