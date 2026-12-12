'use client';

import Link from 'next/link';
import { useRef, useState } from 'react';
import { useI18n } from '@/lib/i18n-context';
import { DOWNLOAD_URL } from '@/lib/config';
import Logo from '@/components/Logo';

export default function Header() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  return (
    <header className="hdr" onKeyDown={event => {
      if (event.key === 'Escape' && open) {
        setOpen(false);
        toggle.current?.focus();
      }
    }} onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
    }}>
      <a className="skip" href="#top">{t('skip')}</a>
      <div className="wrap hdr-in">
        <Link className="brand" href="/#top" onClick={() => setOpen(false)}>
          <Logo size={38} /> Soaken
        </Link>
        <button ref={toggle} className="menu" aria-expanded={open} aria-controls="site-nav"
          aria-label="Menu" onClick={() => setOpen(!open)}>
          <svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d={open ? 'M5 5l14 14M19 5 5 19' : 'M2 6h20M2 12h20M2 18h20'} />
          </svg>
        </button>
        <nav id="site-nav" className={open ? 'open' : ''} onClick={() => setOpen(false)}>
          {['how', 'features', 'why', 'pricing', 'faq'].map(key =>
            <Link key={key} href={'/#' + key}>{t('nav.' + key)}</Link>)}
          <a href="/guia">{t('nav.guide')}</a>
          <Link href="/changelog">{t('nav.changelog')}</Link>
        </nav>
        <a className="btn hdr-btn" href={DOWNLOAD_URL} target="_blank" rel="noopener">
          {t('nav.download')} <span aria-hidden="true">↓</span>
        </a>
      </div>
    </header>
  );
}
