import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ['en', 'de', 'fr', 'it'],
  defaultLocale: 'en',
  localeDetection: true,
  localePrefix: 'as-needed' // This allows / to redirect to /en, but keeps other locales prefixed
});

export type Locale = (typeof routing.locales)[number];