// File: src/app/sitemap.ts
import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://services.growsharecapital.org';
  const lastModified = new Date();

  return [
    { url: baseUrl, lastModified, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${baseUrl}/web-development`, lastModified, changeFrequency: 'weekly', priority: 0.95 },
    { url: `${baseUrl}/web-development/terms`, lastModified, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${baseUrl}/safuras`, lastModified, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/safuras/bakery`, lastModified, changeFrequency: 'weekly', priority: 0.85 },
    { url: `${baseUrl}/safuras/henna`, lastModified, changeFrequency: 'weekly', priority: 0.85 },
    { url: `${baseUrl}/safuras/art`, lastModified, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/safuras/booking`, lastModified, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/safuras/waitlist`, lastModified, changeFrequency: 'weekly', priority: 0.7 },
  ];
}
