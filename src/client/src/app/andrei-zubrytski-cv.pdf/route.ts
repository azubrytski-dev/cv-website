import { createCvPdf } from '../../lib/cv-pdf';

export const runtime = 'nodejs';
export const dynamic = 'force-static';

export async function GET() {
  const pdf = await createCvPdf();

  return new Response(new Uint8Array(pdf), {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': 'attachment; filename="andrei-zubrytski-cv.pdf"',
      'Cache-Control': 'public, max-age=3600, must-revalidate',
    },
  });
}
