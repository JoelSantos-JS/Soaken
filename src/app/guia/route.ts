import { guideLastModified, renderGuide } from '@/lib/guide';
import { langFor } from '@/lib/lang';

export function GET(request: Request) {
  const lang = langFor(request.headers.get('x-vercel-ip-country'));
  return new Response(renderGuide(lang), {
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Content-Language': lang === 'pt' ? 'pt-BR' : 'en',
      'Cache-Control': 'private, no-store',
      'Vary': 'X-Vercel-IP-Country',
      'Last-Modified': guideLastModified,
    },
  });
}
