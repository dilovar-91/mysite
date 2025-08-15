// middleware.ts
import withInternationalization  from 'next-intl/middleware';

export default withInternationalization({
  locales: ['en', 'ru', 'tg'],
  defaultLocale: 'ru',
  localePrefix: 'always' // URLs will always have prefix: /en, /ru, /tg
});