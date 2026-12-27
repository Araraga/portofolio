import type { Metadata } from 'next';
import './globals.css';
import { SmoothScrollProvider } from '@/components/SmoothScrollProvider';
import { AppShell } from '@/components/AppShell';
import { getSiteContent } from '@/lib/contentStore';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Arga Aryanta — Engineering & Design',
  description:
    'Portfolio of Arga Aryanta Indrafata — IoT Hardware, Full-Stack Engineering, and Product Design.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const content = getSiteContent();

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <SmoothScrollProvider>
          <AppShell profile={content.profile} projects={content.projects}>
            {children}
          </AppShell>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
