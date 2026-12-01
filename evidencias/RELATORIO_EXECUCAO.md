# Relatório de Execução dos Testes

- **Projeto:** `atividade-playwright-ads`
- **Alvo:** [Automation Exercise](https://www.automationexercise.com)
- **Execução:** 01/12/2026 — 13:41 (UTC-3 / `2026-12-01T16:41:21.614Z`)
- **Comando:** `npx playwright test --retries=0`
- **Ambiente:** Windows • Node.js `v24.19.0` • `@playwright/test` `1.65.1` • Chromium (`workers: 1`)
- **Resultado:** `10 passed` (`68,97 s`, `0 failed`, `0 skipped`, `0 flaky`, exit code `0`)

## Resultado por Cenário

| ID | Cenário | Arquivo | Status | Duração | Evidência |
| :--- | :--- | :--- | :---: | :---: | :--- |
| **TC01** | Register User (cadastro completo + exclusão de conta) | [tc01-register-user.spec.js](../tests/tc01-register-user.spec.js) | `PASS` | 11,81 s | [Criação](./screenshots/tc01-01-account-created.png) • [Exclusão](./screenshots/tc01-02-account-deleted.png) |
| **TC02** | Login User with correct email and password (+ exclusão) | [tc02-login-valid.spec.js](../tests/tc02-login-valid.spec.js) | `PASS` | 7,32 s | [Login](./screenshots/tc02-01-logged-in.png) • [Exclusão](./screenshots/tc02-02-account-deleted.png) |
| **TC03** | Login User with incorrect email and password | [tc03-login-invalid.spec.js](../tests/tc03-login-invalid.spec.js) | `PASS` | 3,46 s | [Erro Login](./screenshots/tc03-login-invalid.png) |
| **TC04** | Logout User | [tc04-logout-user.spec.js](../tests/tc04-logout-user.spec.js) | `PASS` | 10,66 s | [Logout](./screenshots/tc04-logout-user.png) |
| **TC05** | Register User with existing email | [tc05-register-existing-email.spec.js](../tests/tc05-register-existing-email.spec.js) | `PASS` | 4,67 s | [E-mail Existente](./screenshots/tc05-existing-email.png) |
| **TC06** | Contact Us Form (com upload de arquivo e confirmação de alerta) | [tc06-contact-us.spec.js](../tests/tc06-contact-us.spec.js) | `PASS` | 10,23 s | [Sucesso Contato](./screenshots/tc06-contact-us-success.png) |
| **TC07** | Verify Test Cases Page | [tc07-test-cases-page.spec.js](../tests/tc07-test-cases-page.spec.js) | `PASS` | 5,03 s | [Página Test Cases](./screenshots/tc07-test-cases-page.png) |
| **TC08** | Verify All Products and product detail page | [tc08-products-and-detail.spec.js](../tests/tc08-products-and-detail.spec.js) | `PASS` | 6,11 s | [Detalhe Produto](./screenshots/tc08-product-detail.png) |
| **TC09** | Search Product | [tc09-search-product.spec.js](../tests/tc09-search-product.spec.js) | `PASS` | 6,08 s | [Busca Produto](./screenshots/tc09-search-product.png) |
| **TC10** | Verify Subscription in home page | [tc10-subscription-home.spec.js](../tests/tc10-subscription-home.spec.js) | `PASS` | 2,23 s | [Assinatura Rodapé](./screenshots/tc10-subscription-home.png) |

## Capturas de Tela

### TC01 – Register User
![TC01 Conta Criada](./screenshots/tc01-01-account-created.png)
![TC01 Conta Excluída](./screenshots/tc01-02-account-deleted.png)

### TC02 – Login User with correct email and password
![TC02 Usuário Autenticado](./screenshots/tc02-01-logged-in.png)
![TC02 Conta Excluída](./screenshots/tc02-02-account-deleted.png)

### TC03 – Login User with incorrect email and password
![TC03 Login Inválido](./screenshots/tc03-login-invalid.png)

### TC04 – Logout User
![TC04 Logout](./screenshots/tc04-logout-user.png)

### TC05 – Register User with existing email
![TC05 E-mail Já Cadastrado](./screenshots/tc05-existing-email.png)

### TC06 – Contact Us Form
![TC06 Contact Us Sucesso](./screenshots/tc06-contact-us-success.png)

### TC07 – Verify Test Cases Page
![TC07 Test Cases](./screenshots/tc07-test-cases-page.png)

### TC08 – Verify All Products and product detail page
![TC08 Detalhes do Produto](./screenshots/tc08-product-detail.png)

### TC09 – Search Product
![TC09 Busca de Produtos](./screenshots/tc09-search-product.png)

### TC10 – Verify Subscription in home page
![TC10 Assinatura Home](./screenshots/tc10-subscription-home.png)

## Relatório HTML do Playwright

Para abrir localmente o relatório HTML interativo gerado pelo Playwright em `playwright-report/index.html`:

```bash
npx playwright show-report
```
