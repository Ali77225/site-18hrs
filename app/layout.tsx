import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import { CartDrawer } from '@/components/cart-drawer'
import { Chatbot } from '@/components/chatbot'

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: '18HRS | NOCTURNE 84 - Techwear Collection',
  description: 'De l&apos;Ombre à la Lumière. Collection NOCTURNE 84 - Vêtements techniques inspirés des conditions extrêmes des montagnes turques, décembre 1984.',
  keywords: ['techwear', 'luxury fashion', 'technical clothing', '18HRS', 'NOCTURNE 84', 'outdoor gear'],
  authors: [{ name: '18HRS' }],
  openGraph: {
    title: '18HRS | NOCTURNE 84',
    description: 'De l&apos;Ombre à la Lumière. Collection technique haute-gamme.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  themeColor: '#0A0A0A',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" className={`${inter.variable} bg-[#0A0A0A]`}>
      <body className="font-sans antialiased bg-[#0A0A0A] text-[#F5F5F5] overflow-x-hidden">
        <div className="grain min-h-screen">
          {children}
        </div>
        <CartDrawer />
        <Chatbot />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
