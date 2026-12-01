const { test, expect } = require('./fixtures/testBase');

test.describe('TC07 – Verify Test Cases Page', () => {
  test('TC07 - Deve navegar para a página de casos de teste e exibir a listagem oficial', async ({
    page,
    homePage,
    testCasesPage,
    captureEvidence,
  }, testInfo) => {
    testInfo.annotations.push({
      type: 'description',
      description:
        'Acessa a página inicial, clica no link Test Cases do cabeçalho e valida o redirecionamento bem-sucedido para /test_cases com a lista de cenários visível.',
    });

    await test.step('Acessar a página inicial e validar exibição', async () => {
      await homePage.goto();
      await homePage.expectLoaded();
    });

    await test.step('Acessar a página Test Cases e verificar conteúdo', async () => {
      await homePage.goToTestCases();
      await expect(page).toHaveURL(/\/test_cases$/);
      await expect(testCasesPage.pageHeading).toBeVisible();
      expect(await testCasesPage.testCaseItems.count()).toBeGreaterThanOrEqual(10);
      await captureEvidence('tc07-test-cases-page');
    });
  });
});
