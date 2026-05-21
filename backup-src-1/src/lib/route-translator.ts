import { type Locale } from '../../i18n/routing';

// Route mapping configuration - this should match your translation files
const ROUTE_MAPPINGS = {
  en: {
    about: 'about',
    contact: 'contact'
  },
  de: {
    about: 'ueber-uns',
    contact: 'kontakt'
  },
  fr: {
    about: 'a-propos',
    contact: 'kontakt' // Note: You changed this to 'kontakt' in your translation file
  },
  it: {
    about: 'chi-siamo',
    contact: 'contatti'
  }
} as const;

// Helper function to get the route key from a translated slug
export function getRouteKeyFromSlug(slug: string, locale: Locale): string | null {
  const mappings = ROUTE_MAPPINGS[locale];
  if (!mappings) return null;
  
  // Find which route key matches this translated slug
  const matchedKey = Object.keys(mappings).find((key) => mappings[key as keyof typeof mappings] === slug);
  
  return matchedKey || null;
}

// Helper function to get translated slug for a route key
export function getTranslatedSlug(routeKey: string, locale: Locale): string | null {
  const mappings = ROUTE_MAPPINGS[locale];
  if (!mappings) return null;
  
  return mappings[routeKey as keyof typeof mappings] || null;
}

// Main function to translate a path from one locale to another
export function translatePath(
  currentPath: string, 
  currentLocale: Locale, 
  targetLocale: Locale
): string {
  try {
    // Separate path and query string
    const [pathPart, queryString] = currentPath.split('?');
    const queryPart = queryString ? `?${queryString}` : '';
    
    // Remove leading slash and split path
    const pathSegments = pathPart.replace(/^\//, '').split('/');
    
    let translatedPath = '';
    
    // If it's just the locale (home page)
    if (pathSegments.length === 1 && pathSegments[0] === currentLocale) {
      translatedPath = `/${targetLocale}`;
    }
    // If it's locale + slug
    else if (pathSegments.length === 2 && pathSegments[0] === currentLocale) {
      const currentSlug = pathSegments[1];
      
      // Get the route key from current slug
      const routeKey = getRouteKeyFromSlug(currentSlug, currentLocale);
      
      if (routeKey) {
        // Get the translated slug for target locale
        const translatedSlug = getTranslatedSlug(routeKey, targetLocale);
        
        if (translatedSlug) {
          translatedPath = `/${targetLocale}/${translatedSlug}`;
        } else {
          // Fallback: just change the locale
          translatedPath = pathPart.replace(`/${currentLocale}`, `/${targetLocale}`);
        }
      } else {
        // Fallback: just change the locale
        translatedPath = pathPart.replace(`/${currentLocale}`, `/${targetLocale}`);
      }
    }
    // For any other path structure, just change the locale
    else {
      translatedPath = pathPart.replace(`/${currentLocale}`, `/${targetLocale}`);
    }
    
    // Return the translated path with preserved query string
    return translatedPath + queryPart;
    
  } catch (error) {
    console.error('Error translating path:', error);
    // Fallback: just change the locale and preserve query string
    const [pathPart, queryString] = currentPath.split('?');
    const queryPart = queryString ? `?${queryString}` : '';
    const fallbackPath = pathPart.replace(`/${currentLocale}`, `/${targetLocale}`);
    return fallbackPath + queryPart;
  }
}
