import { heroProfileImages } from '@/data/imageData'

export const personalInfo = {
  name: 'Lizandro Mamusog',
  logoMark: '[>LM]',
  currentStatus: '3rd Year Computer Science Student · Open for Collaborations',
  roles: ['Full Stack Developer', 'Frontend Architect', 'Backend Engineer', 'AI Enthusiast'],
  motto:
    'My goal is to achieve my dreams by becoming a successful person and building the character I promised myself I would have since day one.',
  location: 'Philippines · UTC+8',
  email: 'vanzjohnson01@gmail.com',
  phone: '+00 000 000 0000',
  resumeHref: '/resume.pdf',
  siteUrl: 'https://example.com',
  description:
    'Portfolio and Educational Tour GPS Venue Tracker of Lizandro Mamusog, a 3rd year Computer Science student and full stack developer crafting modern frontend, backend, and AI-powered experiences.',
}

export const heroContent = {
  label: 'LIZANDRO MAMUSOG · PORTFOLIO & TOUR TRACKER',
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
    { id: 'projects', value: 15, suffix: '+', label: 'Projects Built' },
    { id: 'years', value: 3, suffix: '+', label: 'Years Crafting' },
    { id: 'venues', value: 6, suffix: '', label: 'Tour GPS Stops' },
    { id: 'passion', value: 100, suffix: '%', label: 'Dedication' },
  ],
}

export const testimonials = [
  {
    id: 'testimonial-1',
    quote:
      'Lizandro approaches every interface with remarkable care—balancing sharp visual taste with reliable full-stack engineering that ships cleanly on schedule.',
    name: 'Project Collaborator',
    role: 'Product Lead · Civic Systems',
  },
  {
    id: 'testimonial-2',
    quote:
      'Working alongside him elevates the whole team. He breaks down complex backend workflows quickly and turns them into interfaces people genuinely enjoy using.',
    name: 'Engineering Teammate',
    role: 'Full Stack Peer · BSCS',
  },
  {
    id: 'testimonial-3',
    quote:
      'Consistent attention to detail, strong curiosity for modern AI and web tooling, and the discipline to refine every micro-interaction until it feels effortless.',
    name: 'Academic Mentor',
    role: 'Faculty Advisor · Computer Science',
  },
]

export const socialLinks = [
  { id: 'github', label: 'GitHub', href: 'https://github.com/vanzjohnson01-sketch' },
  { id: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/mamusog.andrew/' },
  { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/andrewspez01/?hl=en' },
  { id: 'email', label: 'Email', href: `mailto:${personalInfo.email}` },
]

export const contactContent = {
  headingLines: ["LET'S BUILD", 'SOMETHING', 'REMARKABLE.'],
}

export const footerContent = {
  copyright: `© 2026 ${personalInfo.name}`,
  builtWith: ['Next.js', 'Tailwind CSS', 'Framer Motion', 'Leaflet GPS'],
}

export const marqueeItems = [
  'NEXT.JS',
  'REACT 19',
  'TAILWIND CSS',
  'FRAMER MOTION',
  'LEAFLET GPS',
  'NODE.JS',
  'GSAP',
  'LENIS',
  'AI SYSTEMS',
]
