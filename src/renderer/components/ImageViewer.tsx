import React, { useState, useRef, useEffect } from 'react';
import { ImageData, AnalysisResult } from '../types';

interface ImageViewerProps {
  image: ImageData | null;
  analysisResult: AnalysisResult | null;
}

const ImageViewer: React.FC<ImageViewerProps> = ({ image, analysisResult }) => {
  const [zoom, setZoom] = useState(1);
  const [brightness, setBrightness] = useState(100);
  const [contrast, setContrast] = useState(100);
  const [showFindings, setShowFindings] = useState(true);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (image && canvasRef.current) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const img = new Image();
      img.onload = () => {
        canvas.width = img.width;
        canvas.height = img.height;

        ctx.filter = `brightness(${brightness}%) contrast(${contrast}%)`;
        ctx.drawImage(img, 0, 0);

        // Draw findings
        if (showFindings && analysisResult?.findings) {
          analysisResult.findings.forEach(finding => {
            if (finding.location) {
              ctx.strokeStyle = getSeverityColor(finding.severity);
              ctx.lineWidth = 3;
              ctx.strokeRect(
                finding.location.x,
                finding.location.y,
                finding.location.width,
                finding.location.height
              );

              // Draw label
              ctx.fillStyle = getSeverityColor(finding.severity);
              ctx.font = '14px Arial';
              ctx.fillText(
                `${finding.type} (${Math.round(finding.confidence * 100)}%)`,
                finding.location.x,
                finding.location.y - 5
              );
            }
          });
        }
      };
      img.src = image.data;
    }
  }, [image, brightness, contrast, showFindings, analysisResult]);

  const getSeverityColor = (severity: string): string => {
    const colors: { [key: string]: string } = {
      normal: '#4ade80',
      low: '#facc15',
      medium: '#fb923c',
      high: '#f87171',
      critical: '#dc2626'
    };
    return colors[severity] || '#3b82f6';
  };

  const handleZoomIn = () => setZoom(prev => Math.min(prev + 0.25, 3));
  const handleZoomOut = () => setZoom(prev => Math.max(prev - 0.25, 0.5));
  const handleResetZoom = () => setZoom(1);

  if (!image) {
    return (
      <div className="image-viewer empty">
        <div className="empty-state">
          <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
            <rect x="20" y="30" width="80" height="60" rx="4" stroke="#666" strokeWidth="2" />
            <circle cx="45" cy="50" r="8" fill="#666" />
            <path d="M30 75L50 55L65 70L90 45V80H30V75Z" fill="#666" />
          </svg>
          <h3>No Image Loaded</h3>
          <p>Open an X-ray image or DICOM file to begin analysis</p>
        </div>
      </div>
    );
  }

  return (
    <div className="image-viewer">
      <div className="viewer-controls">
        <div className="control-group">
          <label>Zoom: {Math.round(zoom * 100)}%</label>
          <button onClick={handleZoomOut}>-</button>
          <button onClick={handleResetZoom}>Reset</button>
          <button onClick={handleZoomIn}>+</button>
        </div>

        <div className="control-group">
          <label>Brightness: {brightness}%</label>
          <input
            type="range"
            min="0"
            max="200"
            value={brightness}
            onChange={(e) => setBrightness(Number(e.target.value))}
          />
        </div>

        <div className="control-group">
          <label>Contrast: {contrast}%</label>
          <input
            type="range"
            min="0"
            max="200"
            value={contrast}
            onChange={(e) => setContrast(Number(e.target.value))}
          />
        </div>

        <div className="control-group">
          <label>
            <input
              type="checkbox"
              checked={showFindings}
              onChange={(e) => setShowFindings(e.target.checked)}
            />
            Show Findings
          </label>
        </div>
      </div>

      <div className="canvas-container" style={{ transform: `scale(${zoom})` }}>
        <canvas ref={canvasRef} />
      </div>

      <div className="image-info">
        <span>{image.name}</span>
        <span>{image.type.toUpperCase()}</span>
        <span>{new Date(image.timestamp).toLocaleString()}</span>
      </div>
    </div>
  );
};

export default ImageViewer;
