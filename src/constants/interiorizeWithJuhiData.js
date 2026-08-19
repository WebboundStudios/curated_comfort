// Interiorize with Juhi Data Constant File
// Created for Interiorize with Juhi website

const H1 = "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=80";
const H2 = "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=80";
const H3 = "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80";

const V1 = "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80";
const V2 = "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80";
const V3 = "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80";

const HERO_BG = "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=2000&q=85";

export const SITE_BRAND = {
  name: "Interiorize with Juhi",
  fullName: "Interiorize with Juhi",
  tagline: "Turning Your Spaces Into Dream Homes",
  category: "Interior Design & 3D Spatial Planning Studio",
  city: "India",
  logoText: "Interiorize with Juhi",
  logoImage: "/Interiorize_logo.png",
  address: null,
  phone: null,
  email: "interiorize.withjuhy04@gmail.com",
  instagram: "@interiorize.withjuhiiii",
  instagramUrl: "https://www.instagram.com/interiorize.withjuhiiii/",
  meta: {
    title: "Interiorize with Juhi | Turning Your Spaces Into Dream Homes",
    description: "Welcome to Interiorize with Juhi! We help you plan, design, and build spaces that feel just right with smart 3D layouts, Modern Vastu design, and real site execution."
  }
};

export const HERO_DATA = {
  subtitle: "INTERIORIZE WITH JUHI • INTERIOR DESIGN STUDIO",
  title: "Turning Your Spaces Into Dream Homes",
  description: "Welcome to Interiorize with Juhi! We help you plan, design, and build spaces that feel just right. Whether you need a smart room layout or a complete home makeover, we bring your vision to life with 3D designs and real-world expertise.",
  bgImage: HERO_BG,
  primaryCta: { text: "Chat on Instagram DM", href: "https://www.instagram.com/interiorize.withjuhiiii/", isExternal: true },
  secondaryCta: { text: "Explore Services", href: "#services" }
};

export const ABOUT_DATA = {
  subtitle: "ABOUT THE STUDIO",
  headline: "Welcome to Interiorize with Juhi! We help you plan, design, and build spaces that feel just right. Whether you need a smart room layout or a complete home makeover, we bring your vision to life with 3D designs and real-world expertise.",
  teamImage: H1,
  principalImage: "/interiorize_founder.jpg",
  principalName: "Juhi",
  principalTitle: "Founder & Principal Interior Designer",
  quote: "We do not just sketch ideas. We handle the actual measurements, materials, and building steps to turn your spaces into dream homes.",
  locationCity: "India",
  studioLocation: "Online & On-Site Design Studio"
};

export const SERVICES_DATA = [
  {
    id: "smart-space-planning",
    number: "01",
    subtitle: "WHAT WE DO",
    title: "Smart Space Planning",
    description: "We create 2D and 3D maps of your rooms so you can see exactly how they will look before any work begins, optimizing every inch of space for effortless living.",
    image: H1,
    ctaText: "Chat on Instagram"
  },
  {
    id: "modern-vastu-design",
    number: "02",
    subtitle: "WHAT WE DO",
    title: "Modern Vastu Design",
    description: "We mix traditional Vastu rules with modern style to bring good energy, spatial harmony, natural illumination, and positive flow to your home.",
    image: H2,
    ctaText: "Chat on Instagram"
  },
  {
    id: "real-site-execution",
    number: "03",
    subtitle: "WHAT WE DO",
    title: "Real Site Execution",
    description: "We do not just sketch ideas. We handle the actual measurements, material selections, carpentry detailing, and building steps for a flawless finish.",
    image: H3,
    ctaText: "Chat on Instagram"
  }
];

export const PILLARS_DATA = {
  subtitle: "WHY CHOOSE US",
  headline: "We understand that building or updating a home can feel stressful. That is why we show you everything in 3D before any work starts.",
  items: [
    {
      number: "01",
      title: "3D Preview First",
      description: "We show you everything in 3D before any work starts so you can visualize every corner with complete peace of mind.",
      image: H1
    },
    {
      number: "02",
      title: "Right Materials",
      description: "We guide you through picking the right materials, durable finishes, and harmonious textures tailored to your style.",
      image: H2
    },
    {
      number: "03",
      title: "Perfect Sizing",
      description: "Making sure every door, wall, and cabinet is the perfect size for seamless everyday function and ergonomic comfort.",
      image: H3
    },
    {
      number: "04",
      title: "Modern Vastu Flow",
      description: "Mixing traditional Vastu guidelines with contemporary aesthetics to bring good energy and balanced light to your sanctuary.",
      image: V3
    }
  ]
};

export const PROCESS_DATA = {
  subtitle: "OUR PROCESS",
  headline: "From 3D Vision to Real-World Perfection",
  steps: [
    {
      number: "01",
      title: "Understand",
      description: "We begin by understanding your space requirements, lifestyle, room dimensions, and aesthetic vision."
    },
    {
      number: "02",
      title: "3D Design",
      description: "We create precise 2D maps and immersive 3D designs so you see exactly how every room will look."
    },
    {
      number: "03",
      title: "Materials & Vastu",
      description: "We select the perfect materials and align traditional Vastu rules with modern living."
    },
    {
      number: "04",
      title: "Real Execution",
      description: "We manage actual measurements, materials, and building steps to bring your dream space to life."
    }
  ]
};

export const PROJECTS_DATA = [
  {
    id: "contemporary-living-makeover",
    subtitle: "3D Space Planning • Residential",
    title: "Contemporary Dream Residence",
    description: "A complete home makeover featuring smart 2D/3D space planning, warm ambient cove lighting, customized cabinet joinery, and Vastu-aligned layout.",
    image: H1,
    category: "3D Space Planning",
    year: "2024",
    area: "280 sqm",
    gallery: [H1, H2, V1]
  },
  {
    id: "modern-vastu-kitchen",
    subtitle: "Modular Kitchen • Vastu Compliant",
    title: "Vastu-Aligned Modular Kitchen",
    description: "A seamless modular kitchen combining traditional Vastu orientations with modern matte finishes, quartz countertops, and ergonomic storage.",
    image: H2,
    category: "Modular Kitchen",
    year: "2024",
    area: "160 sqm",
    gallery: [H2, H3, V2]
  },
  {
    id: "serene-master-suite",
    subtitle: "Bedroom Makeover • Real Execution",
    title: "Serene Master Bedroom Suite",
    description: "Custom wardrobe storage, acoustic wood headboard detailing, and soft natural illumination designed to create a peaceful sanctuary.",
    image: H3,
    category: "Residential Interior",
    year: "2023",
    area: "220 sqm",
    gallery: [H3, H1, V3]
  },
  {
    id: "open-concept-lounge",
    subtitle: "Spatial Layout • 3D Design",
    title: "Open-Concept Family Lounge",
    description: "Smart space planning blending natural oak textures, custom TV unit joinery, and clutter-free circulation for the modern family.",
    image: V3,
    category: "Living Space",
    year: "2023",
    area: "190 sqm",
    gallery: [V3, V1, H2]
  }
];

export const BEFORE_AFTER_DATA = {
  subtitle: "TRANSFORMATION",
  title: "Real Space Transformation",
  description: "Witness how Interiorize with Juhi turns uninspired, empty rooms into warm, thoughtfully designed dream homes.",
  beforeImage: V1,
  afterImage: H1,
  beforeLabel: "Raw Room State",
  afterLabel: "Juhi's 3D Makeover"
};

export const TESTIMONIALS_DATA = [
  {
    quote: "Juhi's 3D planning made our entire home makeover completely stress-free! Seeing our rooms in 3D before buying anything saved us so much time and effort.",
    client: "Priya & Rahul Sharma",
    role: "Homeowners • 5★ Instagram Review"
  },
  {
    quote: "The way Interiorize with Juhi combined modern Vastu rules with sleek contemporary style is incredible. The energy in our new home feels peaceful and open.",
    client: "Sneha & Amit Patel",
    role: "Residential Client • 5★ Review"
  },
  {
    quote: "From site measurements to material selection, Juhi guided us at every step. Every door, cabinet, and wall fits with absolute perfection.",
    client: "Deepak & Neha Verma",
    role: "Apartment Renovation • 5★ Review"
  }
];

export const CTA_DATA = {
  subtitle: "READY TO START YOUR PROJECT?",
  title: "Let's Chat About Your Dream Space Today!",
  description: "Reach out directly on Instagram DM to discuss your room layout, 3D design, or complete home makeover.",
  bgImage: H3,
  primaryCta: { text: "Chat on Instagram DM", href: "https://www.instagram.com/interiorize.withjuhiiii/", isExternal: true },
  secondaryCta: { text: "Explore Services", href: "#services" }
};

export const FAQ_DATA = [
  {
    question: "What services does Interiorize with Juhi provide?",
    answer: "We offer Smart Space Planning (2D & 3D room maps), Modern Vastu Design (traditional Vastu rules blended with modern style), and Real Site Execution (handling measurements, materials, and building steps)."
  },
  {
    question: "Why do you show everything in 3D before starting work?",
    answer: "We understand that building or updating a home can feel stressful. Showing you everything in 3D before any work starts lets you see exact layouts, sizes, and materials so you have complete confidence."
  },
  {
    question: "How do I contact Interiorize with Juhi?",
    answer: "You can reach out to us directly via Instagram Direct Message (@interiorize.withjuhiiii) or by email at interiorize.withjuhy04@gmail.com to chat about your dream space!"
  },
  {
    question: "How does Modern Vastu Design work?",
    answer: "We mix traditional Vastu rules with modern interior styling to bring positive energy, optimal airflow, and balanced natural light to your home without compromising on contemporary aesthetics."
  },
  {
    question: "Do you handle complete site execution or only designs?",
    answer: "We do both! We do not just sketch ideas—we handle actual measurements, guide you in picking materials, and oversee the building steps to ensure every door, wall, and cabinet is the perfect size."
  }
];

export const CONTACT_DATA = {
  subtitle: "READY TO START YOUR PROJECT?",
  title: "Let's Chat About Your Dream Space Today!",
  description: "We help you plan, design, and build spaces that feel just right. Reach out to us directly via email or Instagram DM.",
  email: "interiorize.withjuhy04@gmail.com",
  instagram: "@interiorize.withjuhiiii",
  instagramUrl: "https://www.instagram.com/interiorize.withjuhiiii/",
  images: [H1, H2, H3, V1, V2, V3]
};
