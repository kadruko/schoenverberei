const fs = require('fs');
const path = require('path');

const SRC_LORA  = 'node_modules/@fontsource-variable/lora/files';
const SRC_INTER = 'node_modules/@fontsource/inter/files';
const DEST      = 'docs/assets/fonts';

const FILES = [
  [SRC_LORA,  'lora-latin-wght-normal.woff2'],
  [SRC_LORA,  'lora-latin-wght-italic.woff2'],
  [SRC_LORA,  'lora-latin-ext-wght-normal.woff2'],
  [SRC_LORA,  'lora-latin-ext-wght-italic.woff2'],
  [SRC_INTER, 'inter-latin-400-normal.woff2'],
  [SRC_INTER, 'inter-latin-500-normal.woff2'],
  [SRC_INTER, 'inter-latin-ext-400-normal.woff2'],
  [SRC_INTER, 'inter-latin-ext-500-normal.woff2'],
];

fs.mkdirSync(DEST, { recursive: true });

for (const [src, file] of FILES) {
  fs.copyFileSync(path.join(src, file), path.join(DEST, file));
  console.log(`copied ${file}`);
}
