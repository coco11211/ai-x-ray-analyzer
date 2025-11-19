export interface ImageData {
  id: string;
  name: string;
  path: string;
  data: string; // base64
  timestamp: Date;
  type: 'standard' | 'dicom';
  metadata?: DicomMetadata;
}

export interface DicomMetadata {
  patientName?: string;
  patientId?: string;
  studyDate?: string;
  modality?: string;
  bodyPart?: string;
  institutionName?: string;
  [key: string]: any;
}

export interface Finding {
  type: string;
  description: string;
  location?: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
  confidence: number;
  severity: 'normal' | 'low' | 'medium' | 'high' | 'critical';
}

export interface AnalysisResult {
  findings: Finding[];
  confidence: number;
  timestamp: Date;
  summary?: string;
  recommendations?: string[];
  error?: string;
}

export interface Settings {
  autoAnalyze: boolean;
  confidenceThreshold: number;
  modelType: string;
}
