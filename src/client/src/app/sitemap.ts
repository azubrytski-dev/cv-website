import type { MetadataRoute } from 'next';
import { cvData } from '../data/cv';
import { experiencePath, siteUrl } from '../lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${siteUrl}/` }, ...cvData.experience.map(role => ({ url: `${siteUrl}${experiencePath(role)}` }))];
}
