const { expect } = require('@playwright/test');

/**
 * Page Object responsável pelos fluxos de autenticação, cadastro completo
 * e confirmação de criação/exclusão de conta.
 */
class AuthPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;

    // Seção Login
    this.loginHeading = page.getByRole('heading', { name: 'Login to your account' });
    this.loginEmailInput = page.getByTestId('login-email');
    this.loginPasswordInput = page.getByTestId('login-password');
    this.loginButton = page.getByTestId('login-button');
    this.loginErrorMessage = page.getByText('Your email or password is incorrect!');

    // Seção Signup inicial
    this.signupHeading = page.getByRole('heading', { name: 'New User Signup!' });
    this.signupNameInput = page.getByTestId('signup-name');
    this.signupEmailInput = page.getByTestId('signup-email');
    this.signupButton = page.getByTestId('signup-button');
    this.existingEmailErrorMessage = page.getByText('Email Address already exist!');

    // Formulário completo de conta (/signup)
    this.accountInfoHeading = page.getByRole('heading', { name: /Enter Account Information/i });
    this.titleMrRadio = page.locator('#id_gender1');
    this.titleMrsRadio = page.locator('#id_gender2');
    this.accountNameInput = page.getByTestId('name');
    this.accountPasswordInput = page.getByTestId('password');
    this.birthDaySelect = page.getByTestId('days');
    this.birthMonthSelect = page.getByTestId('months');
    this.birthYearSelect = page.getByTestId('years');
    this.newsletterCheckbox = page.getByLabel('Sign up for our newsletter!');
    this.specialOffersCheckbox = page.getByLabel('Receive special offers from our partners!');
    this.firstNameInput = page.getByTestId('first_name');
    this.lastNameInput = page.getByTestId('last_name');
    this.companyInput = page.getByTestId('company');
    this.addressInput = page.getByTestId('address');
    this.address2Input = page.getByTestId('address2');
    this.countrySelect = page.getByTestId('country');
    this.stateInput = page.getByTestId('state');
    this.cityInput = page.getByTestId('city');
    this.zipcodeInput = page.getByTestId('zipcode');
    this.mobileNumberInput = page.getByTestId('mobile_number');
    this.createAccountButton = page.getByTestId('create-account');

    // Confirmações de criação e exclusão
    this.accountCreatedHeading = page.getByRole('heading', { name: /Account Created!/i });
    this.accountDeletedHeading = page.getByRole('heading', { name: /Account Deleted!/i });
    this.continueButton = page.getByTestId('continue-button');
  }

  /**
   * Inicia o cadastro informando nome e e-mail na tela /login.
   * @param {string} name
   * @param {string} email
   */
  async startSignup(name, email) {
    await this.signupNameInput.fill(name);
    await this.signupEmailInput.fill(email);
    await this.signupButton.click();
  }

  /**
   * Realiza login com e-mail e senha.
   * @param {string} email
   * @param {string} password
   */
  async login(email, password) {
    await this.loginEmailInput.fill(email);
    await this.loginPasswordInput.fill(password);
    await this.loginButton.click();
  }

  /**
   * Preenche os dados completos da conta e conclui o cadastro.
   * @param {ReturnType<import('../fixtures/testData').createUniqueUser>} user
   */
  async fillAccountInformationAndCreate(user) {
    await expect(this.accountInfoHeading).toBeVisible();

    if (user.title === 'Mrs') {
      await this.titleMrsRadio.check();
    } else {
      await this.titleMrRadio.check();
    }

    await this.accountNameInput.fill(user.name);
    await this.accountPasswordInput.fill(user.password);
    await this.birthDaySelect.selectOption(user.birthDay);
    await this.birthMonthSelect.selectOption(user.birthMonth);
    await this.birthYearSelect.selectOption(user.birthYear);

    await this.newsletterCheckbox.check();
    await this.specialOffersCheckbox.check();
    await expect(this.newsletterCheckbox).toBeChecked();
    await expect(this.specialOffersCheckbox).toBeChecked();

    await this.firstNameInput.fill(user.firstName);
    await this.lastNameInput.fill(user.lastName);
    await this.companyInput.fill(user.company);
    await this.addressInput.fill(user.address);
    await this.address2Input.fill(user.address2);
    await this.countrySelect.selectOption(user.country);
    await this.stateInput.fill(user.state);
    await this.cityInput.fill(user.city);
    await this.zipcodeInput.fill(user.zipcode);
    await this.mobileNumberInput.fill(user.mobileNumber);

    await this.createAccountButton.click();
  }

  async clickContinue() {
    await this.continueButton.click();
  }
}

module.exports = { AuthPage };
