import type { Metadata } from 'next';
import '@fontsource-variable/manrope';
import '@fontsource-variable/space-grotesk';
import './globals.css';

const title = 'Darren — Teaching machines to think twice';
const description = 'Darren’s personal portfolio exploring software engineering, AI model training, intelligent applications, digital marketplaces, and emerging technology.';
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const metadata: Metadata = {
  title,
  description,
  applicationName: 'Darren',
  ...(siteUrl ? { metadataBase: new URL(siteUrl), alternates: { canonical: '/' } } : {}),
  openGraph: {
    title,
    description,
    siteName: 'Darren',
    type: 'website',
    ...(siteUrl ? { url: '/', images: [{ url: '/darren-team.webp', width: 1448, height: 1086, alt: 'Darren working with a team' }] } : {}),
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
