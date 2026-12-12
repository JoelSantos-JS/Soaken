import { useEffect, useState } from 'react';
import { useI18n } from '@/lib/i18n-context';
import { DOWNLOAD_URL } from '@/lib/config';
import Logo from './Logo';

export default function DownloadBar() {
  const { t } = useI18n();
  const [shown, setShown] = useState(false);
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    const hero = document.querySelector('.hero-cta');
    const end = document.getElementById('download');
    if (!hero || !end) return;
    const update = () => {
      setShown(hero.getBoundingClientRect().bottom < 0 &&
        end.getBoundingClientRect().top >= window.innerHeight);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <div className="download-bar" inert={!shown && !focused}
      onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}>
      <Logo size={30} animate={false} />
      <strong>Soaken</strong>
      <span>{t('cta.meta')}</span>
      <a className="btn btn-primary" href={DOWNLOAD_URL} target="_blank" rel="noopener">
        {t('hero.cta')} <span aria-hidden="true">↓</span>
      </a>
    </div>
  );
}
