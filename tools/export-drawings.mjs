import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const source = readFileSync(new URL('../corexy-layout.html', import.meta.url), 'utf8');
const output = new URL('../docs/drawings/', import.meta.url);
const check = process.argv.includes('--check');

const palette = new Map(Object.entries({
  background: '#ffffff',
  foreground: '#20242c',
  'muted-foreground': '#555e6b',
  blue: '#2878d4',
  orange: '#bb5f14',
}));

const sourceColors = new Map(
  Array.from(source.matchAll(/^\s*--([a-z-]+): ([^;]+);/gm), ([, name, expression]) => [name, expression]),
);

function color(name) {
  if (palette.has(name)) return palette.get(name);
  const expression = sourceColors.get(name);
  const mix = expression?.match(/^color-mix\(in srgb, var\(--([a-z-]+)\) (\d+)%, var\(--([a-z-]+)\)\)$/);
  if (!mix) throw new Error(`Unsupported color: ${name} = ${expression}`);
  const [, firstName, percent, secondName] = mix;
  const first = color(firstName).slice(1).match(/../g).map(hex => parseInt(hex, 16));
  const second = color(secondName).slice(1).match(/../g).map(hex => parseInt(hex, 16));
  const ratio = Number(percent) / 100;
  const result = '#' + first.map((value, i) => Math.round(value * ratio + second[i] * (1 - ratio))
    .toString(16).padStart(2, '0')).join('');
  palette.set(name, result);
  return result;
}

const views = Object.fromEntries(['plan', 'assembly', 'belt-a', 'belt-b'].map(name => [name, {
  dataset: { view: name },
  style: {},
  setAttribute() {},
  getBoundingClientRect: () => ({ width: name.startsWith('belt-') ? 360 : 736 }),
}]));
const root = { querySelectorAll: () => Object.values(views) };
const diagramScript = source.match(/<script>\s*([\s\S]+?)\s*<\/script>/)?.[1];
if (!diagramScript) throw new Error('Could not find the script in corexy-layout.html');

runInNewContext(diagramScript, {
  document: { getElementById: () => root },
  ResizeObserver: class { observe() {} },
}, { filename: 'corexy-layout.html' });

function layer(name) {
  const markup = views[name].innerHTML;
  if (!markup || /NaN|Infinity|undefined/.test(markup)) throw new Error(`Invalid geometry: ${name}`);
  return markup.replace(/var\(--([a-z-]+)\)/g, (_, variable) => color(variable));
}

function svg(title, width, height, markup) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="title">
  <title id="title">${title}</title>
  <style>
    text { font: 14px system-ui, sans-serif; fill: ${color('foreground')}; dominant-baseline: middle; }
    .sub { fill: ${color('muted-foreground')}; }
    .field-line { fill: none; stroke: ${color('field')}; stroke-width: 1.2; stroke-dasharray: 5 4; }
    .label-underlay { paint-order: stroke; stroke: ${color('background')}; stroke-width: 5; stroke-linejoin: round; }
  </style>
  <rect width="100%" height="100%" fill="${color('background')}"/>
  ${markup.replaceAll('><', '>\n  <')}
</svg>\n`;
}

const plan = layer('plan');
const legend = `<g transform="translate(175 0)">
    <path d="M0 0h18" stroke="${color('rail-side')}" stroke-width="6"/><text x="25" y="0">Рельсы MGN12</text>
    <path class="field-line" d="M151 0h18"/><text x="176" y="0">Рабочее поле</text>
    <rect x="298" y="-4" width="16" height="8" fill="${color('wood-top')}" stroke="${color('wood-edge')}"/><text x="322" y="0">Фанера A4</text>
  </g>`;
const planHeight = parseInt(views.plan.style.height, 10);
const assemblyHeight = parseInt(views.assembly.style.height, 10);
const exports = {
  'plan.svg': svg('Рама CoreXY A4. Вид сверху', 736, planHeight + 32,
    plan + `<g transform="translate(0 ${planHeight + 10})">${legend}</g>`),
  'assembly.svg': svg('Рама CoreXY A4. Аксонометрия с головкой LT-K40', 736, assemblyHeight, layer('assembly')),
  'belts.svg': svg('Маршруты ремней CoreXY', 736, 192,
    `<g>${layer('belt-a')}<text x="180" y="175" text-anchor="middle">Ремень A · правый двигатель</text></g>` +
    `<g transform="translate(376 0)">${layer('belt-b')}<text x="180" y="175" text-anchor="middle">Ремень B · левый двигатель</text></g>`),
};

if (!check) mkdirSync(output, { recursive: true });
for (const [name, markup] of Object.entries(exports)) {
  const file = new URL(name, output);
  if (!check) {
    writeFileSync(file, markup, 'utf8');
    console.log(`Updated docs/drawings/${name}`);
    continue;
  }
  let existing;
  try {
    existing = readFileSync(file, 'utf8').replaceAll('\r\n', '\n');
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
  }
  if (existing !== markup) {
    console.error(`Run node tools/export-drawings.mjs to update docs/drawings/${name}`);
    process.exitCode = 1;
  }
}
