import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import './globals.css'

export const metadata: Metadata = {
  title: 'BAVLIV LUXE - Premium Fashion Solutions & Bespoke Styling Services',
  description: 'BAVLIV LUXE PRIVATE LIMITED - Premium fashion solutions and bespoke styling services by Sreenath Mikhael & Hiba Bava. Custom wedding tuxedos, personal wardrobe consulting, and made-to-measure garments.',
  keywords: 'luxury fashion, bespoke styling, custom tuxedos, wardrobe consulting, fashion design, BAVLIV LUXE',
  authors: [{ name: 'BAVLIV LUXE PRIVATE LIMITED' }],
  creator: 'BAVLIV LUXE PRIVATE LIMITED',
  publisher: 'BAVLIV LUXE PRIVATE LIMITED',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://bavliv-luxe-portfolio-7nihcvgbq-anandus-projects-0ccc8fe6.vercel.app'),
  openGraph: {
    title: 'BAVLIV LUXE - Premium Fashion Solutions',
    description: 'Premium fashion solutions and bespoke styling services by Sreenath Mikhael & Hiba Bava.',
    url: 'https://bavliv-luxe-portfolio-7nihcvgbq-anandus-projects-0ccc8fe6.vercel.app',
    siteName: 'BAVLIV LUXE',
    images: [
      {
        url: '/images/founders.jpg',
        width: 1200,
        height: 630,
        alt: 'BAVLIV LUXE Founders',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BAVLIV LUXE - Premium Fashion Solutions',
    description: 'Premium fashion solutions and bespoke styling services.',
    images: ['/images/founders.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
    userScalable: false,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <style>{`
html {
  font-family: ${GeistSans.style.fontFamily};
  --font-sans: ${GeistSans.variable};
  --font-mono: ${GeistMono.variable};
}
        `}</style>
      </head>
      <body>{children}</body>
    </html>
  )
}
