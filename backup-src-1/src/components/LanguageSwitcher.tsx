'use client';

import { useParams, useRouter, usePathname } from 'next/navigation';
import { routing } from '../../i18n/routing';
import { translatePath } from '../lib/route-translator';
import { type Locale } from '../../i18n/routing';

const languageNames = {
  en: 'English',
  de: 'Deutsch',
  fr: 'Français',
  it: 'Italiano'
};

export default function LanguageSwitcher() {
  const params = useParams();
  const router = useRouter();
  const pathname = usePathname();
  const currentLocale = params.locale as string;

  const handleLanguageChange = (newLocale: string) => {
    // Save the new language preference
    localStorage.setItem('preferred-language', newLocale);
    
    try {
      // Get the full current URL including query string
      const currentUrl = window.location.pathname + window.location.search;
      
      // Translate the current path to the new language
      const translatedPath = translatePath(
        currentUrl, 
        currentLocale as Locale, 
        newLocale as Locale
      );
      
      // Navigate to the translated path
      router.push(translatedPath);
    } catch (error) {
      console.error('Error translating path:', error);
      // Fallback: just change the locale and preserve query string
      const currentUrl = window.location.pathname + window.location.search;
      const pathWithoutLocale = currentUrl.replace(`/${currentLocale}`, '');
      const fallbackPath = `/${newLocale}${pathWithoutLocale}`;
      router.push(fallbackPath);
    }
  };

  return (
    <div style={{ 
      position: 'fixed', 
      top: '10px', 
      right: '10px', 
      zIndex: 1000,
      background: 'white',
      padding: '10px',
      border: '1px solid #ccc',
      borderRadius: '5px',
      boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
    }}>
      <label htmlFor="language-select" style={{ marginRight: '10px', fontWeight: 'bold' }}>
        Language:
      </label>
      <select
        id="language-select"
        value={currentLocale}
        onChange={(e) => handleLanguageChange(e.target.value)}
        style={{
          padding: '5px',
          borderRadius: '3px',
          border: '1px solid #ccc'
        }}
      >
        {routing.locales.map((locale) => (
          <option key={locale} value={locale}>
            {languageNames[locale as keyof typeof languageNames]} ({locale})
          </option>
        ))}
      </select>
    </div>
  );
}
