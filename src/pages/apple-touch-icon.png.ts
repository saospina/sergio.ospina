import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { APIRoute } from 'astro';
import sharp from 'sharp';

// iOS home-screen icon, rasterized from public/favicon.svg at build time so
// the two never drift. The SVG has no text, so sharp needs no fonts. iOS
// applies its own rounded mask, so the corners are filled, not transparent.
export const GET: APIRoute = async () => {
  const svg: Buffer = readFileSync(join(process.cwd(), 'public', 'favicon.svg'));
  const png: Buffer = await sharp(svg, { density: 300 }).resize(180, 180).flatten({ background: '#0d110f' }).png().toBuffer();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
