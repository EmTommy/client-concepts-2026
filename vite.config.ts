import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

// Per-client <head> (title, description, social preview) so a link sent to a
// client never shows the other concepts' names. Driven by VITE_CONCEPT.
const SITE_META: Record<string, { title: string; description: string; image: string; icon: string }> = {
  greendream: {
    title: 'GreenDream Landscaping | Fall Cleanups & Yard Care in Attleboro, MA',
    description:
      'Woman-owned, owner-operated fall cleanups, lawn care, mulching, plantings and hardscapes in Attleboro, North Attleboro, Plainville, Seekonk, Rehoboth, Pawtucket & Lincoln. Get a free quote.',
    image: 'https://greendream-landscaping-concept.netlify.app/images/greendream/hemlock-house.webp',
    icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Ccircle cx='20' cy='20' r='19' fill='%231E3D2F'/%3E%3Cpath d='M20 30c0-7 1.5-12.5 8.5-17-1 7.5-3.5 12.5-8.5 17Z' fill='%237BC46E'/%3E%3Cpath d='M20 30c0-6.5-1.8-11-7.8-14.5.6 6.6 3 11 7.8 14.5Z' fill='%235FA35A'/%3E%3C/svg%3E",
  },
  chapeau: {
    title: 'The Chapeau Collective | Senior Marketing & Practical AI for Growing Businesses, Glasgow',
    description:
      'Glasgow-based collective of senior marketers, commercial leaders and AI builders. Marketing Sprints, Growth Retainers and the AI Build Lab for growing businesses.',
    image: 'https://www.chapeaucollective.com/_next/image?url=%2Fmedia%2Froswell-case.jpeg&w=1200&q=75',
    icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Crect width='40' height='40' rx='9' fill='%230E0F12'/%3E%3Cpath d='M9 26h22M13 26c0-7 2.5-12 7-12s7 5 7 12' fill='none' stroke='%23F4F1EA' stroke-width='2.4' stroke-linecap='round'/%3E%3Cpath d='M13.5 22h13' stroke='%23D7263D' stroke-width='2.6'/%3E%3C/svg%3E",
  },
  bluestar: {
    title: 'Blue Star Roofing Inc. | Commercial & Residential Roofing Contractor in Orlando, FL',
    description:
      'Family-owned, GAF Platinum Elite roofing contractor in Orlando. Commercial TPO, metal & coatings, labour-only crews, residential repair & replacement. Free inspections. Call 407-636-7365.',
    image: 'https://bluestar-roofing-concept.netlify.app/images/bluestar/commercial-tpo-orlando.webp',
    icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Crect width='40' height='40' rx='9' fill='%230B2545'/%3E%3Cpath d='m20 7 3.6 7.9 8.4.9-6.3 5.7 1.8 8.3L20 25.6l-7.5 4.2 1.8-8.3L8 15.8l8.4-.9Z' fill='%23F5B700'/%3E%3C/svg%3E",
  },
};

function clientHead(concept: string) {
  const m = SITE_META[concept];
  return {
    name: 'client-head',
    transformIndexHtml(html: string) {
      if (!m) return html;
      const esc = (v: string) => v.replace(/"/g, '&quot;');
      return html
        .replace(/<title>[\s\S]*?<\/title>/, `<title>${m.title}</title>`)
        .replace(/(<meta name="description" content=")[^"]*/, `$1${esc(m.description)}`)
        .replace(/(<meta property="og:title" content=")[^"]*/, `$1${esc(m.title)}`)
        .replace(/(<meta property="og:description" content=")[^"]*/, `$1${esc(m.description)}`)
        .replace(
          '</head>',
          `    <meta property="og:image" content="${m.image}" />\n    <meta name="theme-color" content="#0E0F12" />\n    <link rel="icon" href="${m.icon}" />\n  </head>`
        );
    },
  };
}

export default defineConfig(() => {
  const concept = (process.env.VITE_CONCEPT || '').toLowerCase();
  return {
    plugins: [
      react(),
      tailwindcss(),
      clientHead(concept),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
