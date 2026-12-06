export default function sitemap() {
  const baseUrl = "https://castleviewacademy.in";
  const routes = [
    "",
    "/about",
    "/academics",
    "/admissions",
    "/competitive-exams",
    "/competitive-exams/jee",
    "/competitive-exams/neet",
    "/competitive-exams/nda",
    "/competitive-exams/mht-cet",
    "/competitive-exams/latur-pattern",
    "/campus",
    "/gallery",
    "/contact",
    "/privacy-policy",
    "/terms-and-conditions",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : 0.8,
  }));
}
