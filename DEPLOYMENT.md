# Deployment Guide

This guide explains how to prepare and deploy AI X-Ray Analyzer for production use.

## Pre-Deployment Checklist

### 1. Version Management

Update version numbers:
- [ ] `package.json` version field
- [ ] Update `CHANGELOG.md` with new version
- [ ] Update any version references in documentation

```bash
# Bump version automatically
npm version patch  # 1.0.0 -> 1.0.1
npm version minor  # 1.0.0 -> 1.1.0
npm version major  # 1.0.0 -> 2.0.0
```

### 2. Quality Assurance

- [ ] Run linter: `npm run lint` (if configured)
- [ ] Fix any TypeScript errors
- [ ] Test all major features
- [ ] Verify on clean Windows 11 installation
- [ ] Check memory usage and performance
- [ ] Verify all external dependencies are included

### 3. Documentation

- [ ] Update README.md
- [ ] Update CHANGELOG.md
- [ ] Verify all documentation links work
- [ ] Check screenshots are current
- [ ] Update setup instructions if needed

### 4. Assets

- [ ] Verify icon.ico exists and is correct resolution
- [ ] Check all assets are included in build
- [ ] Verify model files (if any) are packaged correctly

## Build Process

### Step 1: Clean Previous Builds

```bash
# Remove old build artifacts
rm -rf dist
rm -rf release

# Or on Windows
rmdir /s /q dist
rmdir /s /q release
```

### Step 2: Install Dependencies

```bash
# Fresh install
rm -rf node_modules package-lock.json
npm install

# Or just update
npm install
```

### Step 3: Run Build

```bash
# Build the application
npm run build

# This runs:
# 1. npm run build:react - Builds React app
# 2. npm run build:electron - Compiles TypeScript
```

### Step 4: Test Built Application

```bash
# Run the built app (not packaged)
npm start
```

Verify:
- Application launches correctly
- All features work as expected
- No console errors
- Performance is acceptable

### Step 5: Package for Distribution

```bash
# Create Windows installer and portable app
npm run package
```

This creates in `release/` directory:
- `AI-X-Ray-Analyzer-{version}-Setup.exe` - NSIS installer
- `AI-X-Ray-Analyzer-{version}.exe` - Portable executable
- `win-unpacked/` - Unpacked application files

## Testing the Installer

### Installation Testing

1. **Clean Test Environment**
   - Use a clean Windows 11 VM or PC
   - No development tools installed
   - Fresh user profile

2. **Test Installation**
   ```
   - Run the installer
   - Follow installation wizard
   - Verify desktop shortcut created
   - Verify Start menu entry created
   - Check installation directory
   ```

3. **Test Application**
   ```
   - Launch from desktop shortcut
   - Launch from Start menu
   - Test all major features
   - Check for errors
   - Verify file associations (if any)
   ```

4. **Test Uninstallation**
   ```
   - Uninstall via Settings
   - Verify all files removed
   - Check registry cleanup
   - Verify shortcuts removed
   ```

### Portable Version Testing

1. Copy `.exe` to different location
2. Run without installation
3. Verify all features work
4. Check data storage location
5. Test on different user accounts

## Code Signing (Optional but Recommended)

### Why Code Sign?

- Prevents Windows SmartScreen warnings
- Builds user trust
- Required for some enterprise deployments
- Verifies authenticity

### How to Code Sign

1. **Obtain Certificate**
   - Purchase from DigiCert, Sectigo, or similar
   - Or use free alternatives for open source

2. **Configure electron-builder**

Add to `package.json`:
```json
{
  "build": {
    "win": {
      "certificateFile": "path/to/certificate.pfx",
      "certificatePassword": "your-password",
      "signingHashAlgorithms": ["sha256"],
      "sign": "./customSign.js"
    }
  }
}
```

3. **Build with Signing**
```bash
npm run package
```

⚠️ **Security**: Never commit certificate files or passwords to git!

## Distribution Channels

### 1. GitHub Releases

```bash
# Tag release
git tag v1.0.0
git push origin v1.0.0

# Create release on GitHub
# Upload installer files
# Add release notes
```

### 2. Direct Download

- Host installer on your website
- Provide download link
- Include checksums (SHA256)

Generate checksum:
```bash
# Windows PowerShell
Get-FileHash AI-X-Ray-Analyzer-1.0.0-Setup.exe -Algorithm SHA256

# Or use certutil
certutil -hashfile AI-X-Ray-Analyzer-1.0.0-Setup.exe SHA256
```

### 3. Microsoft Store (Future)

For Microsoft Store distribution:
- Convert to MSIX package
- Register as Microsoft Partner
- Submit for certification
- Requires additional configuration

## Auto-Update Setup (Optional)

### Using electron-updater

1. **Install Package**
```bash
npm install electron-updater
```

2. **Configure Update Server**

In `package.json`:
```json
{
  "build": {
    "publish": {
      "provider": "github",
      "owner": "your-username",
      "repo": "ai-x-ray-analyzer"
    }
  }
}
```

3. **Implement Auto-Update**

In `src/main/main.ts`:
```typescript
import { autoUpdater } from 'electron-updater';

autoUpdater.checkForUpdatesAndNotify();
```

## Versioning Strategy

### Semantic Versioning

- **MAJOR** (1.0.0): Breaking changes
- **MINOR** (0.1.0): New features, backwards compatible
- **PATCH** (0.0.1): Bug fixes

### Release Types

- **Stable**: Fully tested, production-ready
- **Beta**: Feature complete, testing phase
- **Alpha**: Early preview, unstable

## Release Process

### 1. Prepare Release

```bash
# Ensure on main branch
git checkout main
git pull origin main

# Create release branch
git checkout -b release/v1.0.0

# Update version
npm version 1.0.0

# Update CHANGELOG
# Update README if needed
```

### 2. Build and Test

```bash
npm run build
npm start # Test
npm run package # Create installer
```

### 3. Create Release

```bash
# Commit changes
git add .
git commit -m "Release v1.0.0"

# Merge to main
git checkout main
git merge release/v1.0.0

# Tag release
git tag -a v1.0.0 -m "Version 1.0.0"

# Push
git push origin main
git push origin v1.0.0
```

### 4. Upload Binaries

- Go to GitHub Releases
- Create new release
- Upload installer files
- Add release notes from CHANGELOG
- Publish release

## Post-Release

### Monitoring

- Monitor crash reports
- Track download statistics
- Collect user feedback
- Watch for issues

### Support

- Respond to issues
- Provide updates
- Document known issues
- Plan next version

## Troubleshooting

### Build Fails

**Check:**
- Node.js version (18+)
- All dependencies installed
- No TypeScript errors
- Enough disk space

**Common Issues:**
```bash
# Clear cache
npm cache clean --force

# Reinstall
rm -rf node_modules
npm install

# Check logs
npm run build --verbose
```

### Installer Issues

**Windows SmartScreen Warning:**
- Normal for unsigned apps
- Get code signing certificate
- Or instruct users to click "More info" -> "Run anyway"

**Installation Fails:**
- Check admin permissions
- Verify antivirus not blocking
- Check disk space
- Try portable version

### Large File Size

**Reduce Size:**
- Enable compression in electron-builder
- Remove unnecessary dependencies
- Optimize assets
- Use production builds only

## Security Considerations

### Before Release

- [ ] Audit dependencies: `npm audit`
- [ ] Fix security vulnerabilities
- [ ] Review code for security issues
- [ ] Test with antivirus software
- [ ] Verify no sensitive data in builds
- [ ] Check for hardcoded credentials

### Privacy

- [ ] Clear privacy policy
- [ ] Data handling documentation
- [ ] HIPAA compliance notes
- [ ] User data protection

## Backup and Recovery

### Backup Checklist

Before major releases:
- [ ] Backup source code
- [ ] Backup build artifacts
- [ ] Backup certificates
- [ ] Document configuration
- [ ] Tag in version control

## Additional Resources

- [Electron Builder Docs](https://www.electron.build/)
- [Code Signing Guide](https://www.electron.build/code-signing)
- [Windows Store Publishing](https://docs.microsoft.com/windows/uwp/publish/)
- [Semantic Versioning](https://semver.org/)

---

For deployment support, contact: deploy@example.com
