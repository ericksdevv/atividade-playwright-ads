/**
 * Page Object do formulário Contact Us (TC06).
 */
class ContactUsPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.getInTouchHeading = page.getByRole('heading', { name: /Get In Touch/i });
    this.nameInput = page.getByTestId('name');
    this.emailInput = page.getByTestId('email');
    this.subjectInput = page.getByTestId('subject');
    this.messageTextarea = page.getByTestId('message');
    this.fileUploadInput = page.locator('input[name="upload_file"]');
    this.submitButton = page.getByTestId('submit-button');
    this.successAlert = page.locator('#contact-page .alert-success');
    this.homeButton = page.locator('#form-section').getByRole('link', { name: /Home/i });
  }

  /**
   * Preenche o formulário, anexa arquivo e envia aceitando o diálogo de confirmação.
   * @param {ReturnType<import('../fixtures/testData').createContactMessage>} contactData
   */
  async submitContactForm(contactData) {
    // Aguarda o evento load para garantir que scripts síncronos (como o handler jQuery do formulário) já tenham sido carregados.
    await this.page.waitForLoadState('load');

    await this.nameInput.fill(contactData.name);
    await this.emailInput.fill(contactData.email);
    await this.subjectInput.fill(contactData.subject);
    await this.messageTextarea.fill(contactData.message);
    await this.fileUploadInput.setInputFiles(contactData.attachmentPath);

    const dialogPromise = this.page.waitForEvent('dialog').then(async (dialog) => {
      await dialog.accept();
    });

    await this.submitButton.click();
    await dialogPromise;
  }

  async goBackHome() {
    await this.homeButton.click();
  }
}

module.exports = { ContactUsPage };
