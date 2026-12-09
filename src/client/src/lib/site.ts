import { cvData } from '../data/cv';
import type { Experience } from '../models/Experience';

export const siteUrl = 'https://azubrytski.dev';
export const siteTitle = 'Andrei Zubrytski — Senior .NET & React Engineer | CV';
export const siteDescription = 'Senior Software Engineer in Tbilisi, Georgia. .NET, React and AWS across fintech, healthcare and enterprise integrations. Explore experience and download CV.';

export function experiencePath(experience: Experience) {
  const slug = `${experience.company}-${experience.role}`.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  return `/experience/${slug}`;
}

export const profileSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  '@id': `${siteUrl}/#profile`,
  url: `${siteUrl}/`,
  mainEntity: {
    '@type': 'Person',
    '@id': `${siteUrl}/#person`,
    name: cvData.contact.name,
    jobTitle: cvData.contact.title,
    url: `${siteUrl}/`,
    address: { '@type': 'PostalAddress', addressLocality: 'Tbilisi', addressCountry: 'GE' },
    sameAs: [cvData.contact.github, cvData.contact.linkedin],
    alumniOf: [...new Set(cvData.education.map(item => item.institution))].map(name => ({ '@type': 'CollegeOrUniversity', name })),
  },
};
