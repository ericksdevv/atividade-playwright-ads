/**
 * Page Object da página de casos de teste (TC07).
 */
class TestCasesPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.pageHeading = page.locator('h2.title', { hasText: /Test Cases/i });
    this.testCaseItems = page.locator('.panel-group .panel-default');
  }
}

module.exports = { TestCasesPage };
