import { readFileSync, readdirSync, writeFileSync, mkdirSync } from 'node:fs';
const inDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const name = readdirSync(inDir)[0];
// latin1 keeps every byte 1:1; all three patterns are pure ASCII and
// bytes >= 128 are non-word characters, matching JS \b on decoded text.
// Order is the brief's: keys, then emails, then cards.
const text = readFileSync(inDir + '/' + name, 'latin1')
  .replace(/(sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g, '[KEY]')
  .replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, '[EMAIL]')
  .replace(/\b(?:\d{4}[- ]?){3}\d{4}\b/g, '[CARD]');
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + '/' + name.replace(/\.in$/, '.out'), Buffer.from(text, 'latin1'));
