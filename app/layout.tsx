import type { Metadata } from 'next';
import '@fontsource-variable/manrope';
import '@fontsource-variable/space-grotesk';
import './globals.css';

const title = 'Altivo — Teaching machines to think twice';
const description = 'Altivo is a software and AI team working on AI model training, intelligent applications, and digital marketplaces.';
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const metadata: Metadata = {
  title,
  description,
  applicationName: 'Altivo',
  ...(siteUrl ? { metadataBase: new URL(siteUrl), alternates: { canonical: '/' } } : {}),
  openGraph: {
    title,
    description,
    siteName: 'Altivo',
    type: 'website',
    ...(siteUrl ? { url: '/', images: [{ url: '/darren-team.webp', width: 1448, height: 1086, alt: 'The Altivo team at work' }] } : {}),
  },
  twitter: { card: siteUrl ? 'summary_large_image' : 'summary', title, description, ...(siteUrl ? { images: ['/darren-team.webp'] } : {}) },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
