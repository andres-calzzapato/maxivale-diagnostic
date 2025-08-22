import type { Metadata } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Diagnóstico MaxiVale 2025 - Transformación AI-First',
  description: 'Diagnóstico integral y hoja de ruta de transformación para la empresa fintech MaxiVale. Presentación visual de evaluación tecnológica, estructura organizacional e implementación de estrategia AI-First.',
  keywords: 'MaxiVale, fintech, diagnóstico, AI-First, transformación, presentación, Next.js',
  authors: [{ name: 'Equipo de Transformación MaxiVale' }],
  openGraph: {
    title: 'Diagnóstico MaxiVale 2025 - Transformación AI-First',
    description: 'Diagnóstico integral y hoja de ruta de transformación para la empresa fintech MaxiVale.',
    type: 'website',
    locale: 'es_MX',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Diagnóstico MaxiVale 2025',
    description: 'Presentación de Transformación AI-First',
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
  },
  robots: {
    index: false,
    follow: false,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className={`${inter.className} antialiased min-h-screen bg-background`}>
        <div className="relative">
          {children}
        </div>
      </body>
    </html>
  )
}
