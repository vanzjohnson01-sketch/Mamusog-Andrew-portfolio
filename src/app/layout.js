import { Analytics } from '@vercel/analytics/next'
import { Bebas_Neue, Inter, JetBrains_Mono } from 'next/font/google'
import Providers from '@/components/layout/Providers'
import { openGraphImage } from '@/data/imageData'
import { personalInfo } from '@/data/portfolioData'
import './globals.css'

const bebasNeue = Bebas_Neue({ subsets: ['latin'], weight: '400', variable: '--font-bebas', display: 'swap' })
const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })
const jetBrainsMono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains', display: 'swap' })

const pageTitle = `${personalInfo.name} | Full Stack Developer`

export const metadata = {
  metadataBase: new URL(personalInfo.siteUrl),
  title: pageTitle,
  description: personalInfo.description,
  icons: {
    icon: '/favicon.ico',
  },
  openGraph: {
    title: pageTitle,
    description: personalInfo.description,
    type: 'website',
    images: [openGraphImage.src],
  },
}

export const viewport = {
  themeColor: '#09090b',
  colorScheme: 'dark',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="bg-background text-foreground">
      <body className={`${bebasNeue.variable} ${inter.variable} ${jetBrainsMono.variable} font-sans antialiased`}>
        <Providers>{children}</Providers>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
