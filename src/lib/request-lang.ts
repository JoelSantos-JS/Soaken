import { headers } from 'next/headers';
import { langFor } from './lang';

export async function requestLang() {
  const h = await headers();
  return langFor(h.get('x-vercel-ip-country'), h.get('accept-language'));
}
