const { test, expect } = require('./fixtures/testBase');

test.describe('TC02 – Login User with correct email and password', () => {
  test('TC02 - Deve autenticar um usuário válido e excluir a conta ao final', async ({
    homePage,
    authPage,
    createSeededUser,
    captureEvidence,
  }, testInfo) => {
    testInfo.annotations.push({
      type: 'description',
      description:
        'Cria previamente um usuário isolado para teste, realiza login com e-mail e senha corretos, valida o estado autenticado no cabeçalho e exclui a conta conforme especificação do TC02.',
    });

    const user = await createSeededUser('tc02');

    await test.step('Acessar a página inicial e ir para a tela de Login', async () => {
      await homePage.goto();
      await homePage.expectLoaded();
      await homePage.goToSignupLogin();
      await expect(authPage.loginHeading).toBeVisible();
    });

    await test.step('Realizar login com credenciais válidas e confirmar sessão ativa', async () => {
      await authPage.login(user.email, user.password);
      await expect(homePage.loggedInUserBadge(user.name)).toBeVisible();
      await captureEvidence('tc02-01-logged-in');
    });

    await test.step('Excluir a conta autenticada e validar confirmação', async () => {
      await homePage.deleteAccount();
      await expect(authPage.accountDeletedHeading).toBeVisible();
      await captureEvidence('tc02-02-account-deleted');
    });
  });
});
