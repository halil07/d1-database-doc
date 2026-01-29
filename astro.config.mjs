// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

import cloudflare from '@astrojs/cloudflare';

// https://astro.build/config
export default defineConfig({
  site: 'https://d1-docs.halil07.dev',

  integrations: [
      starlight({
          // Site kimliği
          title: 'D1 Dökümantasyonu',
          description: 'Modern, full-stack React framework\'ü öğrenin. File-based routing, server functions, state management ve daha fazlası ile güçlü web uygulamaları geliştirin.',
          logo: {
              src: './src/assets/logo.svg',
              replacesTitle: true,
          },
          // Favicon
          favicon: './public/favicon.svg',

          // Navigasyon
          sidebar: [
              {
                  label: 'Giriş',
                  autogenerate: { directory: 'd1-database' },
              },
          ],

          // Sosyal medya
          social: [
              {
                  icon: 'github',
                  label: 'GitHub',
                  href: 'https://github.com/halil07/d1-docs',
              },
          ],

          // Edit butonu
          editLink: {
              baseUrl: 'https://github.com/halil07/d1-docs',
          },
      }),
	],

  adapter: cloudflare(),
});