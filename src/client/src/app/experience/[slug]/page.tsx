import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { cvData } from '../../../data/cv';
import { experiencePath, siteUrl } from '../../../lib/site';

export const dynamicParams = false;
export function generateStaticParams() {
  return cvData.experience.map(role => ({ slug: experiencePath(role).split('/').pop()! }));
}
async function getRole(params: Promise<{ slug: string }>) {
  const { slug } = await params;
  const role = cvData.experience.find(item => experiencePath(item) === `/experience/${slug}`);
  if (!role) notFound();
  return role;
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const role = await getRole(params);
  const title = `${role.role} at ${role.company} | ${cvData.contact.name}`;
  const url = `${siteUrl}${experiencePath(role)}`;
  return {
    title, description: role.description, alternates: { canonical: url },
    openGraph: { title, description: role.description, url, type: 'article', images: [{ url: '/opengraph-image', width: 1200, height: 630 }] },
    twitter: { card: 'summary_large_image', title, description: role.description, images: ['/opengraph-image'] },
  };
}
export default async function ExperiencePage({ params }: { params: Promise<{ slug: string }> }) {
  const role = await getRole(params);
  return <article style={{ padding: '3rem 0', maxWidth: '48rem', lineHeight: 1.7 }}>
    <Link href="/#experience" style={{ color: 'var(--cv-color-link)' }}>← Back to all experience</Link>
    <h1>{role.role} at {role.company}</h1>
    <p>{cvData.contact.name} · {role.startDate} — {role.endDate}</p>
    <p>{role.description}</p>
    <h2>Responsibilities and contributions</h2>
    <ul>{role.responsibilities.map(item => <li key={item} style={{ marginBottom: '1rem' }}>{item}</li>)}</ul>
    <h2>Technologies</h2>
    <p>{role.techStack}</p>
  </article>;
}
