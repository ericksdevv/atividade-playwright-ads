const { expect } = require('@playwright/test');

/**
 * Page Object da página inicial, barra de navegação principal e assinatura no rodapé.
 */
class HomePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.header = page.locator('header');
    this.heroSubtitle = page
      .getByText('Full-Fledged practice website for Automation Engineers')
      .first();

    this.homeLink = this.header.getByRole('link', { name: /Home/i });
    this.productsLink = this.header.getByRole('link', { name: /Products/i });
    this.signupLoginLink = this.header.getByRole('link', { name: /Signup \/ Login/i });
    this.testCasesLink = this.header.getByRole('link', { name: /Test Cases/i });
    this.contactUsLink = this.header.getByRole('link', { name: /Contact us/i });
    this.logoutLink = this.header.getByRole('link', { name: /Logout/i });
    this.deleteAccountLink = this.header.getByRole('link', { name: /Delete Account/i });

    this.footer = page.locator('footer');
    this.subscriptionHeading = this.footer.getByRole('heading', { name: /Subscription/i });
    this.subscriptionEmailInput = this.footer.getByPlaceholder('Your email address');
    this.subscriptionSubmitButton = this.footer.locator('#subscribe');
    this.subscriptionSuccessAlert = this.footer.locator('#success-subscribe');
  }

  /**
   * Acessa a página inicial do Automation Exercise.
   */
  async goto() {
    await this.page.goto('/');
  }

  /**
   * Valida que a página inicial foi carregada corretamente.
   */
  async expectLoaded() {
    await expect(this.page).toHaveURL('https://www.automationexercise.com/');
    await expect(this.page).toHaveTitle(/Automation Exercise/);
    await expect(this.heroSubtitle).toBeVisible();
  }

  async goToSignupLogin() {
    await this.signupLoginLink.click();
    await this.page.waitForLoadState('load');
  }

  async goToContactUs() {
    await this.contactUsLink.click();
    await this.page.waitForLoadState('load');
  }

  async goToTestCases() {
    await this.testCasesLink.click();
    await this.page.waitForLoadState('load');
  }

  async goToProducts() {
    await this.productsLink.click();
    await this.page.waitForLoadState('load');
  }

  async logout() {
    await this.logoutLink.click();
    await this.page.waitForLoadState('load');
  }

  async deleteAccount() {
    await this.deleteAccountLink.click();
    await this.page.waitForLoadState('load');
  }

  /**
   * Retorna o locator do indicador de usuário autenticado no cabeçalho.
   * @param {string} username
   */
  loggedInUserBadge(username) {
    return this.header.getByText(`Logged in as ${username}`);
  }

  /**
   * Rola até o rodapé e realiza inscrição na newsletter.
   * @param {string} email
   */
  async subscribeInFooter(email) {
    await this.page.waitForLoadState('load');
    await this.footer.scrollIntoViewIfNeeded();
    await expect(this.subscriptionHeading).toBeVisible();
    await this.subscriptionEmailInput.fill(email);
    await this.subscriptionSubmitButton.click();
  }
}

module.exports = { HomePage };
