import type { Metadata } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import Chatbot from '@/components/Chatbot'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Sankeerth Sunnapu | AI/ML Engineer & Data Scientist',
  description:
    'AI/ML Engineer and Data Scientist with expertise in machine learning, NLP, and scalable data pipelines. Building intelligent systems with Python, LangChain, and modern AI tools at Cisco Systems.',
  keywords: [
    'AI Engineer',
    'ML Engineer',
    'Data Scientist',
    'Python',
    'Machine Learning',
    'NLP',
    'LangChain',
    'Sankeerth Sunnapu',
    'GenAI',
    'Data Engineering',
    'Cisco',
    'Hyderabad',
  ],
  authors: [{ name: 'Sankeerth Sunnapu' }],
  creator: 'Sankeerth Sunnapu',
  metadataBase: new URL('https://sankeerth-sunnapu.vercel.app'),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://sankeerth-sunnapu.vercel.app',
    title: 'Sankeerth Sunnapu | AI/ML Engineer & Data Scientist',
    description:
      'AI/ML Engineer and Data Scientist specializing in machine learning, NLP, and scalable data pipelines.',
    siteName: 'Sankeerth Sunnapu Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sankeerth Sunnapu | AI/ML Engineer & Data Scientist',
    description:
      'AI/ML Engineer and Data Scientist specializing in machine learning, NLP, and scalable data pipelines.',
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
    <html lang="en" className="dark scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="alternate icon" href="/favicon.ico" />
      </head>
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} font-sans bg-background text-text-primary antialiased selection:bg-primary/30 selection:text-white`}
      >
        {children}
        <Chatbot />
      </body>
    </html>
  )
}
