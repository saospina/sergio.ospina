import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import satori from 'satori';
import sharp from 'sharp';
import { OG_HEIGHT, OG_WIDTH } from './og-size';

// Server-only: renders the 1200x630 link-preview card at build time. satori
// lays the card out and turns text into vector paths, so sharp can rasterize
// it without any fonts installed on the machine. satori cannot read woff2,
// so the card uses the .woff files @fontsource ships next to them.

export type OgCardText = {
  name: string;
  role: string;
  location: string;
  url: string;
};

type Node = { type: string; props: Record<string, unknown> };

const require = createRequire(import.meta.url);

function font(pkg: string, file: string): Buffer {
  return readFileSync(require.resolve(`@fontsource/${pkg}/files/${file}`));
}

const COLORS = { bg: '#0d110f', ink: '#e9e4d8', soft: '#c9ccc4', muted: '#a9b0a9', accent: '#e0a04a' } as const;

function el(type: string, style: Record<string, unknown>, children?: Node | Node[] | string): Node {
  return { type, props: { style, children } };
}

// Six strings fanning out from the right edge, like the site's guitar neck.
function strings(): Node {
  const gauges = [3.4, 3, 2.6, 2.2, 1.8, 1.5];
  return el(
    'div',
    { position: 'absolute', top: 0, right: 60, width: 360, height: OG_HEIGHT, display: 'flex' },
    gauges.map((gauge, i) =>
      el('div', {
        position: 'absolute',
        top: -40,
        left: 60 + i * 44,
        width: gauge,
        height: OG_HEIGHT + 80,
        background: i === 2 ? COLORS.accent : COLORS.ink,
        opacity: i === 2 ? 0.95 : 0.55,
        transform: `rotate(${(i - 2.5) * 2.5}deg)`,
      }),
    ),
  );
}

export async function renderOgCard(text: OgCardText): Promise<Buffer> {
  const tree: Node = el(
    'div',
    {
      width: OG_WIDTH,
      height: OG_HEIGHT,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      background: COLORS.bg,
      color: COLORS.ink,
      fontFamily: 'Inter',
      position: 'relative',
    },
    [
      strings(),
      // No padding on the root: satori sizes boxes content-box, so padding would
      // grow the card past 1200x630.
      el('div', { display: 'flex', flexDirection: 'column', marginLeft: 80, maxWidth: 720 }, [
        el('div', { fontFamily: 'Space Grotesk', fontWeight: 500, fontSize: 104, lineHeight: 1, letterSpacing: -2 }, text.name),
        el('div', { marginTop: 36, fontSize: 38, color: COLORS.soft }, text.role),
        el('div', { marginTop: 14, fontSize: 30, color: COLORS.muted }, text.location),
      ]),
      el('div', { position: 'absolute', left: 80, bottom: 64, display: 'flex', alignItems: 'center', fontSize: 24, color: COLORS.muted }, [
        el('div', { width: 36, height: 3, background: COLORS.accent, marginRight: 16 }),
        el('div', {}, text.url),
      ]),
    ],
  );

  const svg: string = await satori(tree as never, {
    width: OG_WIDTH,
    height: OG_HEIGHT,
    fonts: [
      { name: 'Inter', data: font('inter', 'inter-latin-400-normal.woff'), weight: 400, style: 'normal' },
      { name: 'Space Grotesk', data: font('space-grotesk', 'space-grotesk-latin-500-normal.woff'), weight: 500, style: 'normal' },
    ],
  });
  return sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer();
}
