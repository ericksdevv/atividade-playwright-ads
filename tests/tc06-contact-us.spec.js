const { test, expect } = require('./fixtures/testBase');
const { createContactMessage } = require('./fixtures/testData');

test.describe('TC06 – Contact Us Form', () => {
  test('TC06 - Deve enviar o formulário de contato com arquivo anexo e retornar para a Home', async ({
    homePage,
    contactUsPage,
    captureEvidence,
  }, testInfo) => {
    testInfo.annotations.push({
      type: 'description',
      description:
        'Acessa a página Contact Us, preenche os campos de contato, realiza upload de arquivo, confirma o alerta nativo do navegador, valida a mensagem de sucesso e retorna à página inicial.',
    });

    const contactData = createContactMessage();

    await test.step('Acessar a página inicial e verificar carregamento', async () => {
      await homePage.goto();
      await homePage.expectLoaded();
    });

    await test.step('Navegar para Contact Us e verificar título GET IN TOUCH', async () => {
      await homePage.goToContactUs();
      await expect(contactUsPage.getInTouchHeading).toBeVisible();
    });

    await test.step('Preencher formulário, anexar arquivo e aceitar diálogo de confirmação', async () => {
      await contactUsPage.submitContactForm(contactData);
      await expect(contactUsPage.successAlert).toBeVisible();
      await expect(contactUsPage.successAlert).toHaveText(
        'Success! Your details have been submitted successfully.',
      );
      await captureEvidence('tc06-contact-us-success');
    });

    await test.step('Clicar em Home e confirmar retorno à página inicial', async () => {
      await contactUsPage.goBackHome();
      await homePage.expectLoaded();
    });
  });
});
