import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  metadataBase: new URL('https://dusttoshinelaundry.com'),

  title: {
    default:
      'Dust To Shine Laundry & Drycleaners | Best Laundry Service in Jaipur',
    template: '%s | Dust To Shine Laundry',
  },

  description:
    'Premium laundry, dry cleaning, wash & fold, wash & iron, shoe cleaning, sofa cleaning, carpet cleaning, curtain cleaning, blanket cleaning with free pickup and delivery in Jaipur.',

  keywords: [
    'Laundry Service Jaipur',
    'Laundry Mansarovar',
    'Best Laundry Jaipur',
    'Dry Cleaning Jaipur',
    'Laundry Near Me',
    'Wash and Fold Jaipur',
    'Wash and Iron Jaipur',
    'Shoe Cleaning Jaipur',
    'Blanket Dry Cleaning Jaipur',
    'Curtain Cleaning Jaipur',
    'Carpet Cleaning Jaipur',
    'Sofa Cleaning Jaipur',
    'Dust To Shine Laundry',
    'Laundry Near Poddar International College',
    'Express Laundry Jaipur',
    'Same Day Laundry Jaipur',
  ],

  authors: [{ name: 'Dust To Shine Laundry & Drycleaners' }],

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: 'Dust To Shine Laundry & Drycleaners',
    description:
      'Premium Laundry & Dry Cleaning Services in Jaipur with Free Pickup & Delivery.',
    url: 'https://dusttoshinelaundry.com',
    siteName: 'Dust To Shine Laundry',
    locale: 'en_IN',
    type: 'website',
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Dust To Shine Laundry & Drycleaners',
    description: 'Premium Laundry & Dry Cleaning Services in Jaipur.',
  },

  alternates: {
    canonical: 'https://dusttoshinelaundry.com',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
