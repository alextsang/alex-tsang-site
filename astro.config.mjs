import { defineConfig } from 'astro/config';

export default defineConfig({
  // CF_PAGES_URL 由 Cloudflare Pages 在建置時自動注入，日後綁定自訂網域無需改碼。
  site: process.env.CF_PAGES_URL ?? 'https://alex-tsang.pages.dev',
  output: 'static',
});
