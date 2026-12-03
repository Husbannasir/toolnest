import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "https://toolnest.vercel.app";
  const routes = ["", "/about", "/contact", "/privacy", "/terms", "/tools/age-calculator", "/tools/percentage-calculator", "/tools/word-counter", "/tools/unit-converter", "/tools/bmi-calculator", "/tools/discount-calculator"];
  return routes.map(route => ({ url: `${base}${route}`, lastModified: new Date(), changeFrequency: route.startsWith("/tools") ? "monthly" : "yearly", priority: route === "" ? 1 : route.startsWith("/tools") ? 0.8 : 0.5 }));
}
