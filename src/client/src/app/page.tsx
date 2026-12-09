import type { Metadata } from 'next';
import PortfolioGrid from '../components/PortfolioGrid';
import { profileSchema, siteTitle, siteDescription } from '../lib/site';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
  openGraph: { url: '/', title: siteTitle, description: siteDescription, type: 'profile', images: [{ url: '/opengraph-image', width: 1200, height: 630 }] },
};

export default function HomePage() {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profileSchema).replace(/</g, '\\u003c') }} />
    <PortfolioGrid />
  </>;
}
