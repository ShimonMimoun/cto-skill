import type { Metadata } from 'next';
import './globals.css';
import { Providers } from '@/components/Providers';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

export const metadata: Metadata = {
  title: {
    default: 'CTO Hub — Community AI Assets for Modern Engineers',
    template: '%s | CTO Hub',
  },
  description:
    'Discover, share, and deploy community-proven AI hooks, steering files, MCP servers, powers, and agents. The definitive hub for CTO-grade AI engineering.',
  keywords: ['AI', 'hooks', 'MCP', 'steering files', 'powers', 'agents', 'AI development', 'CTO'],
  authors: [{ name: 'CTO Hub Community' }],
  metadataBase: new URL(process.env.NEXTAUTH_URL || 'http://localhost:3000'),
  openGraph: {
    type: 'website',
    title: 'CTO Hub — Community AI Assets',
    description: 'Discover and share community-proven AI engineering assets',
    siteName: 'CTO Hub',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CTO Hub',
    description: 'Discover and share community-proven AI engineering assets',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        <Providers>
          <div className="app-wrapper" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
            <Navbar />
            <main style={{ flex: 1, paddingTop: 'var(--navbar-height)' }}>
              {children}
            </main>
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  );
}
