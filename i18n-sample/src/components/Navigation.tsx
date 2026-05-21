'use client';

import { useTranslations } from "next-intl";
import { useParams } from 'next/navigation';
import Link from 'next/link';

export default function Navigation() {
  const params = useParams();
  const locale = params.locale as string;
  const t = useTranslations('Navigation');
  const slugT = useTranslations('routes');

  
  return (
    <nav style={{ 
      padding: '10px', 
      background: '#e0e0e0', 
      marginBottom: '10px',
      borderBottom: '1px solid #ccc'
    }}>
      <div style={{ display: 'flex', gap: '20px' }}>
        <Link href={`/${locale}`} style={{ textDecoration: 'none', color: '#333' }}>
          {t('home')}
        </Link>
        <Link href={`/${locale}/${slugT('about')}`} style={{ textDecoration: 'none', color: '#333' }}>
          {t('about')}
        </Link>
        <Link href={`/${locale}/${slugT('contact')}`} style={{ textDecoration: 'none', color: '#333' }}>
          {t('contact')}
        </Link>
      </div>
    </nav>
  );
}
