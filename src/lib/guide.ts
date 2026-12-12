import { readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { defaultTreeAdapter as tree, parse, parseFragment, serialize, type DefaultTreeAdapterMap } from 'parse5';
import type { Lang } from './lang';

const file = path.join(process.cwd(), 'content', 'guia', 'index.html');
const source = readFileSync(file, 'utf8');
export const guideLastModified = statSync(file).mtime.toUTCString();
const localized = new Map<Lang, string>();
type Node = DefaultTreeAdapterMap['node'];

const copy = {
  pt: {
    title: 'Soaken — Documentação',
    description: 'Guia do Soaken: baixe, instale e configure o aplicativo para Windows.',
    nav: 'Documentação',
    pager: 'Navegação entre capítulos',
    close: 'Fechar o menu',
    search: 'Buscar na documentação',
    empty: 'Nada encontrado',
  },
  en: {
    title: 'Soaken — Documentation',
    description: 'Soaken guide: download, install and set up the Windows app.',
    nav: 'Documentation',
    pager: 'Chapter navigation',
    close: 'Close menu',
    search: 'Search the docs',
    empty: 'No matches',
  },
} as const;

export function renderGuide(lang: Lang): string {
  const cached = localized.get(lang);
  if (cached) return cached;
  const doc = parse(source);
  const words = copy[lang];
  function visit(node: Node) {
    if (!tree.isElementNode(node)) {
      if ('childNodes' in node) node.childNodes.forEach(visit);
      return;
    }
    const attrs = new Map(node.attrs.map(({ name, value }) => [name, value]));
    const set = (name: string, value: string) => {
      const old = node.attrs.find(a => a.name === name);
      if (old) old.value = value; else node.attrs.push({ name, value });
    };
    const text = (value: string) => {
      for (const child of [...node.childNodes]) tree.detachNode(child);
      tree.insertText(node, value);
    };
    if (node.tagName === 'html') set('lang', lang);
    if (node.tagName === 'title') text(words.title);
    if (attrs.get('name') === 'description') set('content', words.description);
    if (attrs.get('id') === 'q') {
      set('aria-label', words.search);
      set('placeholder', words.search);
    }
    if (attrs.get('id') === 'veu') set('aria-label', words.close);
    if (attrs.get('id') === 'pager') set('aria-label', words.pager);
    if (attrs.get('id') === 'vazio') text(words.empty);
    if (node.tagName === 'nav' && attrs.get('aria-label') === 'Documentação') set('aria-label', words.nav);
    const title = attrs.get(`data-${lang}-title`);
    if (title !== undefined) {
      set('title', title);
      if (attrs.has('data-tema-op')) set('aria-label', title);
    }
    const alt = attrs.get(`data-${lang}-alt`);
    if (alt !== undefined) set('alt', alt);
    const label = attrs.get(`data-${lang}`);
    const html = attrs.get(`data-${lang}-html`);
    node.attrs = node.attrs.filter(({ name }) => !/^data-(?:pt|en)(?:-|$)/.test(name));
    if (html !== undefined) {
      // This markup comes only from the checked-in guide, never a request.
      const fragment = parseFragment(node, decodeURIComponent(html), {});
      for (const child of [...node.childNodes]) tree.detachNode(child);
      for (const child of fragment.childNodes) tree.appendChild(node, child);
    } else if (label !== undefined) {
      if (node.tagName === 'img') set('src', label);
      else text(label);
    } else {
      node.childNodes.forEach(visit);
    }
  }
  visit(doc);
  const result = serialize(doc);
  localized.set(lang, result);
  return result;
}
