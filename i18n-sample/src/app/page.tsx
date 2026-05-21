import { redirect } from 'next/navigation';
import { routing } from '../../i18n/routing';
import { headers } from 'next/headers';

export default async function RootPage() {
  // Get the Accept-Language header from the request
  const headersList = await headers();
  const acceptLanguage = headersList.get('accept-language') || '';
console.warn('acceptLanguage', acceptLanguage);
  // Parse the Accept-Language header to get preferred languages
  const languages = acceptLanguage
    .split(',')
    .map(lang => {
      const [locale, qValue] = lang.trim().split(';q=');
      return {
        locale: locale.split('-')[0], // Extract language code (e.g., 'de-DE' -> 'de')
        quality: qValue ? parseFloat(qValue) : 1.0
      };
    })
    .sort((a, b) => b.quality - a.quality); // Sort by quality (preference)
  
  // Find the first supported language
  const preferredLanguage = languages.find(lang => 
    routing.locales.includes(lang.locale as any)
  )?.locale;
  
  // Use the preferred language or fallback to default
  const targetLocale = preferredLanguage || routing.defaultLocale;
  
  redirect(`/${targetLocale}`);
}
