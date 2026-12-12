import type { Metadata } from 'next';
import Landing from '@/components/Landing';
import { requestLang } from '@/lib/request-lang';

export async function generateMetadata(): Promise<Metadata> {
  const lang = await requestLang();
  const pt = lang === 'pt';
  return {
    alternates: { canonical: 'https://soaken.com.br/' },
    openGraph: {
      title: pt ? 'Soaken — Do que você assiste ao que você fala' : 'Soaken — From watching to speaking',
      description: pt ? 'Veja a transcrição em ação e baixe o Soaken para Windows.' : 'See the transcript in action and download Soaken for Windows.',
      locale: pt ? 'pt_BR' : 'en_US',
      url: 'https://soaken.com.br/',
      type: 'website',
    },
  };
}

export default function Home() {
  return <Landing />;
}
