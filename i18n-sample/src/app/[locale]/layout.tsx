import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "../../../i18n/routing";
import Navigation from "../../components/Navigation";

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  // Ensure that the incoming `locale` is valid
  if (!routing.locales.includes(locale as any)) {
    notFound();
  }

  // Get messages for the specific locale
  const messages = await getMessages({ locale });
  

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <div>
        <div style={{ padding: '10px', background: '#f0f0f0', marginBottom: '10px' }}>
          Current locale: {locale}
        </div>
        <Navigation />
        {children}
      </div>
    </NextIntlClientProvider>
  );
}