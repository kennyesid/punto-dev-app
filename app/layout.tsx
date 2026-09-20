import './globals.css';
import './button.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { LanguageProvider } from '@/context/language-context';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'P.dev | Enterprise Software Development',
  description: 'Full stack software development for financial institutions and government entities. Web, Mobile, and Desktop applications with 9+ years of proven excellence.',
  metadataBase: new URL('https://pdev.dev'),
  openGraph: {
    title: 'P.dev | Enterprise Software Development',
    description: 'Full stack software development for financial institutions and government entities.',
    url: 'https://pdev.dev',
    siteName: 'P.dev',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'P.dev | Enterprise Software Development',
    description: 'Full stack software development for financial institutions and government entities.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} antialiased`}>
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
