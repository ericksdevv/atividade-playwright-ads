const { test, expect } = require('./fixtures/testBase');

test.describe('TC08 – Verify All Products and product detail page', () => {
  test('TC08 - Deve listar todos os produtos e exibir os detalhes completos do primeiro produto', async ({
    page,
    homePage,
    productsPage,
    captureEvidence,
  }, testInfo) => {
    testInfo.annotations.push({
      type: 'description',
      description:
        'Navega para a página Products, confirma a exibição da lista de produtos, abre os detalhes do primeiro item e valida nome, categoria, preço, disponibilidade, condição e marca.',
    });

    await test.step('Acessar a página inicial e navegar para Products', async () => {
      await homePage.goto();
      await homePage.expectLoaded();
      await homePage.goToProducts();
    });

    await test.step('Verificar página ALL PRODUCTS e visibilidade da listagem', async () => {
      await expect(page).toHaveURL(/\/products$/);
      await expect(productsPage.allProductsHeading).toBeVisible();
      await expect(productsPage.productCards.first()).toBeVisible();
      expect(await productsPage.productCards.count()).toBeGreaterThan(0);
    });

    await test.step('Acessar detalhe do primeiro produto e validar atributos obrigatórios', async () => {
      await productsPage.openFirstProductDetail();
      await expect(page).toHaveURL(/\/product_details\/\d+/);
      await expect(productsPage.detailName).toBeVisible();
      await expect(productsPage.detailCategory).toBeVisible();
      await expect(productsPage.detailPrice).toBeVisible();
      await expect(productsPage.detailAvailability).toBeVisible();
      await expect(productsPage.detailCondition).toBeVisible();
      await expect(productsPage.detailBrand).toBeVisible();
      await captureEvidence('tc08-product-detail');
    });
  });
});
