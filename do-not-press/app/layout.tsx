import type { Metadata, Viewport } from 'next';
import './globals.css';

const vercelProductionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const siteOrigin =
  process.env.NEXT_PUBLIC_SITE_ORIGIN ??
  (vercelProductionHost ? `https://${vercelProductionHost}` : 'http://localhost:3000');

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: 'DO NOT PRESS — An Interactive Catastrophe',
  description:
    'A seven-act browser catastrophe disguised as one very pressable button.',
  openGraph: {
    title: 'DO NOT PRESS',
    description: 'One button. Seven terrible decisions. You know what to do.',
    type: 'website',
    images: [
      {
        url: '/og.png',
        width: 1774,
        height: 887,
        alt: 'DO NOT PRESS — One button. Seven terrible decisions.',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DO NOT PRESS',
    description: 'One button. Seven terrible decisions. You know what to do.',
    images: ['/og.png'],
  },
};

export const viewport: Viewport = {
  themeColor: '#070807',
  colorScheme: 'dark',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
