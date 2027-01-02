export type UniversityType = "public" | "private";

export interface University {
  id: string;
  name: string;
  shortName: string;
  type: UniversityType;
  typeLabel: "Public Government University" | "Private University";
  location: string;
  region: string;
  founded: string;
  campusCount: string;
  campuses: string[];
  shortDescription: string;
  description: string;
  focusAreas: string[];
  website: string;
  logoSrc: string;
  campusImageSrc: string;
  featuredOrder?: number;
  isRepresentativePhoto?: boolean;
}

export const ETHIOPIAN_UNIVERSITIES: University[] = [
  {
    id: "addis-ababa-university",
    name: "Addis Ababa University",
    shortName: "AAU",
    type: "public",
    typeLabel: "Public Government University",
    location: "Addis Ababa",
    region: "Addis Ababa City Administration",
    founded: "1950",
    campusCount: "14 Campuses",
    campuses: [
      "Sidist Kilo (Main Campus)",
      "Arat Kilo (Natural & Computational Sciences)",
      "Amist Kilo (Addis Ababa Institute of Technology)",
      "Tikur Anbessa (College of Health Sciences)",
      "Bishoftu (Veterinary Medicine & Agriculture)",
    ],
    shortDescription:
      "Ethiopia's oldest and largest public research university, offering wide-ranging undergraduate and postgraduate programmes across 14 campuses.",
    description:
      "Established in 1950 as the University College of Addis Ababa, Addis Ababa University is Ethiopia's premier comprehensive research university. It hosts major colleges spanning medicine, engineering, law, business, natural sciences, humanities, and graduate studies across campuses in Addis Ababa and Bishoftu.",
    focusAreas: [
      "Medicine & Health Sciences",
      "Engineering & Technology",
      "Law & Governance",
      "Natural Sciences & Computing",
      "Business & Economics",
    ],
    website: "https://www.aau.edu.et",
    logoSrc: "/images/universities/logos/aau.png",
    campusImageSrc: "/images/universities/campuses/aau.jpg",
    featuredOrder: 1,
  },
  {
    id: "jimma-university",
    name: "Jimma University",
    shortName: "JU",
    type: "public",
    typeLabel: "Public Government University",
    location: "Jimma",
    region: "Oromia Region",
    founded: "1999",
    campusCount: "4 Main Campuses",
    campuses: [
      "Main Campus (Jimma)",
      "Institute of Technology Campus",
      "College of Agriculture & Veterinary Medicine",
      "Business & Economics Campus",
      "Agaro Campus & Health Teaching Centers",
    ],
    shortDescription:
      "A leading public research university known for community-based education, health sciences, agriculture, and engineering.",
    description:
      "Jimma University traces its roots to the Jimma College of Agriculture (1952) and the Jimma Institute of Health Sciences (1983), uniting as a full public university in 1999. Widely respected for its community-based education philosophy, it delivers strong programmes across medicine, public health, agriculture, and engineering.",
    focusAreas: [
      "Public Health & Medicine",
      "Agriculture & Veterinary Medicine",
      "Engineering & Computing",
      "Business & Economics",
      "Social Sciences & Law",
    ],
    website: "https://www.ju.edu.et",
    logoSrc: "/images/universities/logos/ju.png",
    campusImageSrc: "/images/universities/campuses/ju.jpg",
    featuredOrder: 2,
    isRepresentativePhoto: true,
  },
  {
    id: "haramaya-university",
    name: "Haramaya University",
    shortName: "HU",
    type: "public",
    typeLabel: "Public Government University",
    location: "Haramaya",
    region: "Oromia Region",
    founded: "1954",
    campusCount: "3 Main Campus Sites",
    campuses: [
      "Main Administrative Campus (Haramaya)",
      "Haramaya Institute of Technology (HiT)",
      "College of Health & Medical Sciences (Harar)",
      "Station & Veterinary Facilities",
    ],
    shortDescription:
      "One of Ethiopia's historic public universities, recognized for agricultural sciences, health & medical sciences, and engineering.",
    description:
      "Founded in 1954 as the Imperial Ethiopian College of Agricultural and Mechanical Arts, Haramaya University is one of Ethiopia's oldest higher-education institutions. Located near Harar and Dire Dawa, it offers extensive undergraduate and graduate study options across agriculture, medicine, veterinary science, technology, and law.",
    focusAreas: [
      "Agriculture & Environmental Sciences",
      "Health & Medical Sciences",
      "Veterinary Medicine",
      "Engineering & Technology",
      "Education & Humanities",
    ],
    website: "https://www.haramaya.edu.et",
    logoSrc: "/images/universities/logos/hru.png",
    campusImageSrc: "/images/universities/campuses/hru.jpg",
    featuredOrder: 3,
  },
  {
    id: "jigjiga-university",
    name: "Jigjiga University",
    shortName: "JJU",
    type: "public",
    typeLabel: "Public Government University",
    location: "Jigjiga",
    region: "Somali Region",
    founded: "2007",
    campusCount: "3 Main Campuses",
    campuses: [
      "Main Campus (Jigjiga)",
      "College of Dryland Agriculture Campus",
      "College of Medicine & Health Sciences Campus",
    ],
    shortDescription:
      "A growing public university in eastern Ethiopia serving students across medicine, engineering, dryland agriculture, and business.",
    description:
      "Established in 2007 in the capital of the Somali Regional State, Jigjiga University plays a vital role in expanding higher education in eastern Ethiopia. Its faculties cover medicine and health sciences, engineering and technology, dryland agriculture, veterinary medicine, business, and social sciences.",
    focusAreas: [
      "Medicine & Health Sciences",
      "Dryland Agriculture",
      "Engineering & Computing",
      "Business & Economics",
      "Social Sciences & Humanities",
    ],
    website: "https://www.jju.edu.et",
    logoSrc: "/images/universities/logos/jju.png",
    campusImageSrc: "/images/universities/campuses/jju.jpg",
    featuredOrder: 4,
    isRepresentativePhoto: true,
  },
  {
    id: "university-of-gondar",
    name: "University of Gondar",
    shortName: "UoG",
    type: "public",
    typeLabel: "Public Government University",
    location: "Gondar",
    region: "Amhara Region",
    founded: "1954",
    campusCount: "5 Campuses",
    campuses: [
      "Atse Tewodros Campus",
      "Maraki Campus",
      "Atse Fasil Campus",
      "College of Medicine & Health Sciences (CMHS)",
      "Tseda Campus",
    ],
    shortDescription:
      "Renowned public university rooted in Ethiopia's historic Public Health College, offering medical, engineering, and science degrees.",
    description:
      "Dating back to the Public Health College and Training Centre founded in 1954, the University of Gondar gained full autonomous university status in 2004. It operates five campuses across Gondar and is widely recognized for medicine, health sciences, veterinary studies, informatics, and social sciences.",
    focusAreas: [
      "Medicine & Public Health",
      "Informatics & Engineering",
      "Veterinary Medicine",
      "Law & Governance",
      "Social Sciences",
    ],
    website: "https://uog.edu.et",
    logoSrc: "/images/universities/logos/uog.png",
    campusImageSrc: "/images/universities/campuses/uog.jpg",
  },
  {
    id: "bahir-dar-university",
    name: "Bahir Dar University",
    shortName: "BDU",
    type: "public",
    typeLabel: "Public Government University",
    location: "Bahir Dar",
    region: "Amhara Region",
    founded: "2000",
    campusCount: "9 Campuses",
    campuses: [
      "Peda (Main) Campus",
      "Poly / Bahir Dar Institute of Technology (BiT)",
      "Selam Campus (Textile & Fashion)",
      "Zenzelma Campus (Agriculture)",
      "Tibebe Ghion & Felege Hiwot Health Campuses",
    ],
    shortDescription:
      "A prominent multi-campus public university near Lake Tana, known for engineering, textile technology, medicine, and education.",
    description:
      "Formed by merging the Bahir Dar Polytechnic Institute (1963) and Bahir Dar Teachers' College (1972), Bahir Dar University spans nine campuses across the lakeside city of Bahir Dar. It is especially well regarded for its Institute of Technology, textile engineering, medicine, law, and maritime training.",
    focusAreas: [
      "Engineering & Technology",
      "Textile & Fashion Technology",
      "Medicine & Health Sciences",
      "Agriculture & Environmental Sciences",
      "Education & Business",
    ],
    website: "https://www.bdu.edu.et",
    logoSrc: "/images/universities/logos/bdu.png",
    campusImageSrc: "/images/universities/campuses/bdu.jpg",
  },
  {
    id: "hawassa-university",
    name: "Hawassa University",
    shortName: "HU",
    type: "public",
    typeLabel: "Public Government University",
    location: "Hawassa",
    region: "Sidama Region",
    founded: "2000",
    campusCount: "7 Campuses",
    campuses: [
      "Main Campus (Hawassa)",
      "College of Agriculture",
      "Hawassa Institute of Technology",
      "College of Medicine & Health Sciences",
      "Wondo Genet College of Forestry & Natural Resources",
      "Awada & Daye Campuses",
    ],
    shortDescription:
      "Major lakeside public university with 7 campuses spanning agriculture, forestry, technology, health sciences, and business.",
    description:
      "Originally established as Debub University in 1999/2000 and renamed Hawassa University in 2006, its roots extend back to the Awassa College of Agriculture (1976). Operating seven distinct campuses including the renowned Wondo Genet College of Forestry, it serves a diverse student body across southern Ethiopia.",
    focusAreas: [
      "Agriculture & Forestry",
      "Engineering & Technology",
      "Medicine & Health Sciences",
      "Business & Economics",
      "Natural & Computational Sciences",
    ],
    website: "https://www.hu.edu.et",
    logoSrc: "/images/universities/logos/hu.png",
    campusImageSrc: "/images/universities/campuses/hu.jpg",
  },
  {
    id: "mekelle-university",
    name: "Mekelle University",
    shortName: "MU",
    type: "public",
    typeLabel: "Public Government University",
    location: "Mekelle",
    region: "Tigray Region",
    founded: "2000",
    campusCount: "5 Campuses",
    campuses: [
      "Endayesus (Main) Campus",
      "Adi Haqi Campus",
      "Ayder Campus (Health Sciences)",
      "Aynalem Campus",
      "Kalamino Campus",
    ],
    shortDescription:
      "Established public research university with five campuses across Mekelle covering engineering, medicine, law, and dryland studies.",
    description:
      "Mekelle University was founded in 2000 through the merger of Mekelle Business College and Mekelle University College, with academic roots extending to 1991. It operates across five campuses offering diverse programmes in engineering, health sciences, dryland agriculture, law, and business.",
    focusAreas: [
      "Medicine & Ayder Health Sciences",
      "Engineering & Architecture",
      "Dryland Agriculture",
      "Business & Economics",
      "Law & Governance",
    ],
    website: "https://www.mu.edu.et",
    logoSrc: "/images/universities/logos/mu.png",
    campusImageSrc: "/images/universities/campuses/mu.jpg",
  },
  {
    id: "adama-science-and-technology-university",
    name: "Adama Science and Technology University",
    shortName: "ASTU",
    type: "public",
    typeLabel: "Public Government University",
    location: "Adama",
    region: "Oromia Region",
    founded: "1993",
    campusCount: "1 Main Campus",
    campuses: ["Main Campus (Adama)"],
    shortDescription:
      "Specialized public science and technology university focused on engineering, applied sciences, computing, and innovation.",
    description:
      "Tracing its origin to Nazareth Technical College (1993), Adama Science and Technology University is one of Ethiopia's dedicated centers of excellence for science and engineering education. Its focused curriculum emphasizes applied research, computing, civil and mechanical engineering, and industrial innovation.",
    focusAreas: [
      "Electrical & Mechanical Engineering",
      "Civil Engineering & Architecture",
      "Computer Science & Software Engineering",
      "Applied Natural Sciences",
      "Materials Science & Energy",
    ],
    website: "https://www.astu.edu.et",
    logoSrc: "/images/universities/logos/astu.png",
    campusImageSrc: "/images/universities/campuses/astu.jpg",
    isRepresentativePhoto: true,
  },
  {
    id: "dire-dawa-university",
    name: "Dire Dawa University",
    shortName: "DDU",
    type: "public",
    typeLabel: "Public Government University",
    location: "Dire Dawa",
    region: "Dire Dawa City Administration",
    founded: "2007",
    campusCount: "2 Main Campuses",
    campuses: ["Main Campus (Dire Dawa)", "Technical & Vocational Campus"],
    shortDescription:
      "A dynamic public university located in Ethiopia's eastern commercial hub, offering engineering, health, law, and business degrees.",
    description:
      "Founded in 2007 after beginning as a satellite campus of Haramaya University in 2005, Dire Dawa University serves students from across eastern Ethiopia and beyond. It offers programmes spanning technology, medicine and health sciences, business and economics, law, and social sciences.",
    focusAreas: [
      "Engineering & Technology",
      "Medicine & Health Sciences",
      "Business & Economics",
      "Law & Humanities",
      "Natural Sciences",
    ],
    website: "https://www.ddu.edu.et",
    logoSrc: "/images/universities/logos/ddu.png",
    campusImageSrc: "/images/universities/campuses/ddu.jpg",
    isRepresentativePhoto: true,
  },
  {
    id: "unity-university",
    name: "Unity University",
    shortName: "UU",
    type: "private",
    typeLabel: "Private University",
    location: "Addis Ababa",
    region: "Addis Ababa & Regional Branches",
    founded: "1991",
    campusCount: "Multiple Campuses",
    campuses: ["Gerji / Al-Amoudi Campus (Addis Ababa)", "CMC Campus (Addis Ababa)", "Adama Branch", "Dessie Branch"],
    shortDescription:
      "Ethiopia's first privately owned full university, widely recognized for business, economics, engineering, and computing.",
    description:
      "Established in 1991 and recognized as Ethiopia's pioneering private university, Unity University operates major urban campuses in Addis Ababa alongside regional branches. It provides undergraduate and graduate programmes focused on business leadership, computer science, architecture, and engineering.",
    focusAreas: [
      "Business & Management",
      "Accounting & Finance",
      "Architecture & Civil Engineering",
      "Computer Science & IT",
      "Economics & Development",
    ],
    website: "https://uu.edu.et",
    logoSrc: "/images/universities/logos/uu.png",
    campusImageSrc: "/images/universities/campuses/uu.jpg",
    isRepresentativePhoto: true,
  },
  {
    id: "st-marys-university",
    name: "St. Mary's University",
    shortName: "SMU",
    type: "private",
    typeLabel: "Private University",
    location: "Addis Ababa",
    region: "Addis Ababa & Distance Centers",
    founded: "1998",
    campusCount: "Main Campus + Regional Centers",
    campuses: ["Mexico Square Main Campus (Addis Ababa)", "School of Graduate Studies", "Nationwide Distance Coordination Centers"],
    shortDescription:
      "A respected private university in Addis Ababa known for quality undergraduate, graduate, and open & distance education.",
    description:
      "Founded in 1998 as a college and granted full university status in 2013, St. Mary's University has built a strong reputation in higher education quality assurance, business, informatics, and distance learning across Ethiopia from its headquarters near Mexico Square in Addis Ababa.",
    focusAreas: [
      "Business Administration & Accounting",
      "Computer Science & Informatics",
      "Marketing & Management",
      "Agricultural Economics",
      "Open & Distance Education",
    ],
    website: "https://smuc.edu.et",
    logoSrc: "/images/universities/logos/smu.png",
    campusImageSrc: "/images/universities/campuses/smu.jpg",
    isRepresentativePhoto: true,
  },
  {
    id: "admas-university",
    name: "Admas University",
    shortName: "AU",
    type: "private",
    typeLabel: "Private University",
    location: "Addis Ababa",
    region: "Addis Ababa & Regional Campuses",
    founded: "1998",
    campusCount: "Multiple Campuses",
    campuses: ["Mekanissa Campus (Addis Ababa)", "Olympia & Other City Campuses", "Bishoftu Campus", "Mekelle & Distance Centers"],
    shortDescription:
      "A leading private university offering practical degrees in business, accounting, computer science, and distance studies.",
    description:
      "Beginning in 1998 as a business training center and elevated to university status in 2014, Admas University runs multiple campuses in Addis Ababa and regional cities. It focuses on career-oriented programmes in accounting, management, information technology, and economics.",
    focusAreas: [
      "Accounting & Finance",
      "Computer Science & IT",
      "Business Management",
      "Economics & Project Management",
      "Distance Learning",
    ],
    website: "https://www.admasuniversity.edu.et",
    logoSrc: "/images/universities/logos/au.png",
    campusImageSrc: "/images/universities/campuses/au.jpg",
    isRepresentativePhoto: true,
  },
  {
    id: "rift-valley-university",
    name: "Rift Valley University",
    shortName: "RVU",
    type: "private",
    typeLabel: "Private University",
    location: "Adama / Nationwide",
    region: "Oromia & Multiple Regions",
    founded: "2000",
    campusCount: "20+ Campuses Nationwide",
    campuses: ["Adama Main Campus", "Addis Ababa Campuses", "Asella, Bishoftu & Harar", "Jimma & Regional Campuses", "Hargeisa Branch"],
    shortDescription:
      "One of Ethiopia's largest private university networks with extensive regional access across health, business, and technology.",
    description:
      "Founded in October 2000 in Adama, Rift Valley University has grown into one of the largest private higher-education networks in Ethiopia, serving students across dozens of regional campuses and neighboring Hargeisa in health sciences, business, computing, and law.",
    focusAreas: [
      "Health Sciences & Nursing",
      "Accounting & Business",
      "Computer Science & Engineering",
      "Law & Social Sciences",
      "Public Health & Postgraduate Studies",
    ],
    website: "https://riftvalleyuniversity.org",
    logoSrc: "/images/universities/logos/rvu.png",
    campusImageSrc: "/images/universities/campuses/rvu.jpg",
    isRepresentativePhoto: true,
  },
  {
    id: "harambee-university",
    name: "Harambee University",
    shortName: "HBU",
    type: "private",
    typeLabel: "Private University",
    location: "Adama",
    region: "Oromia & Addis Ababa",
    founded: "2002",
    campusCount: "7+ Campuses",
    campuses: ["Adama Main Campus", "Addis Ababa (Mexico & CMC)", "Fitche Selale", "Bale Robe", "Holeta, Awash Lucy & Abomsa"],
    shortDescription:
      "A growing private university headquartered in Adama with branch campuses offering business, computing, health, and education.",
    description:
      "Established in 2002 in Adama City, Harambee University operates its main campus alongside branch campuses including Addis Ababa, Fitche Selale, Bale Robe, and Holeta. It offers accessible undergraduate and postgraduate study pathways across business, technology, health sciences, and social disciplines.",
    focusAreas: [
      "Business & Management",
      "Accounting & Finance",
      "Computer Science & IT",
      "Health Sciences",
      "Education & Social Sciences",
    ],
    website: "https://harambeeuniversity.edu.et",
    logoSrc: "/images/universities/logos/hbu.png",
    campusImageSrc: "/images/universities/campuses/hbu.jpg",
    isRepresentativePhoto: true,
  },
];

export const FEATURED_HOME_UNIVERSITIES = ETHIOPIAN_UNIVERSITIES.filter(
  (u) => typeof u.featuredOrder === "number"
).sort((a, b) => (a.featuredOrder ?? 99) - (b.featuredOrder ?? 99));
