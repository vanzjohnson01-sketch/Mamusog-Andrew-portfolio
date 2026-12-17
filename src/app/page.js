import About from '@/components/sections/About'
import ContactSection from '@/components/sections/ContactSection'
import ExperienceSection from '@/components/sections/ExperienceSection'
import Hero from '@/components/sections/Hero'
import MarqueeSection from '@/components/sections/MarqueeSection'
import ProjectsSection from '@/components/sections/ProjectsSection'
import Testimonials from '@/components/sections/Testimonials'
import TourTrackerSection from '@/components/sections/TourTrackerSection'
import WhatIDoSection from '@/components/sections/WhatIDoSection'

export default function Page() {
  return (
    <main id="main" className="overflow-x-clip">
      <Hero />
      <MarqueeSection />
      <About />
      <ExperienceSection />
      <WhatIDoSection />
      <ProjectsSection />
      <TourTrackerSection />
      <Testimonials />
      <ContactSection />
    </main>
  )
}
