// // app/[locale]/[slug]/page.tsx
// import { notFound, redirect } from 'next/navigation';
// import { getTranslations } from 'next-intl/server';
// import { type Locale } from '../../../../i18n/routing';

// export default async function SlugRouter({
//   params,
// }: {
//   params: { locale: Locale; slug: string };
// }) {
//   const { locale, slug } = params;

//   const t = await getTranslations({ locale, namespace: 'routes' });

//   const knownRoutes = ['about']; // Add more keys here

//   // Match: which key matches this translated slug?
//   const matchedKey = knownRoutes.find((key) => t(key) === slug);

//   if (!matchedKey) {
//     notFound();
//   }

//   // Redirect to the actual route
//   redirect(`/${locale}/${matchedKey}`);
// }


import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import { type Locale } from '../../../../i18n/routing';
import { getRouteKeys, loadRouteComponent } from '../../../lib/routes';

export default async function TranslatedSlugPage({
  params,
}: {
  params: { locale: Locale; slug: string };
}) {
  const { locale, slug } = await params;
  
  try {
    // Get translations for the current locale
    const t = await getTranslations({ locale, namespace: 'routes' });
    
    // Get all available route keys dynamically
    const availableRoutes = getRouteKeys();
    
    // Find matching route key by comparing translated slug
    const matchedKey = availableRoutes.find((key) => t(key) === slug);
    
    if (!matchedKey) {
      notFound();
    }
    
    // Dynamically load the component using centralized config
    const PageComponent = await loadRouteComponent(matchedKey);
    
    return <PageComponent />;
    
  } catch (error) {
    console.error('Error in TranslatedSlugPage:', error);
    notFound();
  }
}
