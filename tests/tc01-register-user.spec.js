const { test, expect } = require('./fixtures/testBase');
const { createUniqueUser } = require('./fixtures/testData');
const { deleteAccountViaApi } = require('./utils/apiHelper');

test.describe('TC01 – Register User', () => {
  test('TC01 - Deve cadastrar um novo usuário completo e excluir a conta com sucesso', async ({
    homePage,
    authPage,
    request,
    captureEvidence,
  }, testInfo) => {
    testInfo.annotations.push({
      type: 'description',
      description:
        'Valida o fluxo completo de cadastro de novo usuário pela interface (Signup inicial, preenchimento completo de dados pessoais e endereço, criação da conta, sessão autenticada e exclusão da conta).',
    });

    const user = createUniqueUser('tc01');

    try {
      await test.step('Acessar a página inicial e verificar exibição correta', async () => {
        await homePage.goto();
        await homePage.expectLoaded();
      });

      await test.step('Acessar Signup / Login e iniciar cadastro com nome e e-mail', async () => {
        await homePage.goToSignupLogin();
        await expect(authPage.signupHeading).toBeVisible();
        await authPage.startSignup(user.name, user.email);
      });

      await test.step('Preencher informações da conta e endereço e criar usuário', async () => {
        await authPage.fillAccountInformationAndCreate(user);
        await expect(authPage.accountCreatedHeading).toBeVisible();
        await captureEvidence('tc01-01-account-created');
      });

      await test.step('Confirmar login automático após criação da conta', async () => {
        await authPage.clickContinue();
        await expect(homePage.loggedInUserBadge(user.name)).toBeVisible();
      });

      await test.step('Excluir a conta criada e validar mensagem de confirmação', async () => {
        await homePage.deleteAccount();
        await expect(authPage.accountDeletedHeading).toBeVisible();
        await captureEvidence('tc01-02-account-deleted');
        await authPage.clickContinue();
        await homePage.expectLoaded();
      });
    } finally {
      await deleteAccountViaApi(request, user.email, user.password).catch(() => {});
    }
  });
});
