'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import { useI18n } from '@/lib/i18n-context';
import lines from '@/lib/scene.json';

const languages = {
  en: 'English', pt: 'Português', es: 'Español', ja: '日本語', 'zh-Hans': '简体中文',
  ru: 'Русский', fr: 'Français', de: 'Deutsch', it: 'Italiano', ko: '한국어',
};
type Language = keyof typeof languages;

export default function Scene() {
  const { t } = useI18n();
  const video = useRef<HTMLVideoElement>(null);
  const [language, setLanguage] = useState<Language>('en');
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const [session, setSession] = useState(false);
  const heard = lines.filter(line => line.from <= time);
  const current = heard.find(line => time < line.to);

  function toggleVideo() {
    const player = video.current;
    if (!player) return;
    if (player.paused) {
      void player.play().catch(() => { if (player.error) setFailed(true); });
    } else {
      player.pause();
    }
  }

  return (
    <section className="wrap sec" id="cena" aria-labelledby="scene-title">
      <div className="kicker">{t('demo.kicker')}</div>
      <h2 className="h2" id="scene-title">{t('demo.title')}</h2>
      <p className="body">{t('demo.intro')}</p>
      <div className="cinema">
        <video ref={video} controls preload="none" playsInline poster="/demo/poster.jpg" src="/demo/scene.mp4"
          aria-label="Tears of Steel" onError={() => { setFailed(true); setPlaying(false); }}
          onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={() => setPlaying(false)}
          onSeeking={event => setTime(event.currentTarget.currentTime)}
          onTimeUpdate={event => setTime(event.currentTarget.currentTime)}>
          <track kind="captions" srcLang="en" label="English" src="/demo/en.vtt" />
        </video>
        <div className="transcript" role="group" aria-label={t('hero.demo')}>
          <div className="scene-head">
            <i className="wave" aria-hidden="true">{[8,16,24,13,19,10,5].map(n => <i style={{height:n}} key={n} />)}</i>
            <strong>Soaken</strong>
            <button type="button" className="scene-play" onClick={toggleVideo} disabled={failed}
              aria-label={t(playing ? 'demo.pause' : 'demo.play')}>
              <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true">
                <path d={playing ? 'M5 3h2.8v12H5zm5.2 0H13v12h-2.8z' : 'M5 3v12l10-6z'} />
              </svg>
            </button>
          </div>
          <label>{t('demo.select')}
            <span className="scene-language">
              <Image src={`/flags/${language}.svg`} width={24} height={16} alt="" unoptimized />
              <select value={language} onChange={event => {
                setLanguage(event.target.value as Language);
                setSession(false);
              }}>
                {Object.entries(languages).map(([key, name]) => <option key={key} value={key} lang={key}>{name}</option>)}
              </select>
            </span>
          </label>
          <div className="switch">
            <button aria-pressed={!session} onClick={() => setSession(false)}>{t('hero.back')}</button>
            <button aria-pressed={session} onClick={() => setSession(true)}>{t('demo.tab')}</button>
          </div>
          {failed ? <p role="alert">{t('demo.error')}</p> :
            session ? <p>{t('demo.count')} · {heard.length} / {lines.length}</p> :
            current ? <p className="scene-line" lang={language} key={language + current.from}>{current[language]}</p> :
            <p>{time < 1 ? t('demo.wait') : t('demo.gap')}</p>}
          <div className="meter" data-paused={!playing} aria-hidden="true">
            {Array.from({length:24}, (_, i) => <i key={i} style={{height:4+(i*11%14), animationDelay:-i*.12+'s'}} />)}
          </div>
          <small>{Math.floor(time)}s / 42s · {t('hero.demo')}</small>
        </div>
      </div>
      <p className="credit">Tears of Steel (2012), Ian Hubert / Blender Foundation. {t('demo.credit')}{' '}
        <a href="https://creativecommons.org/licenses/by/3.0/">CC BY 3.0</a> ·{' '}
        <a href="https://www.youtube.com/watch?v=OHOpb2fS-cM&t=22s">{t('demo.full')}</a> ·{' '}
        <a href="https://studio.blender.org/projects/tears-of-steel/pages/credits/">{t('demo.link')}</a>
      </p>
    </section>
  );
}
