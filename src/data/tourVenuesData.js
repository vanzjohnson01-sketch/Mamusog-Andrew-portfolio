export const DEFAULT_DEMO_ORIGIN = {
  label: 'Manila Tour Assembly Hub (NAIA / Bay Area)',
  lat: 14.5351,
  lng: 120.9822,
}

export const tourVenues = [
  {
    id: 'bgc-innovation-hub',
    order: '01',
    day: 'Day 1',
    name: 'BGC Innovation & FinTech Hub',
    shortName: 'BGC Tech Hub',
    category: 'Software & FinTech',
    district: 'Bonifacio Global City, Taguig',
    address: '9th Avenue cor. 28th Street, High Street South Corporate Plaza, BGC, Taguig City',
    coordinates: { lat: 14.5515, lng: 121.0507 },
    schedule: {
      date: 'Day 1 · Morning Session',
      time: '09:00 AM – 11:30 AM',
      duration: '2h 30m',
    },
    description:
      'An immersive engineering walkthrough inside Bonifacio Global City’s premier FinTech and SaaS product corridor, focusing on scalable microservices, payment gateway architecture, and modern design systems.',
    highlights: [
      'Live architecture briefing on high-throughput FinTech APIs',
      'Product design system critique with senior UI/UX leads',
      'Q&A session on production CI/CD and observability pipelines',
    ],
    coverImage: '/images/tour/venue-bgc-tech.jpg',
    gallery: [
      {
        src: '/images/tour/venue-bgc-tech.jpg',
        alt: 'BGC Innovation & FinTech Hub architectural twilight exterior',
        caption: 'BGC Innovation & FinTech Hub — Bonifacio Global City, Taguig',
      },
      {
        src: '/images/tour/venue-makati-cloud.jpg',
        alt: 'Engineering operations briefing gallery',
        caption: 'Systems Architecture & Engineering Walkthrough',
      },
    ],
  },
  {
    id: 'up-diliman-dcs',
    order: '02',
    day: 'Day 1',
    name: 'UP Diliman — Computer Science & Engineering',
    shortName: 'UP Diliman DCS',
    category: 'Academic Research & AI',
    district: 'Diliman, Quezon City',
    address: 'Velasquez Street, Alumni Engineers Centennial Hall, UP Diliman, Quezon City',
    coordinates: { lat: 14.6488, lng: 121.0686 },
    schedule: {
      date: 'Day 1 · Afternoon Session',
      time: '01:30 PM – 04:00 PM',
      duration: '2h 30m',
    },
    description:
      'Academic exchange and research laboratory tour at the University of the Philippines Diliman Department of Computer Science, spotlighting applied machine learning, distributed systems, and human-computer interaction.',
    highlights: [
      'Computer Vision & Natural Language Processing lab showcase',
      'Student research colloquium and capstone mentorship',
      'Campus walk across the Engineering Complex',
    ],
    coverImage: '/images/tour/venue-up-diliman.jpg',
    gallery: [
      {
        src: '/images/tour/venue-up-diliman.jpg',
        alt: 'UP Diliman Computer Science & Engineering building at golden dusk',
        caption: 'UP Diliman — Department of Computer Science, Quezon City',
      },
      {
        src: '/images/tour/venue-dost-science.jpg',
        alt: 'Applied research and hardware showcase',
        caption: 'Applied Computing & Research Showcase',
      },
    ],
  },
  {
    id: 'dost-science-hub',
    order: '03',
    day: 'Day 2',
    name: 'DOST Science & Technology Research Center',
    shortName: 'DOST Tech Hub',
    category: 'Robotics & Deep Tech',
    district: 'Bicutan, Taguig City',
    address: 'General Santos Avenue, DOST Compound, Upper Bicutan, Taguig City',
    coordinates: { lat: 14.4892, lng: 121.0487 },
    schedule: {
      date: 'Day 2 · Morning Session',
      time: '09:00 AM – 11:45 AM',
      duration: '2h 45m',
    },
    description:
      'Hands-on exploration of national R&D initiatives at the Department of Science and Technology complex, featuring supercomputing infrastructure, robotics prototypes, IoT environmental telemetry, and space-tech instrumentation.',
    highlights: [
      'Guided tour of high-performance computing and ASTI labs',
      'Interactive robotics and embedded hardware demonstrations',
      'Briefing on nationwide open-data and disaster-tech platforms',
    ],
    coverImage: '/images/tour/venue-dost-science.jpg',
    gallery: [
      {
        src: '/images/tour/venue-dost-science.jpg',
        alt: 'DOST Science and Robotics Research Center exhibition hall',
        caption: 'DOST Science & Technology Research Center — Bicutan, Taguig',
      },
      {
        src: '/images/tour/venue-up-diliman.jpg',
        alt: 'Research campus exterior view',
        caption: 'National R&D Innovation Corridor',
      },
    ],
  },
  {
    id: 'ayala-museum-heritage',
    order: '04',
    day: 'Day 2',
    name: 'Ayala Museum & Digital Heritage Lab',
    shortName: 'Ayala Museum',
    category: 'Interactive Media & UX',
    district: 'Greenbelt, Makati City',
    address: 'Makati Avenue cor. De La Rosa Street, Greenbelt Park, Makati City',
    coordinates: { lat: 14.5535, lng: 121.0235 },
    schedule: {
      date: 'Day 2 · Afternoon Session',
      time: '01:30 PM – 03:45 PM',
      duration: '2h 15m',
    },
    description:
      'A study in spatial storytelling, digital curation, and interactive exhibition design—observing how museum-grade projection mapping, VR archival tours, and minimalist typography elevate cultural heritage.',
    highlights: [
      'Digital gallery and immersive spatial projection walkthrough',
      'Interactive UI/UX analysis of visitor wayfinding kiosks',
      'Filipino heritage dioramas and contemporary design exhibits',
    ],
    coverImage: '/images/tour/venue-ayala-museum.jpg',
    gallery: [
      {
        src: '/images/tour/venue-ayala-museum.jpg',
        alt: 'Ayala Museum contemporary granite and glass facade in Makati',
        caption: 'Ayala Museum & Digital Heritage Lab — Greenbelt, Makati',
      },
      {
        src: '/images/tour/venue-national-museum.jpg',
        alt: 'Heritage architecture study',
        caption: 'Philippine Architectural & Digital Curation Study',
      },
    ],
  },
  {
    id: 'national-museum-manila',
    order: '05',
    day: 'Day 3',
    name: 'National Museum of Natural History',
    shortName: 'National Museum',
    category: 'Architecture & Curation',
    district: 'Ermita, City of Manila',
    address: 'Teodoro F. Valencia Circle, Rizal Park, Ermita, Manila',
    coordinates: { lat: 14.5831, lng: 120.9822 },
    schedule: {
      date: 'Day 3 · Morning Session',
      time: '09:00 AM – 11:30 AM',
      duration: '2h 30m',
    },
    description:
      'Exploring the landmark neoclassical architecture and iconic Tree of Life glass dome atrium in Manila, paired with biodiversity data visualization exhibits and digital conservation mapping.',
    highlights: [
      'Architectural tour of the Tree of Life central glass canopy',
      'Interactive biodiversity and geospatial ecosystem galleries',
      'Group photography and cultural synthesis session',
    ],
    coverImage: '/images/tour/venue-national-museum.jpg',
    gallery: [
      {
        src: '/images/tour/venue-national-museum.jpg',
        alt: 'National Museum neoclassical facade warmly illuminated at dusk',
        caption: 'National Museum of Natural History — Rizal Park, Manila',
      },
      {
        src: '/images/tour/venue-ayala-museum.jpg',
        alt: 'Contemporary museum atrium study',
        caption: 'Exhibition Design & Spatial Lighting',
      },
    ],
  },
  {
    id: 'makati-cloud-cyber',
    order: '06',
    day: 'Day 3',
    name: 'Makati Cloud & Cyber Defense Operations',
    shortName: 'Makati Cyber SOC',
    category: 'Cloud & Security',
    district: 'Ayala CBD, Makati City',
    address: 'Ayala Avenue cor. Paseo de Roxas, Makati Central Business District, Makati City',
    coordinates: { lat: 14.5582, lng: 121.0195 },
    schedule: {
      date: 'Day 3 · Closing Session',
      time: '01:30 PM – 04:30 PM',
      duration: '3h 00m',
    },
    description:
      'Tour capstone inside an enterprise Cloud & Security Operations Center (SOC), examining real-time threat telemetry, zero-trust network architecture, incident response playbooks, and cloud resilience.',
    highlights: [
      'Live Security Operations Center (SOC) telemetry wall demo',
      'Zero-trust cloud infrastructure & DevSecOps workshop',
      'Tour wrap-up, career panel, and certification awarding',
    ],
    coverImage: '/images/tour/venue-makati-cloud.jpg',
    gallery: [
      {
        src: '/images/tour/venue-makati-cloud.jpg',
        alt: 'Enterprise Cloud and Cybersecurity Operations Center in Makati',
        caption: 'Makati Cloud & Cyber Defense Operations — Ayala CBD',
      },
      {
        src: '/images/tour/venue-bgc-tech.jpg',
        alt: 'Metro Manila tech corridor skyline',
        caption: 'Metro Manila Enterprise Engineering Corridor',
      },
    ],
  },
]

export const tourDays = ['All', 'Day 1', 'Day 2', 'Day 3']
