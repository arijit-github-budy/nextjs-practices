import { type Locale } from '../../i18n/routing';
import { ROUTE_MAPPINGS } from "./constants";

// Route translation that properly handles translated slugs
export function translatePath(
  currentPath: string, 
  currentLocale: Locale, 
  targetLocale: Locale
): string {
  // Separate path and query string
  const [pathPart, queryString] = currentPath.split('?');
  const queryPart = queryString ? `?${queryString}` : '';
  
  // Remove leading slash and split path
  const pathSegments = pathPart.replace(/^\//, '').split('/');
  
  // If it's just the locale (home page)
  if (pathSegments.length === 1 && pathSegments[0] === currentLocale) {
    return `/${targetLocale}` + queryPart;
  }
  
  // If it's locale + slug, translate the slug
  if (pathSegments.length === 2 && pathSegments[0] === currentLocale) {
    const currentSlug = pathSegments[1];
    
    // Find which route key this slug corresponds to in current locale
    const currentMappings = ROUTE_MAPPINGS[currentLocale];
    const targetMappings = ROUTE_MAPPINGS[targetLocale];
    
    if (currentMappings && targetMappings) {
      // Find the route key for current slug
      const routeKey = Object.keys(currentMappings).find(
        key => currentMappings[key as keyof typeof currentMappings] === currentSlug
      );
      
      if (routeKey && targetMappings[routeKey as keyof typeof targetMappings]) {
        // Translate to target locale slug
        const translatedSlug = targetMappings[routeKey as keyof typeof targetMappings];
        return `/${targetLocale}/${translatedSlug}` + queryPart;
      }
    }
    
    // Fallback: just change the locale
    return `/${targetLocale}/${currentSlug}` + queryPart;
  }
  
  // For any other path structure, just change the locale
  const translatedPath = pathPart.replace(`/${currentLocale}`, `/${targetLocale}`);
  return translatedPath + queryPart;
}
