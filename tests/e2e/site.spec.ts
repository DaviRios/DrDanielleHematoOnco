import { expect, test } from '@playwright/test';

test('exibe os canais de contato com os destinos corretos', async ({ page }) => {
  await page.goto('/contato');

  const phone = page.getByRole('article').filter({ has: page.getByRole('heading', { name: 'Telefone', exact: true }) });
  const whatsapp = page
    .getByRole('article')
    .filter({ has: page.getByRole('heading', { name: 'WhatsApp', exact: true }) });

  await expect(phone.getByRole('link')).toHaveAttribute('href', 'tel:+5519971334242');
  await expect(whatsapp.getByRole('link')).toHaveAttribute('href', 'https://wa.me/5519971334242');
  await expect(page.getByRole('link', { name: '@oncovetdanigodoy' })).toHaveAttribute(
    'href',
    'https://instagram.com/oncovetdanigodoy',
  );
});

test('navega para os locais pelo menu em tela estreita', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');

  const menu = page.getByRole('navigation', { name: 'Navegação para celular' });
  await expect(menu).toBeHidden();
  await page.getByLabel('Menu principal').press('Enter');
  await menu.getByRole('link', { name: 'Locais', exact: true }).click();

  await expect(page).toHaveURL(/\/locais\/?$/);
  await expect(page.getByRole('heading', { name: 'Locais de atendimento', level: 1 })).toBeVisible();
});

test('pausa e retoma o movimento dos feedbacks', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/feedbacks');

  const button = page.getByRole('button', { name: 'Pausar movimento' });
  const track = page.locator('[data-marquee-part="1"]');
  await expect(track).toHaveCSS('animation-play-state', 'running');

  await button.click();
  const resume = page.getByRole('button', { name: 'Retomar movimento' });
  await expect(resume).toHaveAttribute('aria-pressed', 'true');
  await expect(track).toHaveCSS('animation-play-state', 'paused');

  await resume.click();
  await expect(button).toHaveAttribute('aria-pressed', 'false');
  await expect(track).toHaveCSS('animation-play-state', 'running');
});

test('serve a página personalizada com status HTTP 404 e caminho de volta', async ({ page }) => {
  const response = await page.goto('/rota-inexistente');

  expect(response?.status()).toBe(404);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Este caminho não existe');
  await page.getByRole('link', { name: 'Ir para a página inicial' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toContainText('compartilhar esperança');
});

test('permite usar a página enquanto o indicador de carregamento está visível', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const imageMayLoad = Promise.withResolvers<void>();
  await page.route('**/_astro/dra-danielle-godoy.*', async (route) => {
    await imageMayLoad.promise;
    await route.continue();
  });

  const loading = page.getByRole('status').filter({ hasText: 'Carregando a página' });
  try {
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await expect(loading).toBeVisible();
    await expect(page.locator('html')).not.toHaveCSS('overflow', 'hidden');
    await page.getByLabel('Menu principal').click();
    await expect(page.getByRole('navigation', { name: 'Navegação para celular' })).toBeVisible();
    await expect(loading).toBeVisible();
  } finally {
    imageMayLoad.resolve();
  }

  await page.waitForLoadState('load');
  await expect(loading).toBeHidden();
});

test.describe('sem JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('mostra o conteúdo sem sinalizar carregamento permanente', async ({ page }) => {
    await page.goto('/contato');
    await expect(page.getByRole('heading', { name: 'Contato', level: 1 })).toBeVisible();
    await expect(page.locator('#page-loader')).toBeHidden();
    await expect(page.locator('body')).not.toHaveAttribute('aria-busy', 'true');
  });
});
