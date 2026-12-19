import type { Metadata } from 'next';
import { Fraunces, Nunito } from 'next/font/google';
import { Nav } from '@/components/Nav';
import { Hero } from '@/components/Hero';
import { Flavors } from '@/components/Flavors';
import { Story } from '@/components/Story';
import { Locations } from '@/components/Locations';
import { Footer } from '@/components/Footer';
import './globals.css';

const fraunces = Fraunces({
  subsets: ['latin'],
  weight: ['500', '700'],
  variable: '--font-display',
  display: 'swap',
});

const nunito = Nunito({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-body',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Scoopwell — Small-Batch Ice Cream',
    template: '%s | Scoopwell',
  },
  description:
    'Small-batch ice cream churned fresh every morning in Portland, Oregon. Twelve flavors, no gums, no stabilizers.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${nunito.variable}`}>
      <body>
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}