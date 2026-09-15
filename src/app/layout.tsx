import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { AccentThemeProvider, ThemeProvider } from '@/components/theme-provider';
import { ExitDialogProvider } from '@/components/exit-dialog-provider';
import TitleBar from '@/components/titlebar';

// Optimize font loading with next/font
const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
  preload: true,
  // Only load the weights we actually use
  weight: ['400', '500', '600', '700'],
});

export const metadata: Metadata = {
  title: 'EasyDist',
  description: 'Accelerate your software distribution',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fafafa' },
    { media: '(prefers-color-scheme: dark)', color: '#1f1f23' },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} dark`} style={{ colorScheme: 'dark', backgroundColor: '#1f1f23' }}>
      <head>
        {/* Preconnect to external image domains for faster loading */}
        <link rel="preconnect" href="https://images.unsplash.com" />
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
      </head>
      <body className={`${inter.className} antialiased`} style={{ backgroundColor: '#1f1f23' }} suppressHydrationWarning>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <AccentThemeProvider>
            <ExitDialogProvider>
              <div className="flex flex-col h-screen w-screen overflow-hidden">
                <TitleBar />
                <div className="flex-1 min-h-0 w-full overflow-hidden relative">
                  {children}
                </div>
              </div>
              <Toaster />
            </ExitDialogProvider>
          </AccentThemeProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
