import React from 'react';

interface HeaderProps {
  onOpenFile: () => void;
  onOpenDICOM: () => void;
  onRunAnalysis: () => void;
  hasImage: boolean;
  isAnalyzing: boolean;
}

const Header: React.FC<HeaderProps> = ({
  onOpenFile,
  onOpenDICOM,
  onRunAnalysis,
  hasImage,
  isAnalyzing
}) => {
  return (
    <header className="app-header">
      <div className="header-left">
        <div className="app-logo">
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
            <rect width="32" height="32" rx="8" fill="url(#gradient)" />
            <path
              d="M16 8L20 12H18V20H14V12H12L16 8Z"
              fill="white"
              opacity="0.9"
            />
            <path
              d="M10 22H22V24H10V22Z"
              fill="white"
              opacity="0.9"
            />
            <defs>
              <linearGradient id="gradient" x1="0" y1="0" x2="32" y2="32">
                <stop offset="0%" stopColor="#667eea" />
                <stop offset="100%" stopColor="#764ba2" />
              </linearGradient>
            </defs>
          </svg>
        </div>
        <h1 className="app-title">AI X-Ray Analyzer</h1>
      </div>

      <div className="header-actions">
        <button className="btn btn-secondary" onClick={onOpenFile}>
          <span className="btn-icon">📁</span>
          Open Image
        </button>
        <button className="btn btn-secondary" onClick={onOpenDICOM}>
          <span className="btn-icon">🏥</span>
          Open DICOM
        </button>
        <button
          className="btn btn-primary"
          onClick={onRunAnalysis}
          disabled={!hasImage || isAnalyzing}
        >
          <span className="btn-icon">🔍</span>
          {isAnalyzing ? 'Analyzing...' : 'Analyze'}
        </button>
      </div>
    </header>
  );
};

export default Header;
