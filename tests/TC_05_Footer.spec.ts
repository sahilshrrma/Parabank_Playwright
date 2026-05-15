import { test, expect } from '../base/BaseClass';
import { Footer } from '../pages/Footer';

test('home footer test', async ({ page }) => {
  const footer = new Footer(page);

  await footer.homeFooter();

  await expect(page).toHaveURL(/index\.htm/);
});

test('about us footer test', async ({ page }) => {
  const footer = new Footer(page);

  await footer.aboutUsFooter();

  await expect(page).toHaveURL(/about\.htm/);
});

test('services footer test', async ({ page }) => {
  const footer = new Footer(page);

  await footer.servicesFooter();

  await expect(page).toHaveURL(/services\.htm/);
});

test('products footer test', async ({ page }) => {
  const footer = new Footer(page);

  await footer.productsFooter();

  await expect(page).toHaveURL(/products/);
});

test('locations footer test', async ({ page }) => {
  const footer = new Footer(page);

  await footer.locationsFooter();

  await expect(page).toHaveURL(/parasoft\.com/i);
});

test('forum footer test', async ({ page }) => {
  const footer = new Footer(page);

  await footer.forumFooter();

  await expect(page).toHaveURL(/forum/);
});

test('site map footer test', async ({ page }) => {
  const footer = new Footer(page);

  await footer.siteMapFooter();

  await expect(page).toHaveURL(/sitemap\.htm/);
});

test('contact us footer test', async ({ page }) => {
  const footer = new Footer(page);

  await footer.contactUsFooter();

  await expect(page).toHaveURL(/contact\.htm/);
});