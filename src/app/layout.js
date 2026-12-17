import { Analytics } from '@vercel/analytics/next'
import { Bebas_Neue, Inter, JetBrains_Mono } from 'next/font/google'
import BackToTop from '@/components/layout/BackToTop'
import CustomCursor from '@/components/layout/CustomCursor'
import Footer from '@/components/layout/Footer'
import LoadingScreen from '@/components/layout/LoadingScreen'
import Navbar from '@/components/layout/Navbar'
import Providers from '@/components/layout/Providers'
import ScrollProgress from '@/components/layout/ScrollProgress'
import SocialRail from '@/components/layout/SocialRail'
import { openGraphImage } from '@/data/imageData'
import { personalInfo } from '@/data/portfolioData'
import './globals.css'

const bebasNeue = Bebas_Neue({ subsets: ['latin'], weight: '400', variable: '--font-bebas', display: 'swap' })
const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })
const jetBrainsMono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains', display: 'swap' })

const pageTitle = `${personalInfo.name} | Full Stack Developer & Educational Tour`

export const metadata = {
  metadataBase: new URL(personalInfo.siteUrl),
  title: pageTitle,
  description: personalInfo.description,
  openGraph: {
    title: pageTitle,
    description: personalInfo.description,
    type: 'website',
    images: [openGraphImage.src],
  },
}

export const viewport = {
  themeColor: '#060608',
  colorScheme: 'dark',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="bg-background text-foreground">
      <body className={`${bebasNeue.variable} ${inter.variable} ${jetBrainsMono.variable} font-sans antialiased`}>
        <Providers>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-6 focus:top-24 focus:z-90 focus:rounded-full focus:bg-accent focus:px-5 focus:py-2.5 focus:font-mono focus:text-xs focus:uppercase focus:tracking-widest focus:text-foreground"
          >
            Skip to content
          </a>
          <LoadingScreen />
          <CustomCursor />
          <ScrollProgress />
          <Navbar />
          <SocialRail />
          <div className="min-h-svh">{children}</div>
          <Footer />
          <BackToTop />
        </Providers>
        {process.env.VERCEL === '1' && <Analytics />}
      </body>
    </html>
  )
}
