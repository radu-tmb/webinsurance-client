import Providers from './providers';
import '@ant-design/v5-patch-for-react-19';
import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import Head from 'next/head';

import Wrapper from '@/components/layout/Wrapper';
import '@/lib/insurance';
import '@/styles/globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://webinsurance.ro'),
  manifest: '/site.webmanifest',
  title: 'WebInsurance - Asigurări online',
  description:
    'Asigurări online - Asigurări RCA, CASCO, locuință, viață, travel și multe altele. Prețuri competitive și servicii profesionale.',
  keywords:
    'asigurări, RCA, CASCO, locuință, viață, travel, business, online, România',
  openGraph: {
    title: 'WebInsurance - Asigurări online',
    description:
      'Asigurări online - Asigurări RCA, CASCO, locuință, viață, travel și multe altele. Prețuri competitive și servicii profesionale.',
    type: 'website',
    url: 'https://webinsurance.ro',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="canonical" href="https://webinsurance.ro" />
        <link rel="icon" href="./favicon.ico" />
      </Head>

      <html lang="en">
        <body
          className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        >
          <Providers>
            <Wrapper>{children}</Wrapper>
          </Providers>
        </body>
      </html>
    </>
  );
}
