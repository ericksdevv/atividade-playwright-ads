const base = require('@playwright/test');
const fs = require('fs');
const path = require('path');
const { HomePage } = require('../pages/HomePage');
const { AuthPage } = require('../pages/AuthPage');
const { ContactUsPage } = require('../pages/ContactUsPage');
const { TestCasesPage } = require('../pages/TestCasesPage');
const { ProductsPage } = require('../pages/ProductsPage');
const { createUniqueUser } = require('./testData');
const { createAccountViaApi, deleteAccountViaApi } = require('../utils/apiHelper');

const BLOCKED_AD_HOSTS = [
  'googlesyndication.com',
  'doubleclick.net',
  'googleadservices.com',
  'adservice.google.com',
  'fundingchoicesmessages.google.com',
];

const SCREENSHOTS_DIR = path.resolve(__dirname, '../../evidencias/screenshots');

/**
 * Fixture base estendida com Page Objects, bloqueio de anúncios de terceiros,
 * fábrica de usuários isolados com limpeza automática e captura de evidências.
 */
const test = base.test.extend({
  page: async ({ page }, use) => {
    await page.route(
      (url) => BLOCKED_AD_HOSTS.some((host) => url.hostname === host || url.hostname.endsWith(`.${host}`)),
      (route) => route.abort(),
    );
    await use(page);
  },

  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },

  authPage: async ({ page }, use) => {
    await use(new AuthPage(page));
  },

  contactUsPage: async ({ page }, use) => {
    await use(new ContactUsPage(page));
  },

  testCasesPage: async ({ page }, use) => {
    await use(new TestCasesPage(page));
  },

  productsPage: async ({ page }, use) => {
    await use(new ProductsPage(page));
  },

  createSeededUser: async ({ request }, use) => {
    const createdUsers = [];

    const factory = async (prefix = 'qa') => {
      const user = createUniqueUser(prefix);
      await createAccountViaApi(request, user);
      createdUsers.push(user);
      return user;
    };

    await use(factory);

    for (const user of createdUsers) {
      await deleteAccountViaApi(request, user.email, user.password).catch(() => {});
    }
  },

  captureEvidence: async ({ page }, use, testInfo) => {
    await fs.promises.mkdir(SCREENSHOTS_DIR, { recursive: true });

    const capture = async (label, options = {}) => {
      const safeName = label.replace(/[^a-zA-Z0-9_-]/g, '_');
      const filePath = path.join(SCREENSHOTS_DIR, `${safeName}.png`);
      const buffer = await page.screenshot({
        path: filePath,
        fullPage: options.fullPage ?? false,
      });

      await testInfo.attach(safeName, {
        body: buffer,
        contentType: 'image/png',
      });

      return filePath;
    };

    await use(capture);
  },
});

module.exports = {
  test,
  expect: base.expect,
};
