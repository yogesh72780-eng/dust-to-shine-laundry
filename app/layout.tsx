import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://thelaundrysolutionz.com'),

  title: {
    default:
      'Dust To Shine Laundry & Drycleaners | Laundry Service in Jaipur',
    template: '%s | Dust To Shine Laundry',
  },

  description:
    'Professional laundry and dry cleaning in Jaipur. Wash & Fold, Wash & Iron, Dry Cleaning, Shoe, Sofa, Carpet, Blanket, Curtain and Car Interior Cleaning with doorstep pickup and delivery.',

  keywords: [
    'Laundry Service Jaipur',
    'Laundry Service Mansarovar',
    'Laundry Near Me Jaipur',
    'Best Laundry Jaipur',
    'Dry Cleaning Jaipur',
    'Dry Cleaner Mansarovar',
    'Wash and Fold Jaipur',
    'Wash and Iron Jaipur',
    'Shoe Cleaning Jaipur',
    'Sofa Cleaning Jaipur',
    'Carpet Cleaning Jaipur',
    'Blanket Cleaning Jaipur',
    'Curtain Cleaning Jaipur',
    'Car Interior Cleaning Jaipur',
    'Express Laundry Jaipur',
    'Dust To Shine Laundry',
    'Laundry Near Poddar International College',
  ],

  authors: [
    {
      name: 'Dust To Shine Laundry & Drycleaners',
    },
  ],

  creator: 'Dust To Shine Laundry & Drycleaners',

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },

  alternates: {
    canonical: 'https://thelaundrysolutionz.com',
  },

  openGraph: {
    title: 'Dust To Shine Laundry & Drycleaners | Jaipur',
    description:
      'Professional laundry, dry cleaning and specialty cleaning services with doorstep pickup and delivery in Jaipur.',
    url: 'https://thelaundrysolutionz.com',
    siteName: 'Dust To Shine Laundry & Drycleaners',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: '/logo.png',
        width: 1200,
        height: 630,
        alt: 'Dust To Shine Laundry & Drycleaners Jaipur',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Dust To Shine Laundry & Drycleaners | Jaipur',
    description:
      'Professional laundry and dry cleaning services with doorstep pickup and delivery in Jaipur.',
    images: ['/logo.png'],
  },

  category: 'Laundry and Dry Cleaning',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN">
      <body className={inter.className}>{children}</body>
    </html>
  );
}