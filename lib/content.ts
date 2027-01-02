export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string; description: string }[];
}

export interface HeroSlide {
  id: "education" | "travel";
  eyebrow: string;
  heading: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  imageSrc: string;
  imageAlt: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  href: string;
  ctaLabel: string;
  imageSrc: string;
  imageAlt: string;
}

export const SITE_CONFIG = {
  name: "Imperial Route",
  tagline: "Educational Consultancy and Travel Agency",
  heroTagline: "Your Gateway to Higher Education in Ethiopia",
  description:
    "Imperial Route is an educational consultancy and travel agency offering guidance on higher-education opportunities in Ethiopia and assistance with travel planning enquiries worldwide.",
  // Verified public contact details have not yet been supplied by the owner.
  // Keep null until verified so no fabricated contact info is rendered.
  verifiedContact: null as null | {
    email: string;
    phone: string;
    location: string;
  },
};

export const NAVIGATION_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  {
    label: "Education",
    href: "/education",
    children: [
      {
        label: "Study in Ethiopia",
        href: "/education",
        description: "Institutions, pathways, and admission guidance",
      },
      {
        label: "Student Application",
        href: "/education/apply",
        description: "Start your structured application request",
      },
    ],
  },
  {
    label: "Travel",
    href: "/travel",
    children: [
      {
        label: "Travel Services",
        href: "/travel",
        description: "Flights, visa guidance, hotels, and tour enquiries",
      },
      {
        label: "Send a Travel Enquiry",
        href: "/travel#enquiry",
        description: "Request tailored travel planning assistance",
      },
    ],
  },
  { label: "News & Updates", href: "/news" },
  { label: "Contact", href: "/contact" },
];

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "education",
    eyebrow: "STUDY IN ETHIOPIA",
    heading: "Your Gateway to Higher Education in Ethiopia",
    description:
      "Explore academic opportunities in Ethiopia with guidance on institutions, admission pathways, and scholarship information.",
    ctaLabel: "Explore Education",
    ctaHref: "/education",
    secondaryCtaLabel: "Apply Now",
    secondaryCtaHref: "/education/apply",
    imageSrc: "/images/hero-education.jpg",
    imageAlt:
      "Smiling university students walking together in a sunlit campus courtyard holding notebooks",
  },
  {
    id: "travel",
    eyebrow: "TRAVEL WORLDWIDE",
    heading: "Explore the World with Imperial Route",
    description:
      "Get assistance with flight enquiries, visa guidance, hotel reservations, and travel planning.",
    ctaLabel: "Explore Travel Services",
    ctaHref: "/travel",
    imageSrc: "/images/hero-travel.jpg",
    imageAlt:
      "Commercial airplane taking off over a modern airport terminal against a clear blue sky",
  },
];

export const TRUST_INDICATORS = [
  {
    id: "education",
    label: "Education Consultancy",
    description: "Guidance on Ethiopian higher education",
    icon: "GraduationCap" as const,
  },
  {
    id: "travel",
    label: "Travel Agency",
    description: "Coordinated travel planning assistance",
    icon: "Plane" as const,
  },
  {
    id: "trusted",
    label: "Trusted & Reliable",
    description: "Clear communication at every step",
    icon: "ShieldCheck" as const,
  },
  {
    id: "global",
    label: "Global Opportunities",
    description: "Connecting students and travellers",
    icon: "Globe" as const,
  },
];

export const CORE_SERVICES = [
  {
    id: "education-consultancy",
    title: "Education Consultancy",
    summary: "Dedicated guidance for prospective students exploring higher education in Ethiopia.",
    highlights: [
      "University and programme information",
      "Admission guidance",
      "Scholarship information",
      "Student application support",
    ],
    ctaLabel: "Explore Education",
    href: "/education",
    imageSrc: "/images/service-education.jpg",
    imageAlt:
      "University graduate smiling outdoors in dark navy academic gown holding a rolled diploma",
  },
  {
    id: "travel-agency",
    title: "Travel Agency",
    summary: "Personalised enquiry-based assistance for international and regional travel plans.",
    highlights: [
      "Flight booking assistance",
      "Visa guidance",
      "Hotel reservations",
      "Tour packages",
    ],
    ctaLabel: "Explore Travel Services",
    href: "/travel",
    imageSrc: "/images/service-travel.jpg",
    imageAlt:
      "Unbranded white commercial aircraft ascending into a clear deep blue sky above clouds",
  },
];

export const STUDY_PATHWAY_STEPS = [
  {
    step: "01",
    title: "Explore Programmes",
    description:
      "Review available study levels, fields of interest, and general requirements for studying in Ethiopia.",
  },
  {
    step: "02",
    title: "Submit Your Application Request",
    description:
      "Complete our structured multi-step student application form with your academic background and goals.",
  },
  {
    step: "03",
    title: "Receive Consultancy Guidance",
    description:
      "Our team reviews your details and helps clarify institution options, documentation, and timelines.",
  },
  {
    step: "04",
    title: "Prepare for Admission & Travel",
    description:
      "Plan your next steps with coordinated support covering admission follow-ups and travel enquiries.",
  },
];

export const TRAVEL_SERVICES: ServiceItem[] = [
  {
    id: "flights",
    title: "Flight Booking Assistance",
    description:
      "Share your route, preferred dates, and traveller count so our team can assist with suitable flight options.",
    href: "/travel?service=Flight%20booking#enquiry",
    ctaLabel: "Request Assistance",
    imageSrc: "/images/travel-flights.jpg",
    imageAlt: "View of a white aircraft wing flying above sunlit clouds against a blue sky",
  },
  {
    id: "visa",
    title: "Visa Guidance",
    description:
      "Receive practical checklist guidance and enquiry support as you prepare your travel visa application.",
    href: "/travel?service=Visa%20assistance#enquiry",
    ctaLabel: "Request Assistance",
    imageSrc: "/images/travel-visa.jpg",
    imageAlt: "Navy travel folder, notepad, brass pen, and compass neatly arranged on a desk",
  },
  {
    id: "hotels",
    title: "Hotel Reservations",
    description:
      "Tell us your destination, dates, and accommodation preferences for tailored hotel enquiry assistance.",
    href: "/travel?service=Hotel%20reservation#enquiry",
    ctaLabel: "Request Assistance",
    imageSrc: "/images/travel-hotels.jpg",
    imageAlt: "Bright modern hotel lobby lounge with navy armchairs and natural daylight",
  },
  {
    id: "tours",
    title: "Tour Packages",
    description:
      "Enquire about planned itineraries for individuals, families, or visiting groups exploring key destinations.",
    href: "/travel?service=Tour%20package#enquiry",
    ctaLabel: "Request Assistance",
    imageSrc: "/images/travel-tours.jpg",
    imageAlt: "Scenic Ethiopian highlands mountain ridges and green terraced valleys in sunlight",
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    id: "dual-focus",
    title: "Two Integrated Divisions",
    description:
      "Both educational consultancy and travel planning are handled under one roof with equal attention.",
    icon: "Compass" as const,
  },
  {
    id: "transparent-guidance",
    title: "Clear, Honest Guidance",
    description:
      "We distinguish enquiries from confirmed bookings and share factual information without exaggerated promises.",
    icon: "FileCheck2" as const,
  },
  {
    id: "structured-process",
    title: "Structured Intake Flows",
    description:
      "Purpose-built student application and travel enquiry forms collect the right details from the start.",
    icon: "ClipboardList" as const,
  },
  {
    id: "dedicated-support",
    title: "Focused Individual Attention",
    description:
      "Each enquiry is reviewed carefully based on your academic preferences or specific travel requirements.",
    icon: "Users" as const,
  },
];

// Content governance: leave empty until verified by the business owner.
// Sections depending on these arrays stay hidden rather than displaying fake data.
export const VERIFIED_PARTNER_UNIVERSITIES: {
  id: string;
  name: string;
  location: string;
  description: string;
  url?: string;
}[] = [];

export const VERIFIED_NEWS_ITEMS: {
  id: string;
  title: string;
  category: "Scholarship" | "Admission" | "Travel" | "Update";
  date: string;
  summary: string;
}[] = [];

export const VERIFIED_TESTIMONIALS: {
  id: string;
  quote: string;
  author: string;
  role: string;
}[] = [];
