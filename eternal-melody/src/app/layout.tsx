import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Eternal Melody — A Cinematic Love Story',
  description:
    'An unforgettable premium romantic web experience combining music, photography, and cinematic animations.',
  keywords: ['love', 'music', 'romantic', 'cinematic', 'eternal melody'],
  authors: [{ name: 'Eternal Melody' }],
  openGraph: {
    title: 'Eternal Melody',
    description: 'A cinematic love story experience',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Eternal Melody',
    description: 'A cinematic love story experience',
  },
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: '#000000',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="lenis lenis-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="bg-black text-white antialiased noise">
        {children}
      </body>
    </html>
  );
}
