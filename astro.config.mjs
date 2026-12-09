import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://webinoo.online',
  trailingSlash: 'always',
  build: {
    inlineStylesheets: 'always',
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
      serialize(item) {
        const portrait = 'https://webinoo.online/khaled/khaled-portrait.webp';
        const card = 'https://webinoo.online/khaled/khaled-og.jpg';
        if (item.url === 'https://webinoo.online/khaled/') {
          item.img = [
            { url: portrait, title: 'خالد تميم', caption: 'خالد تميم - صورة شخصية' },
            { url: card, title: 'خالد تميم', caption: 'خالد تميم' },
          ];
        } else if (item.url === 'https://webinoo.online/en/khaled/') {
          item.img = [
            { url: portrait, title: 'Khaled Tamim', caption: 'Khaled Tamim - portrait' },
            { url: card, title: 'Khaled Tamim', caption: 'Khaled Tamim' },
          ];
        }
        return item;
      },
    }),
  ],
  i18n: {
    defaultLocale: 'ar',
    locales: ['ar', 'en'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
});
