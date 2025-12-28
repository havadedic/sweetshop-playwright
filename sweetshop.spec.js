import { test, expect } from '@playwright/test';

test.describe('Sweet Shop Web Testing', () => {

  test('TC 01 - Verify home page loads', async ({ page }) => {
    await page.goto('https://sweetshop.netlify.app/', { waitUntil: 'networkidle' });

    await expect(page.locator('.card').first()).toBeVisible();
  });

  test('TC 02 - Verify navigation menu', async ({ page }) => {
  await page.goto('https://sweetshop.netlify.app/');

  await page.locator('nav').getByRole('link', { name: 'Sweets' }).click();
  await expect(page).toHaveURL(/sweets/);

  await page.locator('nav').getByRole('link', { name: 'Login' }).click();
  await expect(page).toHaveURL(/login/);
  await expect(page.getByRole('heading', { name: 'Login' })).toBeVisible();

  await page.locator('nav').getByRole('link', { name: 'About' }).click();
  await expect(page).toHaveURL(/about/);

  await page.locator('nav').getByRole('link', { name: 'Basket' }).click();
  await expect(page).toHaveURL(/basket/);
});

test('TC 04 - Add product to cart', async ({ page }) => {
  await page.goto('https://sweetshop.netlify.app/', { waitUntil: 'networkidle' });

  const firstCard = page.locator('.card').first();
  await expect(firstCard).toBeVisible();

  const addToBasketLink = firstCard.locator('text=Add to Basket');
  await expect(addToBasketLink).toBeVisible({ timeout: 10000 });

  await addToBasketLink.click();

  await page.locator('nav').locator('text=Basket').click();
  await expect(page).toHaveURL(/basket/);

  await expect(page.locator('input[type="number"]')).toHaveCount(1);
});

test('TC 05 - Remove product from cart', async ({ page }) => {
  await page.goto('https://sweetshop.netlify.app/', { waitUntil: 'networkidle' });

  const firstCard = page.locator('.card').first();
  await expect(firstCard).toBeVisible();
  await firstCard.locator('text=Add to Basket').click();

  await page.locator('nav').locator('text=Basket').click();
  await expect(page).toHaveURL(/basket/);

  const deleteItemLink = page.getByRole('link', { name: 'Delete Item' });
  await expect(deleteItemLink).toBeVisible();
  await deleteItemLink.click();

  await expect(
  page.getByRole('heading', { name: 'Your Basket' })
).toBeVisible();

  await expect(page.getByRole('link', { name: 'Delete Item' })).toHaveCount(0);
});

  test('TC 06 - Verify navigation with invalid URL', async ({ page }) => {
    await page.goto('https://sweetshop.netlify.app/invalid-url', { waitUntil: 'networkidle' });

    await expect(
      page.getByRole('heading', { name: 'Page not found' })
    ).toBeVisible();
  });

});
