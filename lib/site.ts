/**
 * Single source of truth for brand, contact details and navigation.
 * Everything here comes from the original Aerolens site — edit in one place.
 */

export const site = {
  name: "Aerolens",
  pilot: "Naga Raju",
  tagline: "Capturing the world from above",
  description:
    "Aerolens is the aerial cinematography practice of Naga Raju, a DGCA certified drone pilot creating cinematic aerial and FPV films for brands, real estate and events.",
  email: "girukulanagaraju@gmail.com",
  phone: "+918897357398",
  phoneDisplay: "+91 88973 57398",
  whatsapp: "https://wa.me/918897357398",
  socials: [
    { label: "Instagram", handle: "@_aerolens_", href: "https://www.instagram.com/_aerolens_" },
    { label: "YouTube", handle: "@aerolens-22", href: "https://www.youtube.com/@aerolens-22" },
    { label: "WhatsApp", handle: "+91 88973 57398", href: "https://wa.me/918897357398" },
  ],
} as const;

export const nav = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Approach", href: "#approach" },
  { label: "Contact", href: "#contact" },
] as const;

export function siteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL)
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  return "http://localhost:3000";
}
