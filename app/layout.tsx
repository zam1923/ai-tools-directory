import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const inter = Inter({ subsets: ['latin'], display: 'swap' })

export const metadata: Metadata = {
  title: {
    default: 'AI Tool Weekly — Find the Best AI Tools for Any Task',
    template: '%s | AI Tool Weekly',
  },
  description: 'Discover and compare 200+ AI tools. Find the perfect AI tool for your profession, with detailed reviews, pricing comparisons, and alternatives.',
  metadataBase: new URL('https://aitoolweekly.vercel.app'),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'AI Tool Weekly',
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
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={inter.className}>
      <body className="bg-gray-950 text-gray-100 min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
