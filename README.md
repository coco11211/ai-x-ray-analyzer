# AI X-Ray Analyzer

A production-ready Windows 11 desktop application for AI-powered medical X-ray image analysis.

![AI X-Ray Analyzer](https://img.shields.io/badge/version-1.0.0-blue)
![Platform](https://img.shields.io/badge/platform-Windows%2011-blue)
![License](https://img.shields.io/badge/license-MIT-green)

## Features

### 🚀 Core Capabilities
- **AI-Powered Analysis**: Advanced machine learning models for X-ray image interpretation
- **DICOM Support**: Full support for DICOM medical imaging format
- **Multiple Image Formats**: Support for JPG, PNG, BMP, TIFF, and DICOM files
- **Real-time Analysis**: Fast, accurate AI-driven diagnostic assistance
- **Windows 11 Optimized**: Native Windows 11 integration with Mica effects

### 🎨 User Interface
- **Modern Design**: Sleek, professional interface designed for medical professionals
- **Image Viewer**: Advanced image viewer with zoom, brightness, and contrast controls
- **Finding Visualization**: Visual overlay of detected findings with severity indicators
- **Analysis Panel**: Detailed results with confidence scores and recommendations
- **History Management**: Track and review previously analyzed images

### 🧠 AI Models
- **General Purpose**: Multi-purpose X-ray analysis
- **Chest X-Ray Specialist**: Focused on thoracic imaging
- **Bone Fracture Detection**: Specialized for skeletal trauma
- **Lung Disease Detection**: Optimized for pulmonary conditions

### 📊 Analysis Features
- Confidence scoring for each finding
- Severity classification (Normal, Low, Medium, High, Critical)
- Location marking for detected abnormalities
- Detailed descriptions and recommendations
- Export reports in JSON, PDF, and TXT formats

## System Requirements

### Minimum Requirements
- **OS**: Windows 11 (64-bit)
- **RAM**: 8 GB
- **Storage**: 500 MB available space
- **Graphics**: DirectX 12 compatible GPU

### Recommended Requirements
- **OS**: Windows 11 (64-bit, latest update)
- **RAM**: 16 GB or more
- **Storage**: 1 GB available space
- **Graphics**: Dedicated GPU with 2GB VRAM

## Installation

### For Users

1. **Download the Installer**
   - Download `AI-X-Ray-Analyzer-1.0.0-Setup.exe` from the releases page

2. **Run the Installer**
   - Double-click the installer file
   - Follow the installation wizard
   - Choose installation directory
   - Create desktop shortcut (optional)

3. **Launch the Application**
   - Use the desktop shortcut or Start menu
   - Grant necessary permissions if prompted

### For Developers

1. **Clone the Repository**
   ```bash
   git clone https://github.com/yourusername/ai-x-ray-analyzer.git
   cd ai-x-ray-analyzer
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Development Mode**
   ```bash
   npm run dev
   ```

4. **Build Application**
   ```bash
   npm run build
   ```

5. **Package for Distribution**
   ```bash
   npm run package
   ```

## Usage Guide

### Opening an Image

1. **Standard Images**
   - Click "Open Image" button
   - Or use `Ctrl+O` keyboard shortcut
   - Select JPG, PNG, BMP, or TIFF file

2. **DICOM Files**
   - Click "Open DICOM" button
   - Or use `Ctrl+Shift+O` keyboard shortcut
   - Select .dcm or .dicom file

### Running Analysis

1. Load an X-ray image
2. Click the "Analyze" button or press `Ctrl+R`
3. Wait for analysis to complete (typically 2-5 seconds)
4. Review results in the Analysis Panel

### Image Controls

- **Zoom**: Use +/- buttons or mouse wheel
- **Brightness**: Adjust slider in viewer controls
- **Contrast**: Adjust slider in viewer controls
- **Show/Hide Findings**: Toggle checkbox to display detected findings

### Exporting Reports

1. Complete an analysis
2. Click "Export Report" in the Analysis Panel
3. Choose export format (JSON, PDF, or TXT)
4. Select save location
5. Report will be saved with timestamp

### Settings

Access settings from the sidebar:

- **Auto-analyze**: Automatically run analysis when image loads
- **Confidence Threshold**: Set minimum confidence for displayed findings (0-100%)
- **Model Type**: Choose specialized AI model for analysis

## Architecture

### Technology Stack

- **Frontend**: React 18 + TypeScript
- **Desktop Framework**: Electron 28
- **AI/ML**: TensorFlow.js
- **Image Processing**: Sharp, Canvas API
- **DICOM Processing**: dicom-parser
- **Build Tool**: Webpack 5
- **Packaging**: electron-builder

### Project Structure

```
ai-x-ray-analyzer/
├── src/
│   ├── main/              # Electron main process
│   │   ├── main.ts        # Application entry point
│   │   └── preload.ts     # Preload script for IPC
│   └── renderer/          # React frontend
│       ├── components/    # React components
│       ├── services/      # Business logic
│       ├── styles/        # CSS styles
│       ├── types/         # TypeScript definitions
│       ├── App.tsx        # Main app component
│       └── index.tsx      # React entry point
├── assets/                # Application assets
├── models/                # AI model files
├── dist/                  # Build output
├── release/               # Distribution packages
└── package.json           # Project configuration
```

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build production bundle
- `npm run package` - Create distributable package
- `npm run dist` - Build and package for distribution
- `npm start` - Run built application

### Building for Production

```bash
# Install dependencies
npm install

# Build the application
npm run build

# Create Windows installer
npm run package
```

The installer will be created in the `release/` directory.

## Security & Privacy

- **Local Processing**: All analysis is performed locally on your device
- **No Data Transmission**: No patient data is sent to external servers
- **HIPAA Considerations**: Designed with healthcare privacy in mind
- **Secure Storage**: Settings and history stored locally with encryption

## Disclaimer

⚠️ **IMPORTANT MEDICAL DISCLAIMER**

This software is intended as a **diagnostic aid only** and should not replace professional medical judgment. All AI-generated findings must be reviewed and validated by qualified radiologists or medical professionals.

- Not FDA approved for clinical diagnosis
- Results should be clinically correlated
- Always consult with licensed medical professionals
- Not suitable as sole basis for treatment decisions

## Support

### Documentation
- User Guide: See `/docs/user-guide.md`
- Developer Guide: See `/docs/developer-guide.md`
- API Reference: See `/docs/api-reference.md`

### Getting Help
- Report bugs via GitHub Issues
- Feature requests welcome
- Community discussions in GitHub Discussions

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- TensorFlow.js team for the ML framework
- Electron team for the desktop framework
- Open source medical imaging community
- All contributors and testers

## Roadmap

### Version 1.1
- [ ] Cloud model updates
- [ ] Batch processing
- [ ] Advanced reporting (PDF generation)
- [ ] Multi-language support

### Version 2.0
- [ ] 3D image reconstruction
- [ ] CT scan support
- [ ] MRI image analysis
- [ ] Integration with PACS systems

---

**Made with ❤️ for the medical imaging community**

For more information, visit our [website](https://example.com) or contact support@example.com
