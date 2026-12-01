const { test, expect } = require('./fixtures/testBase');

test.describe('TC04 – Logout User', () => {
  test('TC04 - Deve encerrar a sessão do usuário autenticado e redirecionar para o login', async ({
    page,
    homePage,
    authPage,
    createSeededUser,
    captureEvidence,
  }, testInfo) => {
    testInfo.annotations.push({
      type: 'description',
      description:
        'Autentica um usuário válido previamente criado, aciona o botão Logout e verifica o redirecionamento para a página de login com encerramento da sessão.',
    });

    const user = await createSeededUser('tc04');

    await test.step('Acessar a página inicial e navegar para Signup / Login', async () => {
      await homePage.goto();
      await homePage.expectLoaded();
      await homePage.goToSignupLogin();
      await expect(authPage.loginHeading).toBeVisible();
    });

    await test.step('Efetuar login com usuário válido', async () => {
      await authPage.login(user.email, user.password);
      await expect(homePage.loggedInUserBadge(user.name)).toBeVisible();
    });

    await test.step('Efetuar logout e confirmar retorno à página de login', async () => {
      await homePage.logout();
      await expect(page).toHaveURL(/\/login$/);
      await expect(authPage.loginHeading).toBeVisible();
      await captureEvidence('tc04-logout-user');
    });
  });
});
