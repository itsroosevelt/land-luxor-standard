import { CookieNotice } from '@/components/legal/CookieNotice';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '../../i18n/routing';

import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import { HideOnConnect } from '../../components/layout/HideOnConnect';
import { WalletContextProvider } from '../../components/providers/WalletContextProvider';
import '../globals.css';
import { Montserrat, Outfit } from 'next/font/google';

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-montserrat',
  weight: ['300', '400', '500', '600'],
  display: 'swap',
});

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  weight: ['300', '400', '500', '600'],
  display: 'swap',
});

import { getTranslations } from 'next-intl/server';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Metadata' });

  return {
    title: t('title'),
    description: t('description'),
    // No title or description here: each page's own are used when it is shared.
    openGraph: {
      url: './',
      siteName: 'Luxor Standard',
      type: 'website',
      images: [{ url: '/images/og.png', width: 1200, height: 630, alt: 'Luxor Standard (LXR)' }],
    },
    twitter: {
      card: 'summary_large_image',
      images: ['/images/og.png'],
    },
    metadataBase: new URL('https://www.luxorstandard.com'),
    // './' resolves to each page's own address. The language alternates are sent by the middleware (Link header).
    alternates: {
      canonical: './',
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  };
}

import Script from 'next/script';

export default async function LocaleLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  // Ensure that the incoming `locale` is valid
  if (!routing.locales.includes(locale as any)) {
    notFound();
  }

  // Providing all messages to the client
  // side is the easiest way to get started
  const messages = await getMessages();

  const GA_ID = 'G-R7LJFYLE4R';

  return (
    <html lang={locale} className="dark">
      <head>
        {/* Google tag (gtag.js) */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('consent', 'default', { analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
            gtag('js', new Date());
            gtag('config', '${GA_ID}');
          `}
        </Script>
      </head>
      <body className={`${montserrat.variable} ${outfit.variable} ${montserrat.className} bg-black text-white min-h-screen flex flex-col font-sans`}>
        <WalletContextProvider>
          <NextIntlClientProvider messages={messages}>
            <HideOnConnect><Navbar /></HideOnConnect>
            <main className="flex-grow pt-16">
              {children}
            </main>
            <HideOnConnect><Footer /></HideOnConnect>
            <CookieNotice />
          </NextIntlClientProvider>
        </WalletContextProvider>
      </body>
    </html>
  );
}
