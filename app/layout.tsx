import type { Metadata, Viewport } from 'next'
import './globals.css'
import { DemoProvider } from '@/context/DemoContext'

export const metadata: Metadata = {
  title: 'HealthPath — Weight Loss & Metabolic Health',
  description: 'Your personalized health transformation journey',
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&display=swap" rel="stylesheet" />
      </head>
      <body className="min-h-full antialiased">
        <DemoProvider>{children}</DemoProvider>
      </body>
    </html>
  )
}
