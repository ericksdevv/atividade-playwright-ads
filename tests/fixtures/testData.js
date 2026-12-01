const crypto = require('crypto');
const path = require('path');

/**
 * Gera dados fictícios e únicos para evitar conflitos entre execuções repetidas ou paralelas.
 * @param {string} prefix Prefixo identificador do cenário no e-mail.
 */
function createUniqueUser(prefix = 'qa') {
  const uniqueSuffix = `${Date.now()}-${crypto.randomUUID().slice(0, 6)}`;

  return {
    title: 'Mr',
    name: `Usuario Teste ${uniqueSuffix.slice(-6)}`,
    email: `${prefix}.${uniqueSuffix}@example.com`,
    password: 'Teste@2026!Seguro',
    birthDay: '15',
    birthMonth: '5',
    birthYear: '1998',
    firstName: 'Lucas',
    lastName: 'Almeida',
    company: 'ADS QA Lab',
    address: 'Rua das Flores, 120',
    address2: 'Bloco B, Sala 4',
    country: 'Canada',
    state: 'Ontario',
    city: 'Toronto',
    zipcode: 'M5V2T6',
    mobileNumber: '+14165550199',
  };
}

/**
 * Dados fictícios para o formulário Contact Us (TC06).
 */
function createContactMessage() {
  const tag = crypto.randomUUID().slice(0, 6);
  return {
    name: `Mariana Costa ${tag}`,
    email: `contato.${Date.now()}.${tag}@example.com`,
    subject: 'Dúvida sobre acompanhamento de pedido',
    message: 'Mensagem automatizada enviada para validação do formulário Contact Us com anexo.',
    attachmentPath: path.resolve(__dirname, 'arquivo-contato.txt'),
  };
}

/**
 * Credenciais inválidas garantidamente inexistentes para o TC03.
 */
function createInvalidCredentials() {
  return {
    email: `nao.existe.${Date.now()}.${crypto.randomUUID().slice(0, 6)}@example.com`,
    password: 'SenhaIncorreta#999',
  };
}

module.exports = {
  createUniqueUser,
  createContactMessage,
  createInvalidCredentials,
};
