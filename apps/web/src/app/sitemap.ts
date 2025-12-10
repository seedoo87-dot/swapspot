
import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_BASE_URL || 'https://swapspot.example';
  return [
    { url: `${base}/en`, changefreq: 'daily', priority: 0.8 },
    { url: `${base}/de`, changefreq: 'daily', priority: 0.8 },
    { url: `${base}/en/listings`, changefreq: 'daily', priority: 0.7 },
    { url: `${base}/de/listings`, changefreq: 'daily', priority: 0.7 }
  ];
}
