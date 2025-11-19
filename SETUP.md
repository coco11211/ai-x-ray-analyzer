# Setup Guide for AI X-Ray Analyzer

This guide will help you set up the development environment and build the production application.

## Development Setup

### Prerequisites

Before you begin, ensure you have the following installed:

1. **Node.js** (v18 or higher)
   - Download from: https://nodejs.org/
   - Verify installation: `node --version`

2. **npm** (comes with Node.js)
   - Verify installation: `npm --version`

3. **Git** (optional, for version control)
   - Download from: https://git-scm.com/

4. **Windows 11**
   - This application is optimized for Windows 11

### Installation Steps

1. **Clone or Download the Repository**
   ```bash
   git clone <repository-url>
   cd ai-x-ray-analyzer
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

   This will install all required packages including:
   - Electron
   - React
   - TypeScript
   - TensorFlow.js
   - And all other dependencies

3. **Verify Installation**
   ```bash
   npm run dev
   ```

   This should start the development server and open the application.

## Development Workflow

### Running in Development Mode

```bash
npm run dev
```

This command:
- Starts the Webpack dev server on port 3000
- Launches Electron in development mode
- Enables hot reloading for quick iterations
- Opens DevTools automatically

### Building for Production

#### Step 1: Build the Application

```bash
npm run build
```

This creates optimized production files in the `dist/` directory.

#### Step 2: Test the Build

```bash
npm start
```

This runs the built application without packaging.

#### Step 3: Create Windows Installer

```bash
npm run package
```

This creates:
- NSIS installer (.exe)
- Portable executable
- Both in the `release/` directory

### Build Output

After running `npm run package`, you'll find:

```
release/
├── AI-X-Ray-Analyzer-1.0.0-Setup.exe    # Full installer
├── AI-X-Ray-Analyzer-1.0.0.exe          # Portable version
└── win-unpacked/                         # Unpacked application files
```

## Project Structure

```
ai-x-ray-analyzer/
├── src/
│   ├── main/                  # Electron main process
│   │   ├── main.ts           # Main entry point
│   │   └── preload.ts        # Preload script
│   └── renderer/             # React application
│       ├── components/       # React components
│       ├── services/         # Business logic
│       ├── styles/          # CSS files
│       └── types/           # TypeScript types
├── assets/                   # App icons and resources
├── models/                   # AI model files (optional)
├── dist/                     # Build output (generated)
├── release/                  # Packaged apps (generated)
├── package.json             # Project configuration
├── tsconfig.json            # TypeScript config
└── webpack.renderer.config.js # Webpack config
```

## Configuration

### Application Configuration

Edit `package.json` to modify:

- App name and version
- Author and license information
- Build settings
- Dependencies

### Build Configuration

The `build` section in `package.json` controls:

- Output format (NSIS, portable, etc.)
- Icons and assets
- Installation settings
- File associations

### TypeScript Configuration

Edit `tsconfig.json` to modify:

- Compilation target
- Module system
- Strict mode settings
- Path mappings

## Troubleshooting

### Common Issues

1. **"npm install" fails**
   - Clear npm cache: `npm cache clean --force`
   - Delete `node_modules` and `package-lock.json`
   - Run `npm install` again

2. **"npm run dev" doesn't start**
   - Check if port 3000 is available
   - Verify Node.js version (must be 18+)
   - Check console for error messages

3. **Build fails**
   - Ensure all dependencies are installed
   - Run `npm run build:react` and `npm run build:electron` separately
   - Check for TypeScript errors

4. **Packaging fails**
   - Verify build completed successfully
   - Check available disk space
   - Ensure Windows build tools are installed

### Getting Help

If you encounter issues:

1. Check the error message carefully
2. Search existing issues on GitHub
3. Create a new issue with:
   - Error message
   - Steps to reproduce
   - System information
   - Node.js and npm versions

## Advanced Configuration

### Custom AI Models

To use custom trained models:

1. Place model files in `models/` directory
2. Update model loading in `src/renderer/services/aiAnalysis.ts`
3. Ensure model format is compatible with TensorFlow.js

### Icons and Branding

To customize application icons:

1. Create icon files:
   - Windows: 256x256 PNG or ICO file
   - Place in `assets/icon.ico`

2. Update `package.json` build configuration:
   ```json
   "win": {
     "icon": "assets/icon.ico"
   }
   ```

### Environment Variables

Create a `.env` file for environment-specific settings:

```env
NODE_ENV=production
API_URL=https://api.example.com
```

## Performance Optimization

### Build Optimization

- Code splitting is configured in webpack
- Tree shaking removes unused code
- Minification reduces bundle size

### Runtime Optimization

- Lazy loading for components
- Memoization for expensive operations
- Efficient state management

## Security Best Practices

1. **Keep dependencies updated**
   ```bash
   npm audit
   npm audit fix
   ```

2. **Code signing** (for production)
   - Obtain code signing certificate
   - Configure in `package.json`

3. **Content Security Policy**
   - Already configured in `index.html`
   - Restricts external resources

## Deployment

### Distribution Checklist

Before distributing:

- [ ] Update version number in `package.json`
- [ ] Update README.md
- [ ] Run tests (if available)
- [ ] Build and test the application
- [ ] Create installer package
- [ ] Test installer on clean Windows 11 system
- [ ] Sign the executable (if applicable)
- [ ] Create release notes
- [ ] Upload to distribution platform

### Creating a Release

1. Update version: `npm version patch/minor/major`
2. Build: `npm run package`
3. Test the installer
4. Tag release in git: `git tag v1.0.0`
5. Push: `git push --tags`
6. Create GitHub release with installer attached

## Maintenance

### Regular Updates

- Update dependencies monthly: `npm update`
- Check for security vulnerabilities: `npm audit`
- Review and update AI models quarterly
- Test on latest Windows 11 updates

### Monitoring

- Monitor user feedback
- Track crash reports
- Analyze usage patterns
- Collect feature requests

## Additional Resources

- [Electron Documentation](https://www.electronjs.org/docs)
- [React Documentation](https://react.dev/)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [TensorFlow.js Documentation](https://www.tensorflow.org/js)

## Support

For development support:
- Email: dev@example.com
- GitHub Issues: <repository-url>/issues
- Documentation: /docs

---

Happy coding! 🚀
