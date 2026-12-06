export const schoolConfig = {
  name: "Castle View Academy",
  shortName: "CVA",
  tagline: "Where Knowledge Builds Character, and Dreams Become Reality.",
  altTagline: "Shaping Bright Minds. Building Tomorrow's Leaders.",
  established: 1992,
  location: {
    addressLine: "Hanbarwadi, Gargoti",
    taluka: "Bhudargad",
    district: "Kolhapur",
    state: "Maharashtra",
    country: "India",
    fullAddress: "Hanbarwadi, Gargoti, Tal. Bhudargad, Dist. Kolhapur, Maharashtra, India",
    mapEmbedUrl: "", // Configurable: add Google Maps embed URL once exact coordinates are confirmed
  },
  logo: {
    src: "/logo/castle-view-logo.jpg",
    alt: "Castle View Academy, Gargoti Official Crest Logo",
  },
  contact: {
    // Configurable: populate with official school contact details
    phone: "",
    whatsapp: "",
    email: "",
    officeHours: "Monday – Saturday | 8:30 AM – 4:00 PM",
    formEndpoint: process.env.NEXT_PUBLIC_FORM_ENDPOINT || "",
  },
  social: {
    // Configurable: add official social media URLs only
    facebook: "",
    instagram: "",
    youtube: "",
    linkedin: "",
  },
  academics: {
    coverage: "KG – Class 10 | Classes 11 – 12",
    boards: [
      {
        id: "cbse",
        name: "CBSE",
        fullName: "Central Board of Secondary Education",
        description:
          "Structured national curriculum emphasizing conceptual clarity, analytical thinking, and holistic student development.",
        levelsNote: "Configurable board-to-class mapping",
      },
      {
        id: "ssc",
        name: "SSC",
        fullName: "Maharashtra State Board (SSC)",
        description:
          "Strong foundational schooling aligned with the Maharashtra State Board up to Class 10, building academic confidence and regional excellence.",
        levelsNote: "Configurable board-to-class mapping",
      },
      {
        id: "hsc",
        name: "HSC",
        fullName: "Maharashtra State Board (HSC)",
        description:
          "Higher Secondary education for Classes 11 and 12, integrating board mastery with focused competitive exam preparation.",
        levelsNote: "Classes 11 & 12",
      },
    ],
    levels: [
      {
        id: "kindergarten",
        title: "Kindergarten",
        range: "Nursery, LKG & UKG",
        description:
          "A joyful, nurturing early-learning environment that sparks curiosity, language skills, social confidence, and foundational numeracy.",
        highlights: [
          "Play-way & activity-based learning",
          "Safe, welcoming classroom environment",
          "Motor skills & creative expression",
        ],
      },
      {
        id: "primary",
        title: "Primary Education",
        range: "Classes 1 to 5",
        description:
          "Building strong literacy, numeracy, scientific curiosity, and good study habits through engaging classroom and co-curricular experiences.",
        highlights: [
          "Strong conceptual foundations",
          "Interactive classroom activities",
          "Values, discipline & communication",
        ],
      },
      {
        id: "secondary",
        title: "Secondary Education",
        range: "Classes 6 to 10",
        description:
          "Deepening subject mastery, critical thinking, and board examination readiness while encouraging sports, leadership, and cultural participation.",
        highlights: [
          "Structured board exam preparation",
          "Science & computer practicals",
          "Academic mentoring & doubt resolution",
        ],
      },
      {
        id: "higher-secondary",
        title: "Higher Secondary Education",
        range: "Classes 11 & 12",
        description:
          "Focused academic rigor for senior students combining board excellence with dedicated preparation for JEE, NEET, NDA, and MHT-CET.",
        highlights: [
          "Integrated competitive exam coaching",
          "Latur Pattern disciplined practice",
          "Career & entrance guidance",
        ],
      },
    ],
  },
  competitiveExams: [
    {
      slug: "jee",
      title: "JEE Preparation",
      shortTitle: "JEE",
      category: "Engineering Entrance",
      description:
        "Comprehensive preparation for Joint Entrance Examination (Main & Advanced) focusing on Physics, Chemistry, and Mathematics with deep conceptual clarity.",
      approach:
        "Structured problem-solving sessions, regular practice tests, and analytical doubt-clearing.",
    },
    {
      slug: "neet",
      title: "NEET Preparation",
      shortTitle: "NEET",
      category: "Medical Entrance",
      description:
        "Focused coaching for National Eligibility cum Entrance Test (NEET-UG) with thorough NCERT mastery in Biology, Chemistry, and Physics.",
      approach:
        "Concept-driven teaching, diagram & assertion-reason practice, and timed mock assessments.",
    },
    {
      slug: "nda",
      title: "NDA Preparation",
      shortTitle: "NDA",
      category: "Defence Entrance",
      description:
        "Disciplined academic and aptitude preparation for the National Defence Academy (NDA) examination, building Mathematics, General Ability, and officer-like discipline.",
      approach:
        "Balanced focus on written examination readiness, general awareness, and physical/mental discipline.",
    },
    {
      slug: "mht-cet",
      title: "MHT-CET Preparation",
      shortTitle: "MHT-CET",
      category: "State Entrance",
      description:
        "Targeted preparation for Maharashtra Common Entrance Test (MHT-CET) for Engineering and Pharmacy admissions across Maharashtra.",
      approach:
        "Speed, accuracy, and state-board-aligned MCQ mastery with regular chapter-wise tests.",
    },
    {
      slug: "latur-pattern",
      title: "Latur Pattern",
      shortTitle: "Latur Pattern",
      category: "Academic Methodology",
      description:
        "A proven, disciplined academic methodology emphasizing daily practice, structured testing, conceptual depth, and consistent faculty mentoring.",
      approach:
        "Systematic study schedules, cumulative revision, and personalized academic tracking.",
    },
  ],
  campusMedia: [
    {
      id: "main-campus-blue",
      title: "Main Academic Campus",
      category: "Campus",
      src: "/images/campus/main-building-blue.jpg",
      alt: "Castle View Academy main school building with green lawn and garden in Gargoti",
      caption: "Main academic building surrounded by landscaped gardens in Hanbarwadi, Gargoti.",
    },
    {
      id: "main-campus-terracotta",
      title: "Campus Courtyard & Lawn",
      category: "Campus",
      src: "/images/campus/main-building-terracotta.jpg",
      alt: "Castle View Academy campus courtyard and green lawn",
      caption: "Spacious, welcoming school campus designed for a calm and focused learning atmosphere.",
    },
    {
      id: "academic-wing",
      title: "Secondary & Junior College Wing",
      category: "Infrastructure",
      src: "/images/campus/academic-wing.jpg",
      alt: "Castle View Academy secondary and higher secondary academic wing",
      caption: "Dedicated academic wing supporting secondary and higher secondary classrooms.",
    },
    {
      id: "admission-brochure",
      title: "Admissions & Academic Overview",
      category: "Academics",
      src: "/images/highlights/admission-brochure.jpg",
      alt: "Castle View Academy and Junior College of Science admission overview",
      caption: "Academic programs from KG to Class 10 and Classes 11–12 with JEE, NEET, and MHT-CET.",
    },
    {
      id: "news-feature",
      title: "Community & Press Feature",
      category: "Events",
      src: "/images/highlights/news-feature.jpg",
      alt: "Castle View Academy Gargoti featured in regional press",
      caption: "Castle View Academy's continued commitment to quality education in Gargoti.",
    },
    {
      id: "student-bus-arrival",
      title: "Morning Campus Arrival",
      category: "Student Life",
      src: "/images/students/student-bus.jpg",
      alt: "Student arriving at school campus by bus",
      caption: "Safe, welcoming morning arrival and school transport connectivity.",
    },
    {
      id: "students-walking-campus",
      title: "Vibrant Student Community",
      category: "Student Life",
      src: "/images/students/students-walking.jpg",
      alt: "Students in school uniform walking together on campus",
      caption: "Confident, cheerful learners growing together in a supportive campus environment.",
    },
  ],
  // Configurable: add verified testimonials when available; hidden when empty
  testimonials: [],
  // Configurable: add verified historical milestones since 1992
  timeline: [
    {
      year: "1992",
      title: "Foundation of Castle View Academy",
      description:
        "Established in Gargoti, Maharashtra, with a vision to provide quality, value-based education to students in the region.",
    },
    {
      year: "Growth",
      title: "Expanding Academic Horizons",
      description:
        "Grew to serve students from Kindergarten through Class 10 and Higher Secondary (Classes 11 & 12), supporting CBSE, SSC, and HSC pathways.",
    },
    {
      year: "Present",
      title: "Schooling & Competitive Excellence",
      description:
        "Integrating strong foundational schooling with Latur Pattern academic rigor and dedicated preparation for JEE, NEET, NDA, and MHT-CET.",
    },
  ],
};
