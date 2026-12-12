'use client';

import Image from 'next/image';
import { useState } from 'react';
import { useI18n } from '@/lib/i18n-context';
import lines from '@/lib/scene.json';

export function Arrow() {
  return (
    <svg className="arrow" width="87" height="54" viewBox="0 0 87 54" fill="none" aria-hidden="true">
      <path d="M3 6C28 3 69 12 79 49M65 40l14 10 4-17" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.6" />
    </svg>
  );
}

const stats = [['23', 'Frases capturadas', 'Phrases captured'], ['18', 'Frases repetidas', 'Spoken back'], ['81', 'Nota média', 'Average score'], ['6', 'Palavras novas', 'New words met']];

export default function FloatingBar() {
  const { t, lang } = useI18n();
  const [session, setSession] = useState(false);
  const [listening, setListening] = useState(true);
  const [mic, setMic] = useState(true);
  return (
    <div className="showcase">
      <div className="hand watch">{t('hero.note')}<Arrow /></div>
      <a href="#cena" className="still" aria-label={t('hero.cta2')}>
        <Image src="/demo/scene.jpg" alt={t('hero.alt')} width={1440} height={600} preload unoptimized />
        <span className="timeline" aria-hidden="true">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="white"><path d="M3 1v14l11-7Z" /></svg>
          <i /> 0:04 / 0:42
        </span>
      </a>
      <svg className="rays" viewBox="0 0 60 60" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" aria-hidden="true">
        <path d="M6 23 12 4M20 31 43 9M29 45 55 39" />
      </svg>
      <div className="preview" role="group" aria-label={t('hero.demo')}>
        <div className="preview-head">
          <i className="wave" aria-hidden="true">{[8,16,24,13,19,10,5].map(n => <i style={{height:n}} key={n} />)}</i>
          Soaken
          <button aria-label={t(listening ? 'hero.pause' : 'hero.resume')} onClick={() => setListening(!listening)}>
            {listening ? <><i />{t('hero.live')}</> : <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M4 2v12l10-6z" /></svg>}
          </button>
        </div>
        {session ?
          <div className="stats">{stats.map(([value, pt, en]) => <span key={en}><b>{value}</b> {lang === 'pt' ? pt : en}</span>)}</div> :
          <div className="sample">
            <p lang="en">Look, Celia, we have to <u>follow</u> our <u>passions.</u></p>
            {lang === 'pt' && <p lang="pt">{lines[1].pt}</p>}
          </div>}
        <div className="preview-tools">
          <button aria-label={t('hero.mic')} aria-pressed={mic} onClick={() => setMic(!mic)}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <rect x="9" y="2" width="6" height="13" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v4M8 22h8" />
              {!mic && <path d="M2 2l20 20" />}
            </svg>
          </button>
          <div className="meter" data-paused={!listening || !mic} aria-hidden="true">
            {Array.from({length:42}, (_, i) => <i key={i} style={{height: 3+(i*17%19)*(i%3 ? 1 : .45), animationDelay: -i*.13+'s'}} />)}
          </div>
          <button className="analyze" onClick={() => setSession(!session)}>
            {t(session ? 'hero.back' : 'hero.analyze')}{' '}
            <svg aria-hidden="true" width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              <path d={session ? 'M6 4 2 8l4 4M2 8h8a3 3 0 0 1 3 3v1' : 'M4 12 12 4M4 4h8v8'} />
            </svg>
          </button>
        </div>
      </div>
      <div className="hand bar-note"><Arrow />{t('hero.bar')}</div>
      <span className="sr">{lang === 'pt' ? 'Simulação sem acesso ao microfone.' : 'Preview without microphone access.'}</span>
    </div>
  );
}
