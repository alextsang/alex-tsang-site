import { defineConfig } from 'astro/config';

export default defineConfig({
  // 正式站點使用自訂網域；CF_PAGES_URL 在 Pages build 時會指向 pages.dev，
  // 會令 canonical/hreflang 指錯地方，因此不再優先使用。
  // 如需為預覽環境覆寫，可在 build 時設定 SITE_URL。
  site: process.env.SITE_URL ?? 'https://alextsanghk.com',
  output: 'static',
});
