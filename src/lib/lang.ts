/**
 * Idioma pelo país de quem acessa (pedido do Joel, 12/12/2026; mesma regra do arbstriker.com):
 * quem está no Brasil vê só português; quem está fora vê só inglês. Não há botão de idioma na tela.
 * Na Vercel o país vem em `x-vercel-ip-country`. Sem esse cabeçalho (rodando local), vale o idioma do navegador.
 */
export type Lang = 'pt' | 'en';

export function langFor(country: string | null | undefined, acceptLanguage?: string | null): Lang {
  const c = country?.trim().toUpperCase();
  if (c && c !== 'XX') return c === 'BR' ? 'pt' : 'en';
  return (acceptLanguage ?? '').trim().toLowerCase().startsWith('pt') ? 'pt' : 'en';
}
