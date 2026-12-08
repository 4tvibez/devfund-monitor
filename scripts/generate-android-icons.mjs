import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const svg = fs.readFileSync('assets/devfund-logo.svg');
const sizes = {
  'mipmap-mdpi': 48,
  'mipmap-hdpi': 72,
  'mipmap-xhdpi': 96,
  'mipmap-xxhdpi': 144,
  'mipmap-xxxhdpi': 192
};

// Android 13 may prefer adaptive XML icons over density PNGs.
// Remove those adaptive definitions so the launcher uses our branded PNGs.
const adaptiveDir = 'android/app/src/main/res/mipmap-anydpi-v26';
for (const name of ['ic_launcher.xml', 'ic_launcher_round.xml']) {
  const file = path.join(adaptiveDir, name);
  if (fs.existsSync(file)) fs.rmSync(file);
}

for (const [folder, size] of Object.entries(sizes)) {
  const dir = path.join('android/app/src/main/res', folder);
  fs.mkdirSync(dir, { recursive: true });
  const png = await sharp(svg).resize(size, size).png().toBuffer();
  fs.writeFileSync(path.join(dir, 'ic_launcher.png'), png);
  fs.writeFileSync(path.join(dir, 'ic_launcher_round.png'), png);
}

console.log('Generated DevFund Monitor launcher icons for Android.');
