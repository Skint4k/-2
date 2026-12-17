#!/usr/bin/env node
/* Сборка одного автономного файла index.html из исходников в src/ */
const fs = require('fs');
const path = require('path');
const root = __dirname;
const src = (p) => fs.readFileSync(path.join(root, 'src', p), 'utf8');

const css = src('styles.css');
const parts = [
  'data/vocab.js',
  'data/grammar.js',
  'data/wordformation.js',
  'data/lexis.js',
  'data/writing.js',
  'data/speaking.js',
  'data/mock.js',
  'core.js',
  'views-a.js',
  'views-b.js',
  'views-c.js'
];
const js = parts.map((p) => '/* ===== ' + p + ' ===== */\n' + src(p)).join('\n\n');
let html = src('index.html');
// защита от преждевременного закрытия тега script внутри строк данных
const safeJs = js.replace(/<\/script/gi, '<\\/script');
html = html.replace('/*__CSS__*/', () => css).replace('/*__APP__*/', () => safeJs);
fs.writeFileSync(path.join(root, 'index.html'), html, 'utf8');
const kb = (Buffer.byteLength(html, 'utf8') / 1024).toFixed(1);
console.log('index.html собран: ' + kb + ' КБ');
