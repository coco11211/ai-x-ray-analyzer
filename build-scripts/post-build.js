#!/usr/bin/env node

/**
 * Post-build script
 * Performs cleanup and verification after build
 */

const fs = require('fs');
const path = require('path');

console.log('🔍 Running post-build checks...\n');

// Check if build artifacts exist
const requiredFiles = [
  'dist/main.js',
  'dist/renderer/index.html',
  'dist/renderer/renderer.js'
];

let allFilesExist = true;

requiredFiles.forEach(file => {
  const filePath = path.join(process.cwd(), file);
  if (fs.existsSync(filePath)) {
    const stats = fs.statSync(filePath);
    console.log(`✅ ${file} (${(stats.size / 1024).toFixed(2)} KB)`);
  } else {
    console.error(`❌ Missing: ${file}`);
    allFilesExist = false;
  }
});

if (!allFilesExist) {
  console.error('\n❌ Build incomplete. Some files are missing.');
  process.exit(1);
}

// Calculate total build size
const getDirectorySize = (dirPath) => {
  let size = 0;

  if (fs.existsSync(dirPath)) {
    const files = fs.readdirSync(dirPath);
    files.forEach(file => {
      const filePath = path.join(dirPath, file);
      const stats = fs.statSync(filePath);
      if (stats.isDirectory()) {
        size += getDirectorySize(filePath);
      } else {
        size += stats.size;
      }
    });
  }

  return size;
};

const distSize = getDirectorySize(path.join(process.cwd(), 'dist'));
console.log(`\n📦 Total build size: ${(distSize / 1024 / 1024).toFixed(2)} MB`);

console.log('\n✅ Build verification complete!\n');
console.log('Next steps:');
console.log('  • Test the build: npm start');
console.log('  • Package for distribution: npm run package\n');
