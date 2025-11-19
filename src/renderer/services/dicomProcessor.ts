import * as dicomParser from 'dicom-parser';
import { DicomMetadata } from '../types';

interface ProcessedDicomImage {
  imageData: string;
  metadata: DicomMetadata;
}

export async function processDICOM(base64Data: string): Promise<ProcessedDicomImage> {
  try {
    // Convert base64 to Uint8Array
    const binaryString = atob(base64Data);
    const bytes = new Uint8Array(binaryString.length);
    for (let i = 0; i < binaryString.length; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }

    // Parse DICOM file
    const dataSet = dicomParser.parseDicom(bytes);

    // Extract metadata
    const metadata: DicomMetadata = {
      patientName: getStringValue(dataSet, 'x00100010'),
      patientId: getStringValue(dataSet, 'x00100020'),
      studyDate: getStringValue(dataSet, 'x00080020'),
      modality: getStringValue(dataSet, 'x00080060'),
      bodyPart: getStringValue(dataSet, 'x00180015'),
      institutionName: getStringValue(dataSet, 'x00080080'),
    };

    // Extract pixel data
    const imageData = extractPixelData(dataSet);

    return {
      imageData,
      metadata
    };
  } catch (error) {
    console.error('Failed to process DICOM:', error);

    // Fallback: treat as regular image
    return {
      imageData: `data:image/dcm;base64,${base64Data}`,
      metadata: {
        error: 'Failed to parse DICOM tags. Displaying as image.'
      }
    };
  }
}

function getStringValue(dataSet: dicomParser.DataSet, tag: string): string | undefined {
  try {
    const element = dataSet.elements[tag];
    if (!element) return undefined;
    return dataSet.string(tag);
  } catch {
    return undefined;
  }
}

function extractPixelData(dataSet: dicomParser.DataSet): string {
  try {
    // Get pixel data element
    const pixelDataElement = dataSet.elements.x7fe00010;
    if (!pixelDataElement) {
      throw new Error('No pixel data found');
    }

    // Get image properties
    const rows = dataSet.uint16('x00280010') || 512;
    const cols = dataSet.uint16('x00280011') || 512;
    const pixelData = new Uint16Array(
      dataSet.byteArray.buffer,
      pixelDataElement.dataOffset,
      pixelDataElement.length / 2
    );

    // Create canvas and render
    const canvas = document.createElement('canvas');
    canvas.width = cols;
    canvas.height = rows;
    const ctx = canvas.getContext('2d');

    if (!ctx) {
      throw new Error('Failed to get canvas context');
    }

    // Create image data
    const imageData = ctx.createImageData(cols, rows);
    const data = imageData.data;

    // Find min and max pixel values for windowing
    let min = pixelData[0];
    let max = pixelData[0];
    for (let i = 0; i < pixelData.length; i++) {
      if (pixelData[i] < min) min = pixelData[i];
      if (pixelData[i] > max) max = pixelData[i];
    }

    const range = max - min;

    // Convert to RGBA
    for (let i = 0; i < pixelData.length; i++) {
      const normalizedValue = ((pixelData[i] - min) / range) * 255;
      const offset = i * 4;
      data[offset] = normalizedValue;     // R
      data[offset + 1] = normalizedValue; // G
      data[offset + 2] = normalizedValue; // B
      data[offset + 3] = 255;             // A
    }

    ctx.putImageData(imageData, 0, 0);

    // Convert to base64
    return canvas.toDataURL('image/png');
  } catch (error) {
    console.error('Failed to extract pixel data:', error);
    throw error;
  }
}

export function formatDicomMetadata(metadata: DicomMetadata): string {
  const lines: string[] = [];

  if (metadata.patientName) lines.push(`Patient: ${metadata.patientName}`);
  if (metadata.patientId) lines.push(`ID: ${metadata.patientId}`);
  if (metadata.studyDate) lines.push(`Study Date: ${formatDate(metadata.studyDate)}`);
  if (metadata.modality) lines.push(`Modality: ${metadata.modality}`);
  if (metadata.bodyPart) lines.push(`Body Part: ${metadata.bodyPart}`);
  if (metadata.institutionName) lines.push(`Institution: ${metadata.institutionName}`);

  return lines.join('\n');
}

function formatDate(dateString: string): string {
  if (dateString.length === 8) {
    const year = dateString.substring(0, 4);
    const month = dateString.substring(4, 6);
    const day = dateString.substring(6, 8);
    return `${year}-${month}-${day}`;
  }
  return dateString;
}
