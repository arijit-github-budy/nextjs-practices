'use client';

import { useTranslations } from "next-intl";
import { useParams } from 'next/navigation';

export default function About() {
  const params = useParams();
  const locale = params.locale as string;
  const t = useTranslations('AboutPage');
  const navT = useTranslations('Navigation');

  
  return (
    <div style={{ padding: '20px', border: '2px solid blue' }}>
      <h1>{t('title')}</h1>
      <p><strong>Description:</strong> {t('description')}</p>
      <p><strong>Content:</strong> {t('content')}</p>
      <hr />
      <div>
        <p><strong>Locale from URL:</strong> {locale}</p>
        <p><strong>Navigation:</strong> {navT('home')} | {navT('about')}</p>
      </div>
    </div>
  );
}
