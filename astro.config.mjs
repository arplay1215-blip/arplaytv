import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://arplaytv.vercel.app',
  output: 'static',
  integrations: [tailwind({ applyBaseStyles: false })],
});
