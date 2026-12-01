const { test, expect } = require('./fixtures/testBase');

test.describe('TC09 – Search Product', () => {
  test('TC09 - Deve buscar produtos por termo e exibir somente itens relacionados', async ({
    page,
    homePage,
    productsPage,
    captureEvidence,
  }, testInfo) => {
    testInfo.annotations.push({
      type: 'description',
      description:
        'Acessa a página de produtos, realiza uma busca por "Jeans", valida o título SEARCHED PRODUCTS e garante que todos os resultados exibidos sejam visíveis e compatíveis com o termo pesquisado.',
    });

    const searchTerm = 'Jeans';

    await test.step('Acessar a página inicial e ir para Products', async () => {
      await homePage.goto();
      await homePage.expectLoaded();
      await homePage.goToProducts();
      await expect(page).toHaveURL(/\/products$/);
      await expect(productsPage.allProductsHeading).toBeVisible();
    });

    await test.step('Pesquisar pelo produto e validar resultados relacionados', async () => {
      await productsPage.searchProduct(searchTerm);
      await expect(productsPage.searchedProductsHeading).toBeVisible();

      const totalFound = await productsPage.productTitles.count();
      expect(totalFound).toBeGreaterThan(0);

      for (let i = 0; i < totalFound; i += 1) {
        const titleLocator = productsPage.productTitles.nth(i);
        await expect(titleLocator).toBeVisible();
        await expect(titleLocator).toContainText(new RegExp(searchTerm, 'i'));
      }

      await captureEvidence('tc09-search-product');
    });
  });
});
