import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] })
const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'Hadaf Pro Academy - Elite Football Training Programs',
  description: 'Master world-class football coaching with our elite training programs. Develop technical skills, tactical intelligence, and competitive mindset.',
  generator: 'v0.app',
  keywords: 'football academy, online football training, football coaching, skill development, football programs, youth football, professional training',
  authors: [{ name: 'Hadaf Pro Academy' }],
  metadataBase: new URL('https://hadafpro.academy'),
  alternates: {
    canonical: 'https://hadafpro.academy',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://hadafpro.academy',
    title: 'Hadaf Pro Academy - Elite Football Training',
    description: 'Master world-class football with expert coaches and proven training methodologies',
    siteName: 'Hadaf Pro Academy',
    images: [
      {
        url: 'https://hadafpro.academy/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Hadaf Pro Academy - Elite Football Training',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hadaf Pro Academy',
    description: 'Elite Football Training Programs',
    images: ['https://hadafpro.academy/twitter-image.jpg'],
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
  robots: {
    index: true,
    follow: true,
    'max-image-preview': 'large',
    'max-snippet': -1,
    'max-video-preview': -1,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  minimumScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#001a4d' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        {/* Security headers via headers.js, but adding CSP meta tag for additional protection */}
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta name="format-detection" content="telephone=no" />
        {/* Preconnect to external domains */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* DNS Prefetch for better performance */}
        <link rel="dns-prefetch" href="https://api.sanity.io" />
        <link rel="dns-prefetch" href="https://cdn.sanity.io" />
      </head>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && (
          <>
            <Analytics />
            <SpeedInsights />
          </>
        )}
      </body>
    </html>
  )
}
