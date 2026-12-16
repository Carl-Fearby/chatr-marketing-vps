import type { Metadata } from 'next';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://chatr-app.online';

const TITLE = 'Support Platform — Mobile Live Visitors, PWA & Notifications';
const DESCRIPTION =
  'A complete live support platform: mobile-compatible Live Visitors, visitor journey, device and location context, live draft bubbles, offline auto-replies, unread conversation cues, rich replies, browser push and macOS visitor alerts, and an installable PWA.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    type: 'website',
    title: TITLE,
    description: DESCRIPTION,
    url: SITE_URL + '/support',
    images: [{ url: SITE_URL + '/screenshots/45-admin-contacts.png', width: 1200, height: 900, alt: 'Chatr Live Visitors support workspace' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: [SITE_URL + '/screenshots/45-admin-contacts.png'],
  },
  alternates: { canonical: SITE_URL + '/support' },
};

const supportJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'Chatr Support Platform',
  description: DESCRIPTION,
  url: SITE_URL + '/support',
  isPartOf: { '@type': 'WebSite', name: 'Chatr', url: SITE_URL },
  about: [
    'Live visitor tracking',
    'Real-time customer support chat',
    'Visitor draft previews',
    'Unread conversation alerts',
    'Offline auto-reply',
    'Mobile support workspace',
    'Installable progressive web app',
    'Browser push and macOS notifications',
  ],
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(supportJsonLd) }} />
      {children}
    </>
  );
}
