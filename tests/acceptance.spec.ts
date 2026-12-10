import { test, expect, type Page } from '@playwright/test';

const bun = {
  _id: 'test-bun',
  name: 'Краторная булка',
  type: 'bun',
  price: 250,
  proteins: 10,
  fat: 5,
  carbohydrates: 40,
  calories: 250,
  image: '',
  image_large: '',
  image_mobile: ''
};
const filling = {
  ...bun,
  _id: 'test-filling',
  name: 'Биокотлета',
  type: 'main',
  price: 300
};
const sauce = {
  ...bun,
  _id: 'test-sauce',
  name: 'Соус Spicy-X',
  type: 'sauce',
  price: 80
};
const user = { name: 'Тестовый пользователь', email: 'portfolio@example.test' };
const auth = {
  success: true,
  user,
  accessToken: 'Bearer playwright-access',
  refreshToken: 'playwright-refresh'
};
const order = {
  _id: 'test-order',
  number: 12345,
  name: 'Краторный бургер',
  status: 'done',
  ingredients: [bun._id, filling._id, bun._id],
  createdAt: '2026-12-06T09:00:00Z',
  updatedAt: '2026-12-06T09:00:00Z'
};

test.beforeEach(async ({ page }) => {
  await page.route('**/api/**', async (route) => {
    const path = new URL(route.request().url()).pathname;
    const method = route.request().method();

    switch (`${method} ${path}`) {
      case 'GET /api/ingredients':
        return route.fulfill({
          json: { success: true, data: [bun, filling, sauce] }
        });
      case 'GET /api/orders/all':
        return route.fulfill({
          json: { success: true, orders: [order], total: 2500, totalToday: 38 }
        });
      case 'GET /api/orders/12345':
        return route.fulfill({ json: { success: true, orders: [order] } });
      case 'POST /api/auth/register':
      case 'POST /api/auth/login':
      case 'GET /api/auth/user':
        return route.fulfill({ json: auth });
      case 'PATCH /api/auth/user':
        return route.fulfill({
          json: {
            success: true,
            user: { ...user, ...route.request().postDataJSON() }
          }
        });
      case 'GET /api/orders':
        return route.fulfill({ json: { success: true, orders: [order] } });
      case 'POST /api/orders':
        return route.fulfill({
          json: { success: true, order, name: order.name }
        });
      case 'POST /api/auth/logout':
      case 'POST /api/password-reset':
      case 'POST /api/password-reset/reset':
        return route.fulfill({ json: { success: true } });
      default:
        return route.fulfill({
          status: 404,
          json: { success: false, message: 'Не найдено' }
        });
    }
  });
});

const fillCredentials = async (page: Page) => {
  await page.locator('input[name=email]').fill(user.email);
  await page.locator('input[name=password]').fill('fixture-password');
};

const addBun = (page: Page) =>
  page
    .getByRole('listitem')
    .filter({ hasText: bun.name })
    .getByRole('button', { name: 'Добавить' })
    .click();

test('гость возвращается в конструктор после входа и сохраняет выбранную булку', async ({
  page
}) => {
  await page.goto('/');
  const checkout = page.getByRole('button', { name: 'Оформить заказ' });
  await expect(checkout).toBeDisabled();
  await addBun(page);
  await checkout.click();
  await expect(page).toHaveURL(/\/login$/);
  await fillCredentials(page);
  await page.getByRole('button', { name: 'Войти' }).click();
  await expect(page).toHaveURL(/\/$/);
  await expect(page.getByText('Краторная булка (верх)')).toBeVisible();
});

test('прямой защищённый URL, регистрация, история, изменение профиля и выход', async ({
  page
}) => {
  await page.goto('/profile/orders?from=portfolio');
  await expect(page).toHaveURL(/\/login$/);
  await page.getByRole('link', { name: 'Зарегистрироваться' }).click();
  await page.locator('input[name=name]').fill(user.name);
  await fillCredentials(page);
  await page.getByRole('button', { name: 'Зарегистрироваться' }).click();
  await expect(page).toHaveURL(/\/profile\/orders\?from=portfolio$/);
  await page.getByRole('link', { name: /Краторный бургер/ }).click();
  await expect(page.getByRole('dialog')).toContainText('Краторный бургер');
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);

  await page.reload();
  await expect(
    page.getByRole('link', { name: /Краторный бургер/ })
  ).toBeVisible();
  await page.getByRole('link', { name: 'Профиль', exact: true }).click();
  await page.locator('input[name=name]').fill('Пилот');
  await page.getByRole('button', { name: 'Сохранить' }).click();
  await expect(page.getByRole('link', { name: 'Пилот' })).toBeVisible();
  await page.getByRole('button', { name: 'Выход' }).click();
  await expect(page).toHaveURL(/\/login$/);
  expect(
    await page.evaluate(() => localStorage.getItem('refreshToken'))
  ).toBeNull();
  expect(await page.evaluate(() => document.cookie)).not.toContain(
    'accessToken'
  );
});

test('запрашивает восстановление пароля и отправляет код из письма', async ({
  page
}) => {
  await page.goto('/reset-password');
  await expect(page).toHaveURL(/\/forgot-password$/);
  await page.locator('input[name=email]').fill(user.email);
  await page.getByRole('button', { name: 'Восстановить' }).click();
  await expect(page).toHaveURL(/\/reset-password$/);
  await page.locator('input[name=token]').fill('fixture-reset-code');
  await page.locator('input[name=password]').fill('new-fixture-password');
  await page.getByRole('button', { name: 'Сохранить' }).click();
  await expect(page).toHaveURL(/\/login$/);
});

test('обновляет истёкший токен и восстанавливает защищённый маршрут', async ({
  context,
  page,
  baseURL
}) => {
  await context.addCookies([
    { name: 'accessToken', value: 'Bearer expired', url: baseURL! }
  ]);
  await page.addInitScript(() =>
    localStorage.setItem('refreshToken', 'previous-refresh')
  );
  await page.route(
    '**/api/auth/user',
    (route) =>
      route.fulfill({
        status: 401,
        json: { success: false, message: 'jwt expired' }
      }),
    { times: 1 }
  );
  await page.route('**/api/auth/token', (route) =>
    route.fulfill({ json: auth })
  );
  const refreshedRequest = page.waitForRequest(
    (request) =>
      request.url().endsWith('/api/auth/user') &&
      request.headers().authorization === auth.accessToken
  );

  await page.goto('/profile');
  await refreshedRequest;
  await expect(page.locator('input[name=name]')).toHaveValue(user.name);
  expect(await page.evaluate(() => localStorage.getItem('refreshToken'))).toBe(
    auth.refreshToken
  );
});

test('повторяет загрузку каталога после отказа и не скрывает навигацию', async ({
  page
}) => {
  let recover: () => void = () => {};
  const waitForRecovery = new Promise<void>((resolve) => {
    recover = resolve;
  });
  await page.route(
    '**/api/ingredients',
    async (route) => {
      await waitForRecovery;
      await route.fulfill({ status: 503, body: 'temporarily unavailable' });
    },
    { times: 1 }
  );
  await page.goto('/');
  await expect(page.getByRole('status', { name: 'Загрузка' })).toBeVisible();
  recover();
  await expect(page.getByRole('alert')).toHaveText(
    'Не удалось загрузить ингредиенты.'
  );
  await expect(page.getByRole('link', { name: 'Лента заказов' })).toBeVisible();
  await page.getByRole('button', { name: 'Повторить' }).click();
  await expect(page.getByText(bun.name, { exact: true })).toBeVisible();
});

test('сохраняет конструктор при отказе в оформлении и позволяет повторить', async ({
  page
}) => {
  await page.goto('/login');
  await fillCredentials(page);
  await page.getByRole('button', { name: 'Войти' }).click();
  await expect(page).toHaveURL(/\/$/);
  await addBun(page);
  await page.route(
    '**/api/orders',
    (route) => route.fulfill({ status: 503, body: '' }),
    { times: 1 }
  );
  const checkout = page.getByRole('button', { name: 'Оформить заказ' });
  await checkout.click();
  await expect(page.getByRole('alert')).toContainText(
    'Не удалось оформить заказ'
  );
  await expect(page.getByText('Краторная булка (верх)')).toBeVisible();
  await checkout.click();
  await expect(page.getByRole('dialog')).toContainText('12345');
});

test('показывает ленту, обновляет её и обрабатывает прямые ссылки', async ({
  page
}) => {
  await page.goto('/feed');
  await expect(
    page.getByRole('link', { name: /Краторный бургер/ })
  ).toBeVisible();
  const refresh = page.waitForRequest('**/api/orders/all');
  await page.getByText('Обновить', { exact: true }).click();
  await refresh;
  await page.goto('/feed/12345');
  await expect(page.getByRole('heading', { name: order.name })).toBeVisible();
  await expect(page.getByText('2 x 250', { exact: true })).toBeVisible();
  await page.goto('/feed/55555');
  await expect(page.getByRole('alert')).toHaveText('Заказ не найден.');
  await page.goto('/ingredients/unknown');
  await expect(page.getByRole('alert')).toHaveText('Ингредиент не найден.');
});

test('на телефоне доступны каталог, конструктор, модальные окна и лента', async ({
  page
}) => {
  await page.setViewportSize({ width: 360, height: 800 });
  const noHorizontalScroll = async () => {
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth)
    ).toBeLessThanOrEqual(360);
  };
  await page.goto('/');
  await addBun(page);
  await noHorizontalScroll();
  await page.getByRole('link', { name: new RegExp(bun.name) }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await noHorizontalScroll();
  await page.getByRole('button', { name: 'Закрыть' }).click();
  await page.getByRole('link', { name: 'Лента заказов' }).click();
  await expect(page.getByText(order.name)).toBeVisible();
  await noHorizontalScroll();
  await page.getByRole('link', { name: 'Личный кабинет' }).click();
  await expect(page.locator('input[name=email]')).toBeVisible();
  await noHorizontalScroll();
});
