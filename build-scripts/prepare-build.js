#!/usr/bin/env node

/**
 * Build preparation script
 * Ensures all necessary files and directories exist before building
 */

const fs = require('fs');
const path = require('path');

console.log('🔧 Preparing build environment...\n');

// Directories to create
const directories = [
  'dist',
  'dist/main',
  'dist/renderer',
  'release',
  'assets',
  'models'
];

// Create directories if they don't exist
directories.forEach(dir => {
  const dirPath = path.join(process.cwd(), dir);
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
    console.log(`✅ Created directory: ${dir}`);
  } else {
    console.log(`ℹ️  Directory already exists: ${dir}`);
  }
});

// Check for icon file
const iconPath = path.join(process.cwd(), 'assets', 'icon.ico');
if (!fs.existsSync(iconPath)) {
  console.log('\n⚠️  Warning: assets/icon.ico not found');
  console.log('   The build will proceed, but the app will use the default Electron icon.');
  console.log('   Consider adding a custom icon for production builds.\n');
}

// Check Node.js version
const nodeVersion = process.version;
const majorVersion = parseInt(nodeVersion.split('.')[0].substring(1));

if (majorVersion < 18) {
  console.error('❌ Error: Node.js version 18 or higher is required');
  console.error(`   Current version: ${nodeVersion}`);
  process.exit(1);
}

console.log(`\n✅ Node.js version: ${nodeVersion}`);
console.log('✅ Build environment ready!\n');

// Check if dependencies are installed
const nodeModulesPath = path.join(process.cwd(), 'node_modules');
if (!fs.existsSync(nodeModulesPath)) {
  console.log('⚠️  node_modules not found. Run "npm install" first.\n');
  process.exit(1);
}

console.log('✅ Dependencies are installed\n');
console.log('🚀 You can now run: npm run build\n');
