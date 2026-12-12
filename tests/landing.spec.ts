import { test, expect } from '@playwright/test';
declare global { interface Window { axe: typeof import('axe-core') } }

test.beforeEach(async ({ page, baseURL }) => {
  await page.route('**/*', route => {
    const url = new URL(route.request().url());
    if (url.origin !== baseURL || url.pathname === '/download') return route.abort();
    return route.continue();
  });
  await page.setExtraHTTPHeaders({ 'x-vercel-ip-country': 'BR' });
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
});

for (const width of [360, 390, 1440]) {
  test('layout, fontes e acessibilidade em ' + width + ' px', async ({ page }) => {
    await page.setViewportSize({ width, height: width === 1440 ? 900 : 844 });
    await page.evaluate(async () => {
      for (const image of document.images) {
        image.loading = 'eager';
        await image.decode();
      }
    });
    for (const lang of ['pt', 'en']) {
      // 12/12: o idioma vem do país (Vercel); Brasil = pt, fora = en
      await page.setExtraHTTPHeaders({ 'x-vercel-ip-country': lang === 'pt' ? 'BR' : 'US' });
      await page.goto('/');
      await page.evaluate(async () => {
        await document.fonts.ready;
        for (const image of document.images) { image.loading = 'eager'; await image.decode(); }
      });
      await page.addScriptTag({ path: require.resolve('axe-core/axe.min.js') });
      await expect(page.locator('html')).toHaveAttribute('lang', lang);
      await expect(page.locator('h1 em')).toHaveCount(1);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
      expect(await page.evaluate(() => Array.from(document.fonts).filter(font => font.status === 'loaded').length)).toBeGreaterThanOrEqual(3);
      expect(await page.locator('.intro h1, .preview, .hero-cta a, .bar-note').evaluateAll(nodes =>
        nodes.every(node => {
          const rect = node.getBoundingClientRect();
          return rect.left >= 0 && rect.right <= innerWidth && node.scrollWidth <= node.clientWidth + 1;
        }))).toBe(true);
      const violations = await page.evaluate(async () => {
        const { axe } = window;
        const result = await axe.run({ runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] });
        return result.violations.map(v => [v.id, v.nodes.map(node => node.target)]);
      });
      expect(violations).toEqual([]);
    }
  });
}

test('rotas, planos, créditos e metadados', async ({ page }) => {
  await expect(page).toHaveTitle('Soaken — Fale o idioma que você já entende');
  await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', 'https://soaken.com.br/');
  await expect(page.locator('a[href="/download"]')).toHaveCount(5);
  await expect(page.locator('.pro a')).toHaveCount(0);
  await expect(page.locator('.pro .v')).toHaveText('R$ 47,90');
  await expect(page.locator('.langchip')).toHaveCount(8);
  await expect(page.locator('.credit')).toContainText('CC BY 3.0');
  await expect(page.locator('.safe')).toHaveAttribute('href', '/guia#chdl');
  await expect(page.locator('.ft-bot')).toContainText('Todos os direitos reservados');
  await page.locator('nav a[href="/changelog"]').click();
  await expect(page.locator('h1')).toHaveText('Novidades do Soaken');
  await expect(page.locator('.cl-rel').first()).toBeVisible();
  await page.locator('nav a[href="/guia"]').click();
  await expect(page.locator('#chdl')).toBeAttached();
});

test('12/12: idioma pelo país, sem botão PT/EN na tela', async ({ page }) => {
  await expect(page.locator('.lang, button[lang]')).toHaveCount(0);
  // Brasil vê português mesmo com navegador em inglês; fora do Brasil vê inglês mesmo com navegador em português
  await page.setExtraHTTPHeaders({ 'x-vercel-ip-country': 'BR', 'accept-language': 'en-US' });
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'pt');
  await expect(page).toHaveTitle('Soaken — Fale o idioma que você já entende');
  await page.setExtraHTTPHeaders({ 'x-vercel-ip-country': 'PT', 'accept-language': 'pt-BR' });
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.locator('h1 em')).toHaveText('speak?');
  await expect(page.locator('.pro .v')).toHaveText('US$ 9.99');
  await expect(page.locator('.pro a')).toHaveCount(0);
  await expect(page).toHaveTitle('Soaken — Finally speak the language you already understand');
  await expect(page.locator('.lang, button[lang]')).toHaveCount(0);
});

test('menu e perguntas pelo teclado (visitante de fora: inglês)', async ({ page }) => {
  await page.setExtraHTTPHeaders({ 'x-vercel-ip-country': 'US' });
  await page.goto('/');
  await page.setViewportSize({ width: 360, height: 760 });
  const menu = page.getByRole('button', { name: 'Menu' });
  await menu.click();
  await expect(page.locator('nav')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(menu).toBeFocused();
  await menu.click();
  await page.locator('nav a[href="/#faq"]').click();
  await expect(page.locator('nav')).toBeHidden();
  const second = page.locator('summary').nth(1);
  await second.focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('details[open]')).toHaveCount(1);
  await expect(page.locator('details[open]')).toContainText('Korean');
});

test('barra fixa respeita foco, fim da página e movimento reduzido', async ({ page }) => {
  const bar = page.locator('.download-bar');
  await expect(bar).toHaveAttribute('inert', '');
  await page.locator('#how').scrollIntoViewIfNeeded();
  await expect(bar).not.toHaveAttribute('inert', '');
  await expect(bar).toHaveCSS('position', 'fixed');
  await expect(bar).toHaveCSS('transition-duration', '0s');
  await expect(page.locator('.meter i').first()).toHaveCSS('animation-name', 'none');
  await page.locator('.credit a').last().focus();
  await page.keyboard.press('Tab');
  await expect(bar.locator('a')).toBeFocused();
  await page.evaluate(() => scrollTo(0, document.body.scrollHeight));
  await expect(page.locator('footer')).toBeInViewport();
  await expect(bar.locator('a')).toBeFocused();
  await expect(bar).toHaveCSS('opacity', '1');
  await page.keyboard.press('Tab');
  await page.evaluate(() => scrollTo(0, document.body.scrollHeight));
  await expect(bar).toHaveAttribute('inert', '');
  await expect(bar).toHaveCSS('opacity', '0');
});

test('prévia, vídeo local e transcrição em dez idiomas', async ({ page }) => {
  await page.locator('.preview-head button').click();
  await expect(page.locator('.preview .meter')).toHaveAttribute('data-paused', 'true');
  await page.locator('.analyze').click();
  await expect(page.locator('.stats')).toContainText('Nota média');
  await page.locator('.demo-link').first().click();
  await expect(page.locator('select option')).toHaveCount(10);
  await expect(page.locator('.scene-language img')).toHaveAttribute('src','/flags/en.svg');
  await page.getByRole('button', {name: 'Reproduzir cena'}).click();
  await expect(page.locator('.transcript .meter')).toHaveAttribute('data-paused','false');
  await page.getByRole('button', {name: 'Pausar cena'}).click();
  await expect(page.locator('.transcript .meter')).toHaveAttribute('data-paused','true');
  await page.locator('video').evaluate(async (video: HTMLVideoElement) => {
    if (video.videoWidth < 1920) throw new Error('A cena não carregou em alta definição.');
    video.pause();
    video.currentTime = 4;
  });
  await expect(page.locator('.transcript p')).toContainText('follow our passions');
  await page.locator('select').selectOption('pt');
  await expect(page.locator('.transcript p')).toContainText('seguir nossas paixões');
  await expect(page.locator('.scene-language img')).toHaveAttribute('src','/flags/pt.svg');
  await page.locator('.switch button').last().click();
  await expect(page.locator('.transcript p')).toContainText('2 / 11');
});

test('animação de entrada com movimento habilitado', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.reload();
  await page.locator('#features').scrollIntoViewIfNeeded();
  await expect(page.locator('#features .reveal')).toHaveCSS('animation-name', 'reveal');
});

test('download, guia e fallback de vídeo preservam o caminho do usuário', async ({ page, request }) => {
  const download = await request.get('/download', { maxRedirects: 0 });
  expect(download.status()).toBe(307);
  expect(download.headers()['location']).toBe('https://short.do/IY7-hb');
  expect((await request.get('/guia')).ok()).toBe(true);
  await expect(page.locator('.credit a[href*="youtube.com"]')).toBeVisible();
  await page.route('**/demo/scene.mp4', route => route.abort());
  await page.getByRole('button', { name: 'Reproduzir cena' }).click();
  await expect(page.getByRole('alert').filter({ hasText: 'Não foi possível reproduzir o vídeo' })).toBeVisible();
});

test('home, notícias e guia seguem o país, não o idioma do navegador', async ({ page, request }) => {
  for (const [country, browserLang, lang, price, guideTitle, guideName, search] of [
    ['BR', 'en-US', 'pt', 'R$ 47,90', 'Soaken — Documentação', 'Baixar e instalar', 'Buscar na documentação'],
    ['PT', 'pt-BR', 'en', 'US$ 9.99', 'Soaken — Documentation', 'Download & install', 'Search the docs'],
    ['US', 'pt-BR', 'en', 'US$ 9.99', 'Soaken — Documentation', 'Download & install', 'Search the docs'],
    ['XX', 'pt-BR', 'en', 'US$ 9.99', 'Soaken — Documentation', 'Download & install', 'Search the docs'],
  ]) {
    const headers = { 'x-vercel-ip-country': country, 'accept-language': browserLang };
    await page.setExtraHTTPHeaders(headers);
    await page.goto('/');
    await expect(page.locator('html')).toHaveAttribute('lang', lang);
    await expect(page.locator('.pro .v')).toHaveText(price);
    await expect(page.locator('.pro a')).toHaveCount(0);
    await page.goto('/changelog');
    await expect(page.locator('html')).toHaveAttribute('lang', lang);
    await expect(page.locator('h1')).toHaveText(lang === 'pt' ? 'Novidades do Soaken' : "What's new in Soaken");
    // Verify the first response itself, with no localization script needed.
    const res = await request.get('/guia', { headers });
    expect(res.headers()['content-language']).toBe(lang === 'pt' ? 'pt-BR' : 'en');
    expect(res.headers().vary.toLowerCase()).toContain('x-vercel-ip-country');
    expect(res.headers()['cache-control']).toContain('no-store');
    const html = await res.text();
    expect(html).toContain(`<html lang="${lang}">`);
    expect(html).toContain(`<title>${guideTitle}</title>`);
    expect(html).toContain(lang === 'pt' ? '/guia/img/pt/01-add-key.png' : '/guia/img/en/01-add-key.png');
    const initialMarkup = html.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, '');
    if (lang === 'en') expect(initialMarkup).not.toContain('Baixar e instalar');
    await page.goto('/guia#chdl');
    await expect(page.locator('#chdl h2')).toHaveText(guideName);
    await expect(page.getByRole('searchbox', { name: search })).toBeVisible();
    await expect(page.locator('#pt, #en')).toHaveCount(0);
    await page.getByRole('searchbox').fill('NO_MATCH_42001');
    await expect(page.locator('#vazio')).toBeVisible();
  }
  const unknown = await request.get('/guia', {headers: {'accept-language': 'pt-BR'}});
  expect(unknown.headers()['content-language']).toBe('en');
  for (const [from, to] of [
    ['/guia/index.html', '/guia'],
    ['/soaken-vitrine/index.html', '/'],
    ['/soaken-vitrine/en.html', '/'],
  ]) {
    const response = await request.get(from, { maxRedirects: 0 });
    expect(response.status()).toBe(307);
    expect(response.headers().location).toBe(to);
  }
});
