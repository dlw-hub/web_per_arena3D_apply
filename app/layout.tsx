import type { Metadata } from 'next';
import '@fontsource-variable/manrope';
import '@fontsource-variable/space-grotesk';
import './globals.css';

const title = 'Darren | Software Engineering & AI Model Training';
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
    ...(siteUrl ? { url: '/', images: [{ url: '/darren-speaking.webp', width: 1600, height: 900, alt: 'Darren presenting AI and software engineering' }] } : {}),
  },
  twitter: { card: siteUrl ? 'summary_large_image' : 'summary', title, description, ...(siteUrl ? { images: ['/darren-speaking.webp'] } : {}) },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
