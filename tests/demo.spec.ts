import { expect, test, type Page } from '@playwright/test';

const bun = 'Краторная булка N-200i';
const filling = 'Биокотлета из марсианской Магнолии';

const catalog = (page: Page) =>
  page.getByRole('region', { name: 'Каталог ингредиентов' });

const add = (page: Page, name: string) =>
  catalog(page)
    .getByRole('listitem')
    .filter({ hasText: name })
    .getByRole('button', { name: 'Добавить' })
    .click();

test('демо работает без внешних запросов и сохраняет заказ между перезагрузками', async ({
  page,
  baseURL
}) => {
  const localOrigin = new URL(baseURL!).origin;
  const externalRequests: string[] = [];
  await page.route(/^https?:/, (route) => {
    const url = new URL(route.request().url());
    if (url.origin === localOrigin && !url.pathname.startsWith('/api/'))
      return route.continue();
    externalRequests.push(route.request().url());
    return route.abort();
  });

  await page.goto('/');
  await expect(
    page.getByRole('complementary', { name: 'Демонстрационный режим' })
  ).toBeVisible();
  await expect(
    catalog(page).getByRole('link', { name: new RegExp(bun) })
  ).toBeVisible();
  await catalog(page)
    .locator('img')
    .evaluateAll((images) =>
      Promise.all(images.map((image) => (image as HTMLImageElement).decode()))
    );
  const checkout = page.getByRole('button', { name: 'Оформить демо-заказ' });
  await expect(checkout).toBeDisabled();
  await add(page, bun);
  await add(page, filling);
  const basket = page.getByRole('region', { name: 'Состав бургера' });
  await expect(basket.getByText('2934', { exact: true })).toBeVisible();
  await checkout.click();
  const confirmation = page.getByRole('dialog', {
    name: 'Демо-заказ сохранён'
  });
  await expect(confirmation).toContainText(
    'Запись добавлена в историю этой вкладки.'
  );
  const orderNumber = (await confirmation
    .getByRole('heading', { name: /^\d+$/ })
    .textContent())!.trim();
  await page.keyboard.press('Escape');
  await expect(checkout).toBeDisabled();

  await page.goto('/profile/orders');
  await expect(
    page.getByRole('link', { name: /Бургер по вашему рецепту/ })
  ).toBeVisible();
  await page.reload();
  await page.getByRole('link', { name: /Бургер по вашему рецепту/ }).click();
  await expect(page).toHaveURL(new RegExp(`/profile/orders/${orderNumber}$`));
  await expect(page.getByRole('dialog')).toContainText('2 x 1255');
  await page.reload();
  await expect(page.getByRole('dialog')).toContainText('2 x 1255');
  await page.goto(`/profile/orders/${orderNumber}?view=direct`);
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(
    page.getByRole('heading', { name: 'Бургер по вашему рецепту' })
  ).toBeVisible();

  await page.goto('/feed');
  await expect(
    page.getByRole('link', { name: /Бургер по вашему рецепту/ })
  ).toBeVisible();
  await page.goto(`/feed/${orderNumber}`);
  await expect(page.getByText('2 x 1255')).toBeVisible();
  expect(externalRequests).toEqual([]);
  expect(
    await page.evaluate(() => localStorage.getItem('refreshToken'))
  ).toBeNull();
  expect(await page.evaluate(() => document.cookie)).not.toContain(
    'accessToken'
  );
});

test('режим демо открывает профиль вместо форм входа, регистрации и восстановления', async ({
  page
}) => {
  for (const route of [
    '/login',
    '/register',
    '/forgot-password',
    '/reset-password'
  ]) {
    await page.goto(route);
    await expect(page).toHaveURL(/\/profile$/);
    await expect(
      page.getByRole('heading', { name: 'Демо-профиль' })
    ).toBeVisible();
    await expect(
      page.getByText('Пилот «Стеллар»', { exact: true }).last()
    ).toBeVisible();
    await expect(page.locator('input')).toHaveCount(0);
  }
  await page.goto('/ingredients/bun-02');
  await expect(page.getByRole('heading', { name: bun })).toBeVisible();
  await page
    .locator('main img, #root img')
    .first()
    .evaluate((image: HTMLImageElement) => image.decode());
  await page.goto('/feed/0');
  await expect(page.getByRole('alert')).toHaveText(
    'Некорректный номер заказа.'
  );
});

test.describe('мобильное демо', () => {
  test.use({
    viewport: { width: 360, height: 800 },
    isMobile: true,
    hasTouch: true
  });

  test('помещает длинные названия, заказ и вложенные маршруты в 360 px', async ({
    page
  }) => {
    const fits = async () => {
      const widths = await page.evaluate(() => ({
        viewport: document.documentElement.clientWidth,
        content: document.documentElement.scrollWidth
      }));
      expect(widths.viewport).toBe(360);
      expect(widths.content).toBeLessThanOrEqual(360);
    };

    await page.goto('/');
    await add(page, bun);
    await add(page, filling);
    await add(page, 'Филе Люминесцентного тетраодонтимформа');
    await fits();
    await page.getByRole('button', { name: 'Оформить демо-заказ' }).click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await fits();
    await page.getByRole('button', { name: 'Закрыть' }).click();

    for (const [route, name] of [
      ['/ingredients/bun-02', bun],
      ['/feed', 'Лента заказов'],
      ['/profile', 'Демо-профиль'],
      ['/profile/orders', 'Бургер по вашему рецепту'],
      ['/profile/orders/48126', 'Краторный Spicy бургер'],
      ['/feed/48125', 'Флюоресцентный бургер Space Sauce']
    ]) {
      await page.goto(route);
      await expect(page.getByText(name, { exact: true }).last()).toBeVisible();
      await fits();
    }
  });
});
