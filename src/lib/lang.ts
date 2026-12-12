/** Só o Brasil recebe português. Sem geolocalização confirmada, use inglês. */
export type Lang = 'pt' | 'en';

export function langFor(country: string | null | undefined): Lang {
  return country?.trim().toUpperCase() === 'BR' ? 'pt' : 'en';
}
