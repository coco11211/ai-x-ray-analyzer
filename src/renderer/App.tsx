import React, { useState, useEffect, useCallback } from 'react';
import ImageViewer from './components/ImageViewer';
import AnalysisPanel from './components/AnalysisPanel';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import { analyzeXRay } from './services/aiAnalysis';
import { processDICOM } from './services/dicomProcessor';
import { AnalysisResult, ImageData } from './types';

declare global {
  interface Window {
    electron: any;
    appVersion: string;
  }
}

const App: React.FC = () => {
  const [currentImage, setCurrentImage] = useState<ImageData | null>(null);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [history, setHistory] = useState<ImageData[]>([]);
  const [settings, setSettings] = useState({
    autoAnalyze: false,
    confidenceThreshold: 0.7,
    modelType: 'general'
  });

  useEffect(() => {
    // Load settings from store
    const loadSettings = async () => {
      try {
        const savedSettings = await window.electron.store.get('settings');
        if (savedSettings) {
          setSettings(savedSettings);
        }
      } catch (error) {
        console.error('Failed to load settings:', error);
      }
    };

    loadSettings();

    // Set up menu event listeners
    window.electron.on('menu-open-file', handleOpenFile);
    window.electron.on('menu-open-dicom', handleOpenDICOM);
    window.electron.on('menu-export-report', handleExportReport);
    window.electron.on('menu-run-analysis', handleRunAnalysis);
    window.electron.on('menu-clear-results', handleClearResults);

    return () => {
      window.electron.removeListener('menu-open-file', handleOpenFile);
      window.electron.removeListener('menu-open-dicom', handleOpenDICOM);
      window.electron.removeListener('menu-export-report', handleExportReport);
      window.electron.removeListener('menu-run-analysis', handleRunAnalysis);
      window.electron.removeListener('menu-clear-results', handleClearResults);
    };
  }, []);

  const handleOpenFile = async () => {
    try {
      const file = await window.electron.openFileDialog([
        { name: 'Images', extensions: ['jpg', 'jpeg', 'png', 'bmp', 'tiff'] },
        { name: 'All Files', extensions: ['*'] }
      ]);

      if (file) {
        const imageData: ImageData = {
          id: Date.now().toString(),
          name: file.name,
          path: file.path,
          data: `data:image/jpeg;base64,${file.data}`,
          timestamp: new Date(),
          type: 'standard'
        };

        setCurrentImage(imageData);
        setHistory(prev => [imageData, ...prev.slice(0, 9)]);

        if (settings.autoAnalyze) {
          await runAnalysis(imageData);
        }
      }
    } catch (error) {
      console.error('Failed to open file:', error);
    }
  };

  const handleOpenDICOM = async () => {
    try {
      const file = await window.electron.openFileDialog([
        { name: 'DICOM', extensions: ['dcm', 'dicom'] },
        { name: 'All Files', extensions: ['*'] }
      ]);

      if (file) {
        const processedImage = await processDICOM(file.data);

        const imageData: ImageData = {
          id: Date.now().toString(),
          name: file.name,
          path: file.path,
          data: processedImage.imageData,
          timestamp: new Date(),
          type: 'dicom',
          metadata: processedImage.metadata
        };

        setCurrentImage(imageData);
        setHistory(prev => [imageData, ...prev.slice(0, 9)]);

        if (settings.autoAnalyze) {
          await runAnalysis(imageData);
        }
      }
    } catch (error) {
      console.error('Failed to open DICOM file:', error);
    }
  };

  const runAnalysis = async (image: ImageData) => {
    setIsAnalyzing(true);
    setAnalysisResult(null);

    try {
      const result = await analyzeXRay(image.data, settings);
      setAnalysisResult(result);

      // Save to history
      await window.electron.store.set(`analysis_${image.id}`, result);
    } catch (error) {
      console.error('Analysis failed:', error);
      setAnalysisResult({
        findings: [],
        confidence: 0,
        timestamp: new Date(),
        error: 'Analysis failed. Please try again.'
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleRunAnalysis = () => {
    if (currentImage) {
      runAnalysis(currentImage);
    }
  };

  const handleClearResults = () => {
    setAnalysisResult(null);
  };

  const handleExportReport = async () => {
    if (!analysisResult || !currentImage) return;

    try {
      const fileName = `report_${currentImage.name}_${Date.now()}.json`;
      const filePath = await window.electron.saveFileDialog(fileName);

      if (filePath) {
        const report = {
          image: {
            name: currentImage.name,
            timestamp: currentImage.timestamp,
            type: currentImage.type
          },
          analysis: analysisResult,
          generatedAt: new Date()
        };

        await window.electron.saveFile(filePath, JSON.stringify(report, null, 2));
      }
    } catch (error) {
      console.error('Failed to export report:', error);
    }
  };

  const handleSettingsChange = async (newSettings: any) => {
    setSettings(newSettings);
    await window.electron.store.set('settings', newSettings);
  };

  const handleImageSelect = (image: ImageData) => {
    setCurrentImage(image);
    // Load analysis if available
    window.electron.store.get(`analysis_${image.id}`).then((result: AnalysisResult) => {
      if (result) {
        setAnalysisResult(result);
      } else {
        setAnalysisResult(null);
      }
    });
  };

  return (
    <div className="app">
      <Header
        onOpenFile={handleOpenFile}
        onOpenDICOM={handleOpenDICOM}
        onRunAnalysis={handleRunAnalysis}
        hasImage={!!currentImage}
        isAnalyzing={isAnalyzing}
      />

      <div className="main-content">
        <Sidebar
          history={history}
          currentImage={currentImage}
          onImageSelect={handleImageSelect}
          settings={settings}
          onSettingsChange={handleSettingsChange}
        />

        <div className="center-panel">
          <ImageViewer
            image={currentImage}
            analysisResult={analysisResult}
          />
        </div>

        <AnalysisPanel
          result={analysisResult}
          isAnalyzing={isAnalyzing}
          onExport={handleExportReport}
        />
      </div>
    </div>
  );
};

export default App;
