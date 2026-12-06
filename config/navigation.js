export const navigationLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  {
    label: "Academics",
    href: "/academics",
    children: [
      { label: "Academic Overview", href: "/academics" },
      { label: "Kindergarten", href: "/academics#kindergarten" },
      { label: "Primary Education", href: "/academics#primary" },
      { label: "Secondary Education", href: "/academics#secondary" },
      { label: "Higher Secondary (11–12)", href: "/academics#higher-secondary" },
    ],
  },
  {
    label: "Competitive Exams",
    href: "/competitive-exams",
    children: [
      { label: "All Programs", href: "/competitive-exams" },
      { label: "JEE Preparation", href: "/competitive-exams/jee" },
      { label: "NEET Preparation", href: "/competitive-exams/neet" },
      { label: "NDA Preparation", href: "/competitive-exams/nda" },
      { label: "MHT-CET Preparation", href: "/competitive-exams/mht-cet" },
      { label: "Latur Pattern", href: "/competitive-exams/latur-pattern" },
    ],
  },
  { label: "Admissions", href: "/admissions" },
  { label: "Campus & Facilities", href: "/campus" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact Us", href: "/contact" },
];
