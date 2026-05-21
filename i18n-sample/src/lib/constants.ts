// Centralized route configuration
export const ROUTE_CONFIG = {
    about: {
      component: () => import('../app/[locale]/about/page'),
      // Add more metadata here if needed
    },
    contact: {
      component: () => import('../app/[locale]/contact/page'),
    },
  } as const;

  // Route mapping for slug translation
export const ROUTE_MAPPINGS = {
    en: { about: 'about', contact: 'contact' },
    de: { about: 'ueber-uns', contact: 'kontakt' },
    fr: { about: 'a-propos', contact: 'contact' },
    it: { about: 'chi-siamo', contact: 'contatti' }
  } as const;