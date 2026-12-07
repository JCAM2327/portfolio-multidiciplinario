export function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");
}

export const siteConfig = {
  name: "José Carlos Alayo Mondragón",
  shortName: "José Alayo",
  tagline: "Construyo puentes entre disciplinas.",
  description:
    "Portfolio multidisciplinario de José Carlos Alayo Mondragón: ciencia, tecnología e ingeniería para resolver problemas reales.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  links: {
    github: process.env.NEXT_PUBLIC_GITHUB_URL || undefined,
    linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL || undefined,
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || undefined,
    contactForm: process.env.NEXT_PUBLIC_CONTACT_FORM_URL || undefined,
    blog: process.env.NEXT_PUBLIC_BLOG_URL || undefined,
  },
} as const;
