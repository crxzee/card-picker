// Copies the QR reader library into www so the camera scan works without internet.
const fs = require('fs'), path = require('path');
const from = path.join(__dirname, '..', 'node_modules', 'jsqr', 'dist', 'jsQR.js');
const to = path.join(__dirname, '..', 'www', 'jsQR.js');
if (fs.existsSync(from)) { fs.copyFileSync(from, to); console.log('jsQR.js copied'); }
else console.log('jsqr not installed yet, skipping (run npm install first)');
