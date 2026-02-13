import type { Metadata, Viewport } from 'next'
import { Dancing_Script, Inter } from 'next/font/google'

import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const dancingScript = Dancing_Script({ subsets: ['latin'], variable: '--font-dancing' })

export const metadata: Metadata = {
  title: 'Dar Ke Aage Jeet Hai',
  description: 'A special surprise just for you',
}

export const viewport: Viewport = {
  themeColor: '#1a0a10',
  maximumScale: 1,
  userScalable: false,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <title>Valentine's Surprise</title>
        <link rel="icon" href="/paper-plane.png" />
      </head>
      <body className={`${inter.variable} ${dancingScript.variable} font-sans antialiased`}>{children}</body>
    </html>
  )
}
