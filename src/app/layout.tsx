import type { Metadata } from 'next';
import './globals.css';
import { ThemeProvider } from '@/providers/ThemeProvider';
import { Toaster } from '@/components/ui/toaster';

export const metadata: Metadata = {
  title: 'Our Universe',
  description: 'Our love is written in the stars...',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="galaxy-dream" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Belleza&family=Alegreya:ital,wght@0,400..900;1,400..900&family=Great+Vibes&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body antialiased">
        <div id="galaxy-container">
          <div id="nebula"></div>
          <div id="moon"></div>
        </div>
        <div id="stars-small"></div>
        <div id="stars-medium"></div>
        <div id="stars-large"></div>
        <ThemeProvider>
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
