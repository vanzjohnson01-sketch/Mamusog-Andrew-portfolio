import { heroProfileImages } from '@/data/imageData'

export const personalInfo = {
  name: 'Lizandro Mamusog',
  logoMark: '[>LM]',
  currentStatus: '3rd Year College Student',
  roles: ['Full Stack Developer', 'Frontend Developer', 'Backend Developer', 'AI Enthusiast'],
  motto:
    'My goal is to achieve my dreams by becoming a successful person and building the character I promised myself I would have since day one.',
  location: '',
  email: 'vanzjohnson01@gmail.com',
  phone: '+00 000 000 0000',
  resumeHref: '/resume.pdf',
  siteUrl: 'https://example.com',
  description:
    'Portfolio of Lizandro Mamusog, a 3rd year college student and full stack developer building frontend, backend, and AI-powered web experiences.',
}

export const heroContent = {
  label: 'LIZANDRO MAMUSOG',
  headlineLines: ['BUILDING', 'DIGITAL', 'EXPERIENCES'],
  highlightWord: 'DIGITAL',
  images: heroProfileImages,
}

export const aboutContent = {
  headingLines: ['CRAFTING DIGITAL', 'EXPERIENCES THAT', 'FEEL INTENTIONAL.'],
  introduction:
    'I am a third-year computer science student who builds full stack products from the first wireframe to the final deployment. I enjoy crafting polished frontend interfaces, designing reliable backend services, and integrating AI in ways that solve real problems. Every project blends UI and UX thinking with careful problem solving, so the result feels intentional and easy to use.',
  focusAreas: ['Frontend Development', 'Backend Development', 'AI Integration', 'UI/UX Design', 'Problem Solving'],
  stats: [
    { id: 'projects', value: 15, suffix: '+', label: 'Projects' },
    { id: 'years', value: 3, suffix: '+', label: 'Years Learning' },
    { id: 'passion', value: 100, suffix: '%', label: 'Passion' },
  ],
}

export const testimonials = [
  {
    id: 'testimonial-1',
    quote:
      'Placeholder testimonial. Replace this with feedback from a client or teammate about the quality of your work and how you communicate.',
    name: 'Client Name',
    role: 'Role, Company',
  },
  {
    id: 'testimonial-2',
    quote:
      'Placeholder testimonial. Replace this with a short note about how you approached a problem and what the team gained from working with you.',
    name: 'Team Member Name',
    role: 'Role, Organization',
  },
  {
    id: 'testimonial-3',
    quote:
      'Placeholder testimonial. Replace this with a note about your attention to detail, reliability, and enthusiasm for building useful products.',
    name: 'Mentor Name',
    role: 'Role, Institution',
  },
]

export const socialLinks = [
  { id: 'github', label: 'GitHub', href: 'https://github.com/vanzjohnson01-sketch' },
  { id: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/mamusog.andrew/' },
  { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/andrewspez01/?hl=en' },
  { id: 'email', label: 'Email', href: `mailto:${personalInfo.email}` },
]

export const contactContent = {
  headingLines: ["LET'S BUILD", 'SOMETHING', 'AMAZING.'],
}

export const footerContent = {
  copyright: `© 2026 ${personalInfo.name}`,
  builtWith: ['Next.js', 'Tailwind CSS', 'Framer Motion'],
}

export const marqueeItems = ['REACT', 'NEXTJS', 'NODE', 'TAILWIND', 'AI', 'FRAMER MOTION', 'GSAP', 'LENIS']
