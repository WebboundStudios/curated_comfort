// Curated Comfort by Nishtha Data Constant File
// Created from data.md for Curated Comfort by Nishtha website

const H1 = "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=80";
const H2 = "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=80";
const H3 = "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80";

const V1 = "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80";
const V2 = "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80";
const V3 = "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80";

const HERO_BG = "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=2000&q=85";

export const SITE_BRAND = {
  name: "Curated Comfort",
  fullName: "Curated Comfort by Nishtha",
  founder: "Nishtha",
  tagline: "Spaces That Breathe. Designs That Comfort.",
  category: "Bespoke Architecture & Interior Design Studio",
  city: "Lucknow",
  logoText: "Curated Comfort",
  logoImage: "",
  address: "Gomti Nagar, Lucknow, Uttar Pradesh, India (Near Old Amity School)",
  phone: "[Insert Business Phone]",
  email: "[Insert Business Email]",
  instagram: "@curated_comfort_by_nishtha",
  instagramUrl: "https://www.instagram.com/curated_comfort_by_nishtha/",
  linkedin: "Curated Comfort by Nishtha",
  linkedinUrl: "https://in.linkedin.com/in/curated-comfort-by-nishtha-b56345428",
  meta: {
    title: "Curated Comfort by Nishtha | Bespoke Architecture & Interior Design | Lucknow",
    description: "Bespoke architecture and interior design services tailored to your lifestyle. Based out of Gomti Nagar, Lucknow, transforming residential & commercial spaces across the globe."
  }
};

export const HERO_DATA = {
  subtitle: "CURATED COMFORT BY NISHTHA • LUCKNOW & GLOBAL",
  title: "Spaces That Breathe. Designs That Comfort.",
  headline: "Spaces That Breathe. Designs That Comfort.",
  subheadline: "Bespoke architecture and interior design services tailored to your lifestyle. Based in Lucknow, transforming spaces across the globe.",
  description: "Bespoke architecture and interior design services tailored to your lifestyle. Based in Lucknow, transforming spaces across the globe.",
  bgImage: HERO_BG,
  primaryCta: { text: "Book a Consultation", href: "#contact" },
  secondaryCta: { text: "View Our Portfolio", href: "#projects" }
};

export const ABOUT_DATA = {
  subtitle: "ABOUT THE STUDIO",
  headline: "Welcome to Curated Comfort by Nishtha, where luxury meets functionality. We believe that a home shouldn't just look beautiful—it must feel like a sanctuary.",
  description: "Based out of Gomti Nagar, Lucknow, our studio specializes in crafting warm, timeless, and highly functional residential and commercial spaces. By blending modern smart-furniture solutions with Vastu-aligned layouts, we curate environments that bring peace, productivity, and comfort to your everyday life.",
  ourStory: "Founded by Nishtha, Curated Comfort was born out of a simple passion: bridging the gap between high-end aesthetics and real-world livability. We noticed that many modern spaces look stunning in pictures but fail to support the practical realities of daily life. Our studio was established to change that. We combine architectural precision with a deep understanding of human psychology, color theory, and spatial flow to build spaces that feel effortless.",
  teamImage: H1,
  principalImage: "/curated_founder.jpg",
  principalName: "Nishtha",
  principalTitle: "Founder & Principal Designer",
  quote: "A home shouldn't just look beautiful—it must feel like a sanctuary.",
  locationCity: "Gomti Nagar, Lucknow",
  studioLocation: "Gomti Nagar, Lucknow (Near Old Amity School)",
  philosophy: [
    {
      title: "Timeless Elegance",
      description: "We favor warm textures, soft earthy tones, clean lines, and natural materials that age beautifully rather than chasing fleeting trends."
    },
    {
      title: "Functional Balance",
      description: "Aesthetics are nothing without utility. Every cabinet, light fixture, and seating arrangement is placed with purpose."
    },
    {
      title: "Harmonious Living",
      description: "We integrate traditional Vastu principles with modern architecture to enhance the positive energy, light, and ventilation within your property."
    }
  ]
};

export const SERVICES_DATA = [
  {
    id: "residential-interiors",
    number: "01",
    subtitle: "CORE SERVICE 01",
    title: "Residential Architecture & Interior Design",
    description: "Transform your house into a personalized home. We manage living rooms, modular kitchens, luxury bedrooms, and compact apartments.",
    image: H1,
    features: [
      "Comprehensive space planning and civil layout adjustments.",
      "Lighting design, false ceiling layouts, and electrical mapping.",
      "Curation of soft furnishings, wallpapers, and color palettes."
    ],
    ctaText: "Explore Service"
  },
  {
    id: "commercial-retail-design",
    number: "02",
    subtitle: "CORE SERVICE 02",
    title: "Commercial & Retail Design",
    description: "Boost your brand value and productivity with a workspace designed for success.",
    image: H2,
    features: [
      "Ergonomic office layouts, conference rooms, and reception areas.",
      "Retail shop fronts, cafes, and experience centers engineered to drive customer footfall.",
      "Strategic branding integration through interior aesthetics."
    ],
    ctaText: "Explore Service"
  },
  {
    id: "modular-custom-furniture",
    number: "03",
    subtitle: "CORE SERVICE 03",
    title: "Modular Solutions & Custom Furniture",
    description: "Standard store-bought furniture rarely fits perfectly. We design and manufacture bespoke pieces engineered for your specific wall dimensions.",
    image: H3,
    features: [
      "Smart, space-saving furniture for compact urban apartments.",
      "High-quality modular kitchens and wardrobe systems.",
      "Custom accent chairs, dining tables, and media consoles."
    ],
    ctaText: "Explore Service"
  },
  {
    id: "online-design-consultation",
    number: "04",
    subtitle: "CORE SERVICE 04",
    title: "Online Design Consultation (E-Design)",
    description: "Distance is no longer a barrier to a beautiful home. Get the Curated Comfort signature look no matter where you live.",
    image: V1,
    features: [
      "Virtual consultations via Zoom/Google Meet.",
      "Detailed 2D floor plans, 3D renderings, and mood boards.",
      "A curated shopping list with links to furniture and decor matching your budget."
    ],
    ctaText: "Explore Service"
  },
  {
    id: "vastu-spatial-alignment",
    number: "05",
    subtitle: "CORE SERVICE 05",
    title: "Vastu & Spatial Energy Alignment",
    description: "Integrating traditional Vastu principles with modern architectural flow to bring peace, productivity, and positive energy to your property.",
    image: V3,
    features: [
      "Vastu-aligned space planning and directional layout optimization.",
      "Harmonizing spatial energy flow, natural ventilation, and daylighting.",
      "Integrating traditional wisdom seamlessly into contemporary luxury interiors."
    ],
    ctaText: "Explore Service"
  }
];

export const PILLARS_DATA = {
  subtitle: "WHY CHOOSE US?",
  headline: "Bespoke designs, smart space optimization, turnkey execution, and global e-design consultations.",
  items: [
    {
      number: "01",
      title: "Bespoke Designs",
      description: "No cookie-cutter templates. Every layout is customized entirely to your daily habits and aesthetic tastes.",
      image: H1
    },
    {
      number: "02",
      title: "Smart Space Optimization",
      description: "We excel in turning compact areas into highly functional zones using modular layouts and custom furniture.",
      image: H2
    },
    {
      number: "03",
      title: "Turnkey Execution",
      description: "From the initial 3D sketch to the final layer of paint, we manage the entire project so you can relax.",
      image: H3
    },
    {
      number: "04",
      title: "Global Digital Consultations",
      description: "Based in Lucknow? We can handle your site on the ground. Living anywhere else? Our highly detailed online design packages bring our expertise straight to your screen.",
      image: V3
    }
  ]
};

export const PROCESS_DATA = {
  subtitle: "PROCESS (HOW WE WORK)",
  headline: "From Discovery & Concept to Execution & Handover",
  steps: [
    {
      number: "01",
      title: "Discovery & Consultation",
      description: "We begin with an in-depth conversation to understand your vision, requirements, timeline, and budget parameters."
    },
    {
      number: "02",
      title: "Concept & Space Planning",
      description: "Our team creates 2D floor layouts and mood boards to establish the design direction, spatial flow, and material palettes."
    },
    {
      number: "03",
      title: "3D Visualization",
      description: "Watch your space come alive before a single brick is laid. We present photorealistic 3D renders so you can confidently visualize the final outcome."
    },
    {
      number: "04",
      title: "Execution & Handover",
      description: "For our local projects in Lucknow, our trusted team of vendors, carpenters, and supervisors step in to bring the approved drawings to life with strict quality checks."
    }
  ]
};

export const PROJECTS_DATA = [
  {
    id: "gomti-nagar-sanctuary",
    subtitle: "Residential Architecture • Gomti Nagar, Lucknow",
    title: "Gomti Nagar Modern Sanctuary",
    description: "A warm, Vastu-aligned residential villa crafted with bespoke oak joinery, soft earthy tones, and smart space-optimized storage.",
    image: H1,
    category: "Residential Interior",
    year: "2024",
    area: "360 sqm",
    gallery: [H1, H2, V1]
  },
  {
    id: "hazratganj-commercial-hub",
    subtitle: "Commercial & Office • Lucknow",
    title: "Hazratganj Boutique Office Hub",
    description: "An ergonomic workspace engineered for corporate productivity, featuring custom glass conference suites and strategic brand integration.",
    image: H2,
    category: "Commercial Interior",
    year: "2024",
    area: "280 sqm",
    gallery: [H2, H3, V2]
  },
  {
    id: "global-edesign-penthouse",
    subtitle: "Online E-Design Consultation • Global",
    title: "Global E-Design Urban Penthouse",
    description: "Full digital design package delivered via virtual consultations, complete with photorealistic 3D renders and a curated shopping catalog.",
    image: H3,
    category: "Online Consultation",
    year: "2024",
    area: "220 sqm",
    gallery: [H3, H1, V3]
  },
  {
    id: "bespoke-modular-kitchen",
    subtitle: "Custom & Modular Furniture • Lucknow",
    title: "Bespoke Modular Kitchen & Living Suite",
    description: "Custom-engineered modular kitchen and hidden wardrobe systems tailored to exact wall dimensions for compact urban living.",
    image: V3,
    category: "Custom Furniture",
    year: "2023",
    area: "190 sqm",
    gallery: [V3, V1, H2]
  }
];

export const BEFORE_AFTER_DATA = {
  subtitle: "TRANSFORMATION",
  title: "Turnkey Space Transformation",
  description: "Experience how Curated Comfort by Nishtha transforms bare rooms into functional, luxury sanctuaries.",
  beforeImage: V1,
  afterImage: H1,
  beforeLabel: "Initial Site State",
  afterLabel: "Curated Comfort Handover"
};

export const TESTIMONIALS_DATA = [
  {
    quote: "Curated Comfort transformed our Gomti Nagar house into a true sanctuary. Nishtha's balance of Vastu alignment and modern aesthetics is exceptional.",
    client: "Anurag & Meera Srivastava",
    role: "Gomti Nagar Villa Owners • 5★ Review"
  },
  {
    quote: "Working with Nishtha via her Online E-Design consultation was smooth and precise. The 3D renderings and shopping list saved us weeks of effort!",
    client: "Rohan Kapoor",
    role: "E-Design Client • NRI Resident"
  },
  {
    quote: "From 3D visualization to turnkey handover in Lucknow, the execution was stress-free. Every modular piece fits our space perfectly.",
    client: "Shalini Verma",
    role: "Commercial Space Owner • Lucknow"
  }
];

export const CTA_DATA = {
  subtitle: "LET'S BUILD YOUR DREAM SPACE",
  title: "Ready to Elevate Your Environment?",
  description: "Get in touch with us today to schedule your design consultation. Based in Lucknow, serving clients across the globe.",
  bgImage: H3,
  primaryCta: { text: "Book a Consultation", href: "#contact" },
  secondaryCta: { text: "Explore All Services", href: "#services" }
};

export const FAQ_DATA = [
  {
    question: "What services does Curated Comfort by Nishtha offer?",
    answer: "We specialize in Residential Architecture & Interior Design, Commercial & Retail Design, Modular Solutions & Custom Furniture, Vastu & Spatial Energy Alignment, and Global Online Design Consultations (E-Design)."
  },
  {
    question: "Where is Curated Comfort studio located?",
    answer: "Our studio is located in Gomti Nagar, Lucknow, Uttar Pradesh, India (Near Old Amity School). We handle on-the-ground projects in Lucknow and digital consultations globally."
  },
  {
    question: "How does the Online Design Consultation (E-Design) work?",
    answer: "Our e-design service includes virtual consultations via Zoom/Google Meet, 2D floor plans, photorealistic 3D renderings, mood boards, and a curated shopping list with direct purchase links."
  },
  {
    question: "Do you integrate Vastu principles into modern interiors?",
    answer: "Yes! We blend traditional Vastu principles with modern architectural precision to enhance positive spatial energy, natural lighting, and ventilation without sacrificing style."
  },
  {
    question: "How can I schedule a consultation?",
    answer: "You can submit the consultation inquiry form on our website, email us, or connect with us on Instagram (@curated_comfort_by_nishtha) or LinkedIn."
  }
];

export const CONTACT_DATA = {
  subtitle: "CONTACT US",
  title: "Let's Build Your Dream Space",
  description: "Ready to elevate your environment? Get in touch with us today to schedule your design consultation.",
  address: "Gomti Nagar, Lucknow, Uttar Pradesh, India (Near Old Amity School)",
  phone: "[Insert Business Phone]",
  email: "[Insert Business Email]",
  instagram: "@curated_comfort_by_nishtha",
  instagramUrl: "https://www.instagram.com/curated_comfort_by_nishtha/",
  linkedin: "Curated Comfort by Nishtha",
  linkedinUrl: "https://in.linkedin.com/in/curated-comfort-by-nishtha-b56345428",
  formFields: [
    "Full Name",
    "Email Address & Phone Number",
    "Location of Property (City/State)",
    "Project Type (Residential / Commercial / Custom Furniture Only)",
    "Scope of Work (Full Turnkey Execution / Online Design Consultation)",
    "Message / Project Details"
  ],
  images: [H1, H2, H3, V1, V2, V3]
};
