import React from 'react';
import { AnalysisResult } from '../types';

interface AnalysisPanelProps {
  result: AnalysisResult | null;
  isAnalyzing: boolean;
  onExport: () => void;
}

const AnalysisPanel: React.FC<AnalysisPanelProps> = ({
  result,
  isAnalyzing,
  onExport
}) => {
  const getSeverityIcon = (severity: string): string => {
    const icons: { [key: string]: string } = {
      normal: '✅',
      low: '⚠️',
      medium: '⚠️',
      high: '🔴',
      critical: '🚨'
    };
    return icons[severity] || 'ℹ️';
  };

  const getSeverityClass = (severity: string): string => {
    return `severity-${severity}`;
  };

  if (isAnalyzing) {
    return (
      <div className="analysis-panel">
        <div className="panel-header">
          <h2>Analysis Results</h2>
        </div>
        <div className="analyzing-state">
          <div className="spinner"></div>
          <p>Analyzing X-ray image...</p>
          <p className="analyzing-info">Using AI models to detect anomalies</p>
        </div>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="analysis-panel">
        <div className="panel-header">
          <h2>Analysis Results</h2>
        </div>
        <div className="empty-results">
          <p>No analysis results yet</p>
          <p className="empty-info">Run analysis to see results</p>
        </div>
      </div>
    );
  }

  if (result.error) {
    return (
      <div className="analysis-panel">
        <div className="panel-header">
          <h2>Analysis Results</h2>
        </div>
        <div className="error-state">
          <span className="error-icon">❌</span>
          <p>{result.error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="analysis-panel">
      <div className="panel-header">
        <h2>Analysis Results</h2>
        <button className="btn btn-small" onClick={onExport}>
          Export Report
        </button>
      </div>

      <div className="analysis-summary">
        <div className="summary-card">
          <h3>Overall Confidence</h3>
          <div className="confidence-meter">
            <div
              className="confidence-fill"
              style={{ width: `${result.confidence * 100}%` }}
            />
          </div>
          <p>{Math.round(result.confidence * 100)}%</p>
        </div>

        <div className="summary-card">
          <h3>Findings</h3>
          <p className="findings-count">{result.findings.length}</p>
          <p className="findings-label">detected</p>
        </div>
      </div>

      {result.summary && (
        <div className="analysis-section">
          <h3>Summary</h3>
          <p className="summary-text">{result.summary}</p>
        </div>
      )}

      <div className="analysis-section">
        <h3>Detailed Findings</h3>
        {result.findings.length === 0 ? (
          <p className="no-findings">No significant findings detected</p>
        ) : (
          <div className="findings-list">
            {result.findings.map((finding, index) => (
              <div
                key={index}
                className={`finding-item ${getSeverityClass(finding.severity)}`}
              >
                <div className="finding-header">
                  <span className="finding-icon">
                    {getSeverityIcon(finding.severity)}
                  </span>
                  <h4>{finding.type}</h4>
                  <span className="finding-confidence">
                    {Math.round(finding.confidence * 100)}%
                  </span>
                </div>
                <p className="finding-description">{finding.description}</p>
                {finding.location && (
                  <p className="finding-location">
                    Location: ({finding.location.x}, {finding.location.y})
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {result.recommendations && result.recommendations.length > 0 && (
        <div className="analysis-section">
          <h3>Recommendations</h3>
          <ul className="recommendations-list">
            {result.recommendations.map((rec, index) => (
              <li key={index}>{rec}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="analysis-footer">
        <small>
          Analysis completed at {new Date(result.timestamp).toLocaleString()}
        </small>
      </div>
    </div>
  );
};

export default AnalysisPanel;
