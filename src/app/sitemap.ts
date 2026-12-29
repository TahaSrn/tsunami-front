import type { MetadataRoute } from "next";

const BASE_URL = "https://sunamitkd.ir";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    { url: BASE_URL, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${BASE_URL}/about`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/classes`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE_URL}/coaches`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/achievements`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/contact`, lastModified, changeFrequency: "monthly", priority: 0.7 },
  ];
}
