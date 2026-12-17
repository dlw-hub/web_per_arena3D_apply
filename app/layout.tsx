import type { Metadata } from 'next';
import '@fontsource-variable/manrope';
import '@fontsource-variable/space-grotesk';
import './globals.css';

const title = 'S4-Tech | AI Model Training & Intelligent Applications';
const description = 'S4-Tech brings human expertise to AI model training, data annotation, AI-powered application development, and digital marketplaces.';
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const metadata: Metadata = {
  title,
  description,
  applicationName: 'S4-Tech',
  ...(siteUrl ? { metadataBase: new URL(siteUrl), alternates: { canonical: '/' } } : {}),
  openGraph: {
    title,
    description,
    siteName: 'S4-Tech',
    type: 'website',
    ...(siteUrl ? { url: '/', images: [{ url: '/intelligence-orb.webp', width: 1536, height: 1024, alt: 'S4-Tech blue intelligence orb' }] } : {}),
  },
  twitter: { card: siteUrl ? 'summary_large_image' : 'summary', title, description, ...(siteUrl ? { images: ['/intelligence-orb.webp'] } : {}) },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
