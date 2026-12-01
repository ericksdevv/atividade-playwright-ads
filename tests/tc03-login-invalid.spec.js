const { test, expect } = require('./fixtures/testBase');
const { createInvalidCredentials } = require('./fixtures/testData');

test.describe('TC03 – Login User with incorrect email and password', () => {
  test('TC03 - Deve exibir mensagem de erro ao tentar login com credenciais inválidas', async ({
    homePage,
    authPage,
    captureEvidence,
  }, testInfo) => {
    testInfo.annotations.push({
      type: 'description',
      description:
        'Valida que a aplicação bloqueia a autenticação e exibe a mensagem "Your email or password is incorrect!" quando são informados e-mail e senha inválidos.',
    });

    const invalidUser = createInvalidCredentials();

    await test.step('Acessar a página inicial e navegar para Signup / Login', async () => {
      await homePage.goto();
      await homePage.expectLoaded();
      await homePage.goToSignupLogin();
      await expect(authPage.loginHeading).toBeVisible();
    });

    await test.step('Informar credenciais inválidas e verificar mensagem de erro', async () => {
      await authPage.login(invalidUser.email, invalidUser.password);
      await expect(authPage.loginErrorMessage).toBeVisible();
      await captureEvidence('tc03-login-invalid');
    });
  });
});
