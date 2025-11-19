import React, { useState } from 'react';
import { ImageData, Settings } from '../types';

interface SidebarProps {
  history: ImageData[];
  currentImage: ImageData | null;
  onImageSelect: (image: ImageData) => void;
  settings: Settings;
  onSettingsChange: (settings: Settings) => void;
}

const Sidebar: React.FC<SidebarProps> = ({
  history,
  currentImage,
  onImageSelect,
  settings,
  onSettingsChange
}) => {
  const [activeTab, setActiveTab] = useState<'history' | 'settings'>('history');

  return (
    <div className="sidebar">
      <div className="sidebar-tabs">
        <button
          className={`tab ${activeTab === 'history' ? 'active' : ''}`}
          onClick={() => setActiveTab('history')}
        >
          History
        </button>
        <button
          className={`tab ${activeTab === 'settings' ? 'active' : ''}`}
          onClick={() => setActiveTab('settings')}
        >
          Settings
        </button>
      </div>

      <div className="sidebar-content">
        {activeTab === 'history' ? (
          <div className="history-tab">
            <h3>Recent Images</h3>
            {history.length === 0 ? (
              <p className="empty-history">No images in history</p>
            ) : (
              <div className="history-list">
                {history.map((image) => (
                  <div
                    key={image.id}
                    className={`history-item ${
                      currentImage?.id === image.id ? 'active' : ''
                    }`}
                    onClick={() => onImageSelect(image)}
                  >
                    <div className="history-thumbnail">
                      <img src={image.data} alt={image.name} />
                    </div>
                    <div className="history-info">
                      <p className="history-name">{image.name}</p>
                      <p className="history-time">
                        {new Date(image.timestamp).toLocaleTimeString()}
                      </p>
                      <span className={`history-badge ${image.type}`}>
                        {image.type.toUpperCase()}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="settings-tab">
            <h3>Analysis Settings</h3>

            <div className="setting-item">
              <label>
                <input
                  type="checkbox"
                  checked={settings.autoAnalyze}
                  onChange={(e) =>
                    onSettingsChange({
                      ...settings,
                      autoAnalyze: e.target.checked
                    })
                  }
                />
                Auto-analyze on image load
              </label>
            </div>

            <div className="setting-item">
              <label>
                Confidence Threshold: {Math.round(settings.confidenceThreshold * 100)}%
              </label>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={settings.confidenceThreshold}
                onChange={(e) =>
                  onSettingsChange({
                    ...settings,
                    confidenceThreshold: Number(e.target.value)
                  })
                }
              />
            </div>

            <div className="setting-item">
              <label>Model Type</label>
              <select
                value={settings.modelType}
                onChange={(e) =>
                  onSettingsChange({
                    ...settings,
                    modelType: e.target.value
                  })
                }
              >
                <option value="general">General Purpose</option>
                <option value="chest">Chest X-Ray Specialist</option>
                <option value="bone">Bone Fracture Detection</option>
                <option value="lung">Lung Disease Detection</option>
              </select>
            </div>

            <div className="settings-info">
              <h4>About</h4>
              <p>AI X-Ray Analyzer v1.0.0</p>
              <p>Powered by TensorFlow.js</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Sidebar;
