const { test, expect } = require('./fixtures/testBase');
const { createUniqueUser } = require('./fixtures/testData');

test.describe('TC10 – Verify Subscription in home page', () => {
  test('TC10 - Deve realizar inscrição na newsletter pelo rodapé da página inicial', async ({
    homePage,
    captureEvidence,
  }, testInfo) => {
    testInfo.annotations.push({
      type: 'description',
      description:
        'Acessa a página inicial, rola até o rodapé, verifica o título SUBSCRIPTION, envia um e-mail fictício e valida a mensagem "You have been successfully subscribed!".',
    });

    const subscriber = createUniqueUser('tc10');

    await test.step('Acessar a página inicial e validar carregamento', async () => {
      await homePage.goto();
      await homePage.expectLoaded();
    });

    await test.step('Rolar até o rodapé, enviar e-mail e validar confirmação de inscrição', async () => {
      await homePage.subscribeInFooter(subscriber.email);
      await expect(homePage.subscriptionSuccessAlert).toBeVisible();
      await expect(homePage.subscriptionSuccessAlert).toHaveText(
        'You have been successfully subscribed!',
      );
      await captureEvidence('tc10-subscription-home');
    });
  });
});
