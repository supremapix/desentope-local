/**
 * Pacote RealFavicon (padrao Omar 13/12/2026) gerado da logo oficial ja
 * publicada (public/favicon.png / public/logo.png) a cada build, para os
 * arquivos derivados nunca divergirem da logo oficial do portal.
 * Roda no prebuild, antes do vite build copiar public/ para dist/.
 */
import fs from 'fs';
import path from 'path';

const publicDir = path.resolve(process.cwd(), 'public');
const source = path.join(publicDir, 'favicon.png');

if (!fs.existsSync(source)) {
  throw new Error('public/favicon.png (logo oficial) nao encontrado para gerar o pacote de favicons.');
}

for (const name of [
  'favicon-96x96.png',
  'apple-touch-icon.png',
  'web-app-manifest-192x192.png',
  'web-app-manifest-512x512.png',
]) {
  fs.copyFileSync(source, path.join(publicDir, name));
  console.log(`favicon gerado: public/${name}`);
}
