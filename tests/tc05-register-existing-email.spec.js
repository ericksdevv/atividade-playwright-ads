const { test, expect } = require('./fixtures/testBase');

test.describe('TC05 – Register User with existing email', () => {
  test('TC05 - Deve impedir o cadastro quando o e-mail informado já está registrado', async ({
    homePage,
    authPage,
    createSeededUser,
    captureEvidence,
  }, testInfo) => {
    testInfo.annotations.push({
      type: 'description',
      description:
        'Tenta iniciar um novo cadastro utilizando o e-mail de uma conta já existente e valida a exibição da mensagem de erro "Email Address already exist!".',
    });

    const existingUser = await createSeededUser('tc05');

    await test.step('Acessar a página inicial e navegar para Signup / Login', async () => {
      await homePage.goto();
      await homePage.expectLoaded();
      await homePage.goToSignupLogin();
      await expect(authPage.signupHeading).toBeVisible();
    });

    await test.step('Submeter cadastro com e-mail já registrado e validar erro', async () => {
      await authPage.startSignup(existingUser.name, existingUser.email);
      await expect(authPage.existingEmailErrorMessage).toBeVisible();
      await captureEvidence('tc05-existing-email');
    });
  });
});
