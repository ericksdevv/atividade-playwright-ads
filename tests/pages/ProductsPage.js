/**
 * Page Object das páginas de listagem de produtos, busca e detalhes de produto (TC08 e TC09).
 */
class ProductsPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;

    // Listagem e busca (/products)
    this.allProductsHeading = page.getByRole('heading', { name: /All Products/i });
    this.searchedProductsHeading = page.getByRole('heading', { name: /Searched Products/i });
    this.productCards = page.locator('.features_items .product-image-wrapper');
    this.productTitles = page.locator('.features_items .productinfo p');
    this.viewProductLinks = page.locator('.features_items .choose a', { hasText: 'View Product' });
    this.searchInput = page.getByPlaceholder('Search Product');
    this.searchButton = page.locator('#submit_search');

    // Detalhe do produto (/product_details/:id)
    this.productInfoContainer = page.locator('.product-information');
    this.detailName = this.productInfoContainer.locator('h2');
    this.detailCategory = this.productInfoContainer.locator('p', { hasText: /Category:/i });
    this.detailPrice = this.productInfoContainer.locator('span span').first();
    this.detailAvailability = this.productInfoContainer.locator('p', { hasText: /Availability:/i });
    this.detailCondition = this.productInfoContainer.locator('p', { hasText: /Condition:/i });
    this.detailBrand = this.productInfoContainer.locator('p', { hasText: /Brand:/i });
  }

  /**
   * Acessa o detalhe do primeiro produto da listagem.
   */
  async openFirstProductDetail() {
    await this.viewProductLinks.first().click();
    await this.page.waitForLoadState('load');
  }

  /**
   * Executa busca por nome de produto.
   * @param {string} productName
   */
  async searchProduct(productName) {
    await this.page.waitForLoadState('load');
    await this.searchInput.fill(productName);
    await this.searchButton.click();
    await this.page.waitForLoadState('load');
  }
}

module.exports = { ProductsPage };
