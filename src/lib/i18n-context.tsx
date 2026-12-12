'use client';

import { createContext, useContext, useCallback, type ReactNode } from 'react';
import { translations } from './translations';
import type { Lang } from './lang';

interface I18nContextType {
  lang: Lang;
  t: (k: string) => string;
}

const I18nContext = createContext<I18nContextType>({
  lang: 'pt',
  t: (k) => k,
});

/**
 * 12/12/2026: o idioma vem do servidor (país de quem acessa, src/lib/lang.ts) e não muda na tela:
 * sem botão PT/EN e sem guardar escolha no navegador.
 */
export function I18nProvider({ lang, children }: { lang: Lang; children: ReactNode }) {
  const t = useCallback((k: string) => translations[lang]?.[k] ?? k, [lang]);
  return (
    <I18nContext.Provider value={{ lang, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  return useContext(I18nContext);
}
