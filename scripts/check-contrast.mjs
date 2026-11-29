import { readFileSync } from 'node:fs';

const css = readFileSync(new URL('../src/styles/globals.css', import.meta.url), 'utf8');

function readBlock(selector) {
  const start = css.indexOf(`${selector} {`);
  if (start === -1) throw new Error(`Missing CSS block: ${selector}`);
  let depth = 0;
  for (let i = start; i < css.length; i += 1) {
    if (css[i] === '{') depth += 1;
    if (css[i] === '}') {
      depth -= 1;
      if (depth === 0) return css.slice(start, i + 1);
    }
  }
  throw new Error(`Unclosed CSS block: ${selector}`);
}

function readTokens(source) {
  const result = new Map();
  for (const match of source.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) {
    result.set(match[1], match[2].trim().toLowerCase());
  }
  return result;
}

function luminance(hex) {
  if (!/^#[0-9a-f]{6}$/.test(hex)) throw new Error(`Expected 6-digit hex, got ${hex}`);
  const channels = [1, 3, 5].map((index) => {
    const value = parseInt(hex.slice(index, index + 2), 16) / 255;
    return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
}

function ratio(a, b) {
  const [lighter, darker] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (lighter + 0.05) / (darker + 0.05);
}

const textPairs = [
  ['ink', 'bg'],
  ['ink', 'bg-elev'],
  ['ink-muted', 'bg'],
  ['ink-muted', 'bg-elev'],
  ['link', 'bg'],
  ['on-primary', 'primary'],
  ['on-accent', 'accent'],
  ['success', 'success-soft'],
  ['danger', 'danger-soft'],
  ['physics', 'bg-elev'],
  ['chemistry', 'bg-elev'],
  ['maths', 'bg-elev'],
];

const uiPairs = [
  ['control-border', 'bg'],
  ['focus', 'bg'],
  ['focus', 'bg-elev'],
];

const themes = [
  { name: 'light', tokens: readTokens(readBlock(':root')) },
  { name: 'dark', tokens: readTokens(readBlock("[data-theme='dark']")) },
];

let failures = 0;

for (const theme of themes) {
  const checks = [
    ...textPairs.map(([fg, bg]) => ({ fg, bg, min: 4.5 })),
    ...uiPairs.map(([fg, bg]) => ({ fg, bg, min: 3 })),
  ];

  for (const check of checks) {
    const fg = theme.tokens.get(`--${check.fg}`);
    const bg = theme.tokens.get(`--${check.bg}`);
    if (!fg || !bg) throw new Error(`Missing token in ${theme.name}: ${check.fg} / ${check.bg}`);
    const value = ratio(fg, bg);
    const pass = value >= check.min;
    if (!pass) failures += 1;
    console.log(
      `${pass ? 'PASS' : 'FAIL'} ${theme.name.padEnd(5)} ${check.fg.padEnd(15)} on ${check.bg.padEnd(12)} ${value.toFixed(2)}:1 (min ${check.min})`,
    );
  }
}

if (failures > 0) {
  console.error(`\n${failures} contrast pair(s) failed.`);
  process.exit(1);
}

console.log('\nAll text (4.5:1) and UI (3:1) token pairs pass.');
