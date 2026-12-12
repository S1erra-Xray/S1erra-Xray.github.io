// Пост-обработка собранного dist/: минификация HTML (вместе со встроенными <style>/<script>)
// и обфускация всего клиентского JS — бандлов Vite и инлайн-скриптов. CSS и JS-бандлы Vite уже
// минифицирует сам; здесь — то, что он не трогает, плюс обфускация. Работает только в `astro build`.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { minify } from 'html-minifier-terser';
import JavaScriptObfuscator from 'javascript-obfuscator';

// Лёгкий профиль: переименование и шифрование строк без self-defending/debug-protection,
// чтобы не замедлять страницу и не ломать скрипт темы в <head>.
const OBFUSCATOR_OPTIONS = {
  compact: true,
  identifierNamesGenerator: 'hexadecimal',
  renameGlobals: false,
  simplify: true,
  stringArray: true,
  stringArrayEncoding: ['base64'],
  stringArrayThreshold: 0.75,
  stringArrayRotate: true,
  stringArrayShuffle: true,
  splitStrings: false,
  controlFlowFlattening: false,
  deadCodeInjection: false,
  selfDefending: false,
  debugProtection: false,
  sourceMap: false,
};

const obfuscate = (code) => JavaScriptObfuscator.obfuscate(code, OBFUSCATOR_OPTIONS).getObfuscatedCode();

const HTML_OPTIONS = {
  collapseWhitespace: true,
  conservativeCollapse: true,
  removeComments: true,
  removeRedundantAttributes: true,
  useShortDoctype: true,
  minifyCSS: true,
  // inline === true — обработчики в атрибутах (onclick=…): оставляем как есть
  minifyJS: (code, inline) => (inline || !code.trim() ? code : obfuscate(code)),
};

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(path);
    else yield path;
  }
}

async function transform(path, fn) {
  const source = await readFile(path, 'utf8');
  try {
    await writeFile(path, await fn(source));
  } catch (error) {
    throw new Error(`minify: не удалось обработать ${path}: ${error instanceof Error ? error.message : error}`);
  }
}

export default function minifyIntegration() {
  return {
    name: 'minify-obfuscate',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        let html = 0;
        let js = 0;
        for await (const path of walk(fileURLToPath(dir))) {
          if (path.endsWith('.html')) {
            await transform(path, (s) => minify(s, HTML_OPTIONS));
            html++;
          } else if (/\.m?js$/.test(path)) {
            await transform(path, obfuscate);
            js++;
          }
        }
        logger.info(`HTML минифицировано: ${html}, JS обфусцировано: ${js}`);
      },
    },
  };
}
