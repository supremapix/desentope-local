/**
 * Pacote RealFavicon + OG (padrao Omar 13/12/2026) gerado a cada build a
 * partir da marca OFICIAL do portal — o pin branco sobre quadrado verde
 * (#1F5E4B, token --primary) exibido no Header (MapPin + nome do portal).
 * Antes, os arquivos derivados copiavam public/favicon.png, arte antiga de
 * desentupidora (escudo azul/vermelho, 871x694 nao quadrada) que divergia
 * do header. Agora todos os derivados sao rasterizados da mesma marca:
 * favicon-96x96, apple-touch-icon (180), manifest 192/512, favicon.png,
 * logo.png, favicon.ico e og-image.png 1200x630.
 * Sem dependencias externas: encoder PNG puro com zlib do Node.
 */
import fs from 'fs';
import path from 'path';
import zlib from 'zlib';

const publicDir = path.resolve(process.cwd(), 'public');

const GREEN: [number, number, number] = [0x1f, 0x5e, 0x4b];
const CREAM: [number, number, number] = [0xfb, 0xf7, 0xf0];
const GOLD: [number, number, number] = [0xe3, 0xa9, 0x3b];

/* ---------- PNG encoder (RGBA, filtro 0) ---------- */
const crcTable = (() => {
  const table = new Int32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[n] = c;
  }
  return table;
})();

function crc32(buf: Buffer): number {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = crcTable[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type: string, data: Buffer): Buffer {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const body = Buffer.concat([Buffer.from(type, 'ascii'), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body));
  return Buffer.concat([len, body, crc]);
}

function encodePng(width: number, height: number, rgba: Buffer): Buffer {
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  const raw = Buffer.alloc((width * 4 + 1) * height);
  for (let y = 0; y < height; y++) {
    raw[y * (width * 4 + 1)] = 0;
    rgba.copy(raw, y * (width * 4 + 1) + 1, y * width * 4, (y + 1) * width * 4);
  }
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', ihdr),
    chunk('IDAT', zlib.deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

/* ---------- Rasterizador da marca (supersampling 4x) ---------- */
type Px = [number, number, number, number];

function insidePin(x: number, y: number): boolean {
  // Pin normalizado: circulo central (0.5, 0.40) r=0.20 + ponta ate (0.5, 0.82)
  const dx = x - 0.5;
  const dy = y - 0.4;
  if (dx * dx + dy * dy <= 0.2 * 0.2) return true;
  if (y >= 0.52 && y <= 0.82) {
    const half = 0.185 * (1 - (y - 0.52) / 0.3);
    if (Math.abs(x - 0.5) <= half) return true;
  }
  return false;
}

function insidePinHole(x: number, y: number): boolean {
  const dx = x - 0.5;
  const dy = y - 0.4;
  return dx * dx + dy * dy <= 0.078 * 0.078;
}

function roundedRect(x: number, y: number, w: number, h: number, r: number, px: number, py: number): boolean {
  if (px < x || px > x + w || py < y || py > y + h) return false;
  const cx = Math.max(x + r, Math.min(px, x + w - r));
  const cy = Math.max(y + r, Math.min(py, y + h - r));
  const dx = px - cx;
  const dy = py - cy;
  return dx * dx + dy * dy <= r * r || (px >= x + r && px <= x + w - r) || (py >= y + r && py <= y + h - r);
}

function renderMark(size: number, opaque: boolean): Buffer {
  const SS = 4;
  const out = Buffer.alloc(size * size * 4);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      let r = 0, g = 0, b = 0, a = 0;
      for (let sy = 0; sy < SS; sy++) {
        for (let sx = 0; sx < SS; sx++) {
          const nx = (x + (sx + 0.5) / SS) / size;
          const ny = (y + (sy + 0.5) / SS) / size;
          let col: Px | null = null;
          const inSquare = opaque || roundedRect(0, 0, 1, 1, 0.22, nx, ny);
          if (inSquare) col = [...GREEN, 255];
          // Pin ocupa a area central da marca
          const pxn = (nx - 0.19) / 0.62;
          const pyn = (ny - 0.16) / 0.68;
          if (pxn >= 0 && pxn <= 1 && pyn >= 0 && pyn <= 1) {
            if (insidePinHole(pxn, pyn)) col = [...GREEN, 255];
            else if (insidePin(pxn, pyn)) col = [...CREAM, 255];
          }
          if (col) { r += col[0]; g += col[1]; b += col[2]; a += col[3]; }
        }
      }
      const i = (y * size + x) * 4;
      const n = SS * SS;
      out[i] = Math.round(r / n);
      out[i + 1] = Math.round(g / n);
      out[i + 2] = Math.round(b / n);
      out[i + 3] = Math.round(a / n);
    }
  }
  return encodePng(size, size, out);
}

function renderOg(): Buffer {
  const W = 1200;
  const H = 630;
  const SS = 2;
  const out = Buffer.alloc(W * H * 4);
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      let r = 0, g = 0, b = 0;
      for (let sy = 0; sy < SS; sy++) {
        for (let sx = 0; sx < SS; sx++) {
          const px = x + (sx + 0.5) / SS;
          const py = y + (sy + 0.5) / SS;
          let col: [number, number, number] = GREEN;
          // Moldura dourada interna
          if (px >= 28 && px <= W - 28 && py >= 28 && py <= H - 28 && (px < 34 || px > W - 34 || py < 34 || py > H - 34)) col = GOLD;
          // Quadrado creme central com o pin verde
          if (roundedRect(390, 105, 420, 420, 92, px, py)) col = CREAM;
          const pxn = (px - (390 + 420 * 0.19)) / (420 * 0.62);
          const pyn = (py - (105 + 420 * 0.16)) / (420 * 0.68);
          if (pxn >= 0 && pxn <= 1 && pyn >= 0 && pyn <= 1) {
            if (insidePinHole(pxn, pyn)) col = CREAM;
            else if (insidePin(pxn, pyn)) col = GREEN;
          }
          r += col[0]; g += col[1]; b += col[2];
        }
      }
      const i = (y * W + x) * 4;
      const n = SS * SS;
      out[i] = Math.round(r / n);
      out[i + 1] = Math.round(g / n);
      out[i + 2] = Math.round(b / n);
      out[i + 3] = 255;
    }
  }
  return encodePng(W, H, out);
}

function write(name: string, data: Buffer) {
  fs.writeFileSync(path.join(publicDir, name), data);
  console.log(`marca gerada: public/${name} (${data.length} bytes)`);
}

write('favicon-96x96.png', renderMark(96, false));
write('apple-touch-icon.png', renderMark(180, true));
write('web-app-manifest-192x192.png', renderMark(192, false));
write('web-app-manifest-512x512.png', renderMark(512, false));
write('favicon.png', renderMark(512, false));
write('logo.png', renderMark(512, false));
write('og-image.png', renderOg());

/* favicon.ico: container ICO com PNG 64x64 embutido */
const icoPng = renderMark(64, false);
const ico = Buffer.alloc(6 + 16 + icoPng.length);
ico.writeUInt16LE(0, 0);
ico.writeUInt16LE(1, 2);
ico.writeUInt16LE(1, 4);
ico[6] = 64;
ico[7] = 64;
ico[8] = 0;
ico[9] = 0;
ico.writeUInt16LE(1, 10);
ico.writeUInt16LE(32, 12);
ico.writeUInt32LE(icoPng.length, 14);
ico.writeUInt32LE(22, 18);
icoPng.copy(ico, 22);
write('favicon.ico', ico);
