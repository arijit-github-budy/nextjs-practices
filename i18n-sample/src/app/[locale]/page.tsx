'use client';

import { useTranslations } from "next-intl";
import { useParams } from 'next/navigation';

export default function Home() {
  const params = useParams();
  const locale = params.locale as string;
  const t = useTranslations('HomePage');
  
  
  return (
    <div style={{ padding: '20px', border: '2px solid green' }}>
      <p><strong>Locale from URL:</strong> {locale}</p>
      <p><strong>Title:</strong> {t('title')}</p>
      <p><strong>Description:</strong> {t('description')}</p>
      <hr />
      <div>Main page content</div>
    </div>
  );
}