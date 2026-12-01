import type { APIRoute, GetStaticPaths } from 'astro';
import { renderOgCard } from '../../features/share-card/og-card';
import { currentRole, displayName, homeLocation } from '../../features/profile/profile';

// One preview card per language; only English exists for now.
export const getStaticPaths = (() => [{ params: { lang: 'en' } }]) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ site }) => {
  const url: string = new URL(import.meta.env.BASE_URL, site).href.replace(/^https?:\/\//, '').replace(/\/$/, '');
  const png: Buffer = await renderOgCard({
    name: displayName,
    role: `${currentRole.title} · ${currentRole.company}`,
    location: `${homeLocation.city}, ${homeLocation.country}`,
    url,
  });
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
