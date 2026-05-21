import { getRequestConfig } from 'next-intl/server';
import { routing } from './routing';
 
export default getRequestConfig(async ({ requestLocale }) => {
  let locale = await requestLocale;
 
  // Ensure that a valid locale is used
  if (!locale || !routing.locales.includes(locale as any)) {
    locale = routing.defaultLocale;
  }

  // Load messages for the locale
  let messages;
  try {
    messages = (await import(`../locales/${locale}/translation.json`)).default;
  } catch (error) {
    console.error('Error loading messages for locale:', locale, error);
    // Fallback to default locale messages if the requested locale fails
    try {
      messages = (await import(`../locales/${routing.defaultLocale}/translation.json`)).default;
    } catch (fallbackError) {
      console.error('Error loading fallback messages:', fallbackError);
      messages = {};
    }
  }
 
  return {
    locale,
    messages
  };
});