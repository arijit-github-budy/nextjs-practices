import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';
 
export default createMiddleware({
  ...routing,
  localeDetection: true, // Enable automatic locale detection
  alternateLinks: false // Disable alternate links for cleaner URLs
});
 
export const config = {
  matcher: [
    '/((?!api|_next|_vercel|.*\\..*).*)'
  ]
};