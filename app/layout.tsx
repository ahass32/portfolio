import type { Metadata } from 'next';
import { Sora, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import CustomCursor from '@/app/components/CustomCursor';

const sora = Sora({
  variable: '--font-sora',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: '--font-jakarta',
  subsets: ['latin'],
  weight: ['400', '500', '600'],
});

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-mono-code',
  subsets: ['latin'],
  weight: ['400', '500'],
});

export const metadata: Metadata = {
  title: 'Ahmad Hassouneh — Senior Software Engineer & AI Delivery Engineer',
  description:
    'Senior Software Engineer with 7+ years building scalable web and mobile applications across Fintech, Web3, and Blockchain. Leading AI delivery at LMNTO — RAG pipelines, LLM workflows, and production-grade platforms.',
  keywords: [
    'Ahmad Hassouneh',
    'Senior Software Engineer',
    'AI Engineer',
    'Web3',
    'React',
    'Next.js',
    'Blockchain',
    'RAG',
    'LLMs',
    'Dubai',
  ],
  authors: [{ name: 'Ahmad Hassouneh' }],
  openGraph: {
    title: 'Ahmad Hassouneh — Senior Software Engineer',
    description:
      'Building AI-powered products, Web3 platforms, and scalable frontends.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${sora.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
