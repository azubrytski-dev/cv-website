import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import '../index.css';
import '../styles/global.scss';
import '../styles/Navbar.scss';
import '../styles/Layout.scss';
import Providers from './providers';
import { siteUrl, siteTitle, siteDescription } from '../lib/site';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteTitle,
  description: siteDescription,
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    type: 'profile',
    siteName: 'Andrei Zubrytski',
    locale: 'en_US',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: siteTitle }],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteTitle,
    description: siteDescription,
    images: ['/opengraph-image'],
  },
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.ico',
    apple: '/logo192.png',
  },
  manifest: '/manifest.json',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
