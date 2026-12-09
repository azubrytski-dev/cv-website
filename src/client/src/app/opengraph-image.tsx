import { ImageResponse } from 'next/og';
import { cvData } from '../data/cv';

export const alt = 'Andrei Zubrytski — Senior Software Engineer | .NET, React, AWS';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', width: '100%', height: '100%', padding: 80, background: '#11161C', color: '#E7ECF2', borderBottom: '12px solid #89BFA8' }}>
      <div style={{ display: 'flex', fontSize: 28, color: '#89BFA8', marginBottom: 32 }}>azubrytski.dev</div>
      <div style={{ display: 'flex', fontSize: 72, fontWeight: 700 }}>{cvData.contact.name}</div>
      <div style={{ display: 'flex', fontSize: 38, marginTop: 20 }}>{cvData.contact.title}</div>
      <div style={{ display: 'flex', fontSize: 30, color: '#A8B4C2', marginTop: 36 }}>.NET · React · AWS | {cvData.contact.location}</div>
    </div>,
    size,
  );
}
