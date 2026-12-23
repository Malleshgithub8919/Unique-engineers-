import { readFile, rm, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';

const prerenderDirectory = resolve('dist/.prerender');
try {
  const buildResult = await build({
    configFile: resolve('vite.config.js'),
    logLevel: 'error',
    publicDir: false,
    build: {
      copyPublicDir: false,
      emptyOutDir: true,
      outDir: prerenderDirectory,
      ssr: resolve('scripts/prerender-entry.jsx'),
    },
  });
  const outputs = Array.isArray(buildResult) ? buildResult : [buildResult];
  const entry = outputs
    .flatMap((output) => output.output)
    .find((output) => output.type === 'chunk' && output.isEntry);

  if (!entry) {
    throw new Error('The prerender renderer entry was not generated.');
  }

  const { renderHomepage } = await import(
    pathToFileURL(resolve(prerenderDirectory, entry.fileName)).href
  );
  const markup = renderHomepage();
  const htmlPath = resolve('dist/index.html');
  const html = await readFile(htmlPath, 'utf8');
  const rootPlaceholder = '<div id="root"></div>';

  if (!html.includes(rootPlaceholder)) {
    throw new Error(`Could not find the application root in ${htmlPath}.`);
  }

  await writeFile(
    htmlPath,
    html.replace(rootPlaceholder, `<div id="root">${markup}</div>`),
  );
} finally {
  await rm(prerenderDirectory, { force: true, recursive: true });
}
