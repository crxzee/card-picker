// Adds what the Android project needs: camera permission (QR scan) and no cloud backup of app data.
const fs = require('fs'), path = require('path');
const f = path.join(__dirname, '..', 'android', 'app', 'src', 'main', 'AndroidManifest.xml');
if (!fs.existsSync(f)) { console.log('No android project yet. Run: npm run android:add'); process.exit(0); }
let x = fs.readFileSync(f, 'utf8'), changed = false;
if (!x.includes('android.permission.CAMERA')) {
  x = x.replace('</manifest>', '    <uses-permission android:name="android.permission.CAMERA" />\n    <uses-feature android:name="android.hardware.camera" android:required="false" />\n</manifest>');
  changed = true;
}
if (!/android:allowBackup="false"/.test(x)) {
  x = x.replace(/android:allowBackup="[^"]*"/, 'android:allowBackup="false"');
  changed = true;
}
if (changed) { fs.writeFileSync(f, x); console.log('AndroidManifest patched'); } else console.log('AndroidManifest already patched');
