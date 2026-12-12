import type { Metadata } from 'next';
import { I18nProvider } from '@/lib/i18n-context';
import { requestLang } from '@/lib/request-lang';
import { translations } from '@/lib/translations';
import localFont from 'next/font/local';
import './globals.css';

const display = localFont({ src: '../../public/fonts/fraunces.woff2', variable: '--display', weight: '100 900' });
const hand = localFont({ src: '../../public/fonts/caveat.woff2', variable: '--hand', weight: '400 700' });
const ui = localFont({ src: '../../public/fonts/hanken-grotesk.woff2', variable: '--ui', weight: '100 900' });

const DESCRIPTION = {
  pt: 'O Soaken escuta vídeos, séries e calls no seu computador, transcreve ao vivo e transforma em prática de fala e pronúncia, no seu idioma. Baixe grátis.',
  en: 'Soaken listens to videos, shows and calls on your computer, transcribes them live and turns them into speaking and pronunciation practice. Download free.',
};

export async function generateMetadata(): Promise<Metadata> {
  const lang = await requestLang();
  return { title: translations[lang]['meta.title'], description: DESCRIPTION[lang], icons: { icon: '/favicon.svg' } };
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const lang = await requestLang();
  return (
    <html lang={lang} className={`${display.variable} ${hand.variable} ${ui.variable}`}>
      <body>
        <I18nProvider lang={lang}>
          <div className="page">{children}</div>
        </I18nProvider>
      </body>
    </html>
  );
}
