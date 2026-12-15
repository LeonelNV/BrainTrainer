import { useEffect } from 'react';

/**
 * Loads the candidate typefaces from Google Fonts, only while the design lab is open.
 * The final choice will be self-hosted (e.g. @fontsource) so the PWA works offline.
 */
const FONTS_URL =
  'https://fonts.googleapis.com/css2?family=Inter+Tight:wght@200..700&family=JetBrains+Mono:wght@400..700&family=Nunito:wght@500..900&family=Plus+Jakarta+Sans:wght@400..800&display=swap';

const LINKS = [
  { id: 'lab-fonts-preconnect-1', rel: 'preconnect', href: 'https://fonts.googleapis.com' },
  {
    id: 'lab-fonts-preconnect-2',
    rel: 'preconnect',
    href: 'https://fonts.gstatic.com',
    crossOrigin: 'anonymous',
  },
  { id: 'lab-fonts', rel: 'stylesheet', href: FONTS_URL },
] as const;

export function useLabFonts() {
  useEffect(() => {
    for (const link of LINKS) {
      if (document.getElementById(link.id)) continue;
      const element = document.createElement('link');
      element.id = link.id;
      element.rel = link.rel;
      element.href = link.href;
      if ('crossOrigin' in link) element.crossOrigin = link.crossOrigin;
      document.head.appendChild(element);
    }
  }, []);
}
