/**
 * Utilitários de API para preparar e limpar dados de teste no Automation Exercise,
 * garantindo isolamento e reexecutabilidade dos cenários sem depender de estado prévio.
 */

const API_BASE = 'https://www.automationexercise.com/api';
const RETRYABLE_STATUSES = new Set([429, 502, 503, 504]);

/**
 * Executa uma chamada HTTP à API com retry limitado para respostas transitórias de carga (503/429).
 * @param {() => Promise<import('@playwright/test').APIResponse>} action
 * @param {number} maxAttempts
 */
async function withTransientRetry(action, maxAttempts = 3) {
  let lastResponse;
  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    lastResponse = await action();
    if (!RETRYABLE_STATUSES.has(lastResponse.status()) || attempt === maxAttempts) {
      return lastResponse;
    }
    await new Promise((resolve) => setTimeout(resolve, attempt * 1000));
  }
  return lastResponse;
}

/**
 * Cria uma conta de usuário via API oficial (/api/createAccount).
 * @param {import('@playwright/test').APIRequestContext} request
 * @param {Record<string, string>} user
 */
async function createAccountViaApi(request, user) {
  const response = await withTransientRetry(() =>
    request.post(`${API_BASE}/createAccount`, {
      form: {
        name: user.name,
        email: user.email,
        password: user.password,
        title: user.title,
        birth_date: user.birthDay,
        birth_month: user.birthMonth,
        birth_year: user.birthYear,
        firstname: user.firstName,
        lastname: user.lastName,
        company: user.company,
        address1: user.address,
        address2: user.address2,
        country: user.country,
        zipcode: user.zipcode,
        state: user.state,
        city: user.city,
        mobile_number: user.mobileNumber,
      },
    }),
  );

  if (!response.ok()) {
    throw new Error(`Falha HTTP ao criar usuário via API: ${response.status()}`);
  }

  const body = await response.json();
  if (body.responseCode !== 201) {
    throw new Error(`API createAccount retornou código inesperado: ${JSON.stringify(body)}`);
  }

  return body;
}

/**
 * Exclui uma conta de usuário via API oficial (/api/deleteAccount).
 * Ignora 404 caso a conta já tenha sido removida pelo próprio fluxo de UI.
 * @param {import('@playwright/test').APIRequestContext} request
 * @param {string} email
 * @param {string} password
 */
async function deleteAccountViaApi(request, email, password) {
  const response = await withTransientRetry(() =>
    request.delete(`${API_BASE}/deleteAccount`, {
      form: { email, password },
    }),
  );

  if (!response.ok()) {
    throw new Error(`Falha HTTP ao excluir usuário via API: ${response.status()}`);
  }

  const body = await response.json();
  if (body.responseCode !== 200 && body.responseCode !== 404) {
    throw new Error(`API deleteAccount retornou código inesperado: ${JSON.stringify(body)}`);
  }

  return body;
}

module.exports = {
  createAccountViaApi,
  deleteAccountViaApi,
};
