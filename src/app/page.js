import CustomCursor from '@/components/layout/CustomCursor'
import Footer from '@/components/layout/Footer'
import LoadingScreen from '@/components/layout/LoadingScreen'
import Navbar from '@/components/layout/Navbar'
import ScrollProgress from '@/components/layout/ScrollProgress'
import SocialRail from '@/components/layout/SocialRail'
import About from '@/components/sections/About'
import ContactSection from '@/components/sections/ContactSection'
import ExperienceSection from '@/components/sections/ExperienceSection'
import Hero from '@/components/sections/Hero'
import ProjectsSection from '@/components/sections/ProjectsSection'
import Testimonials from '@/components/sections/Testimonials'
import WhatIDoSection from '@/components/sections/WhatIDoSection'

export default function Page() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-6 focus:top-24 focus:z-90 focus:bg-accent focus:px-4 focus:py-2 focus:text-foreground"
      >
        Skip to content
      </a>
      <LoadingScreen />
      <CustomCursor />
      <ScrollProgress />
      <Navbar />
      <SocialRail />
      <main id="main" className="overflow-x-clip">
        <Hero />
        <About />
        <ExperienceSection />
        <WhatIDoSection />
        <ProjectsSection />
        <Testimonials />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}
