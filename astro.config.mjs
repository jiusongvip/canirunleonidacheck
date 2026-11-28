// @ts-check
import { defineConfig } from 'astro/config';

// Static prerender only (Cloudflare free tier): plain HTML at build time,
// no server functions. Canonical site is the future production domain;
// the preview deployment is kept noindex until launch (see index.astro).
export default defineConfig({
  site: 'https://canirunleonidacheck.com',
  output: 'static',
  compressHTML: false,
});
