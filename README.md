# Automação de Testes com Playwright — Automation Exercise (TC01 a TC10)

Projeto da disciplina **Teste e Qualidade de Software (ADS)** com a automação dos 10 primeiros casos de teste do portal [Automation Exercise](https://www.automationexercise.com/test_cases) usando **JavaScript** e **Playwright Test**.

## Tecnologias

- **Node.js** (`v24.19.0`)
- **Playwright Test** (`@playwright/test` `^1.65.1`)
- **JavaScript** (CommonJS)
- **Chromium**

## Estrutura do Projeto

```text
atividade-playwright-ads/
├── evidencias/
│   ├── RELATORIO_EXECUCAO.md          # Resumo da execução com status, tempos e prints
│   └── screenshots/                   # Capturas de tela dos cenários executados
├── tests/
│   ├── fixtures/
│   │   ├── arquivo-contato.txt        # Arquivo de exemplo para upload no TC06
│   │   ├── testBase.js                # Fixture com Page Objects, bloqueio de ads, prints e limpeza
│   │   └── testData.js                # Geradores de massa de teste dinâmica
│   ├── pages/
│   │   ├── AuthPage.js                # Login, cadastro e confirmações de conta
│   │   ├── ContactUsPage.js           # Formulário Contact Us
│   │   ├── HomePage.js                # Home, menu de navegação e newsletter
│   │   ├── ProductsPage.js            # Listagem, busca e detalhe do produto
│   │   └── TestCasesPage.js           # Página Test Cases
│   ├── utils/
│   │   └── apiHelper.js               # Criação e exclusão de contas via API para isolamento
│   ├── tc01-register-user.spec.js
│   ├── tc02-login-valid.spec.js
│   ├── tc03-login-invalid.spec.js
│   ├── tc04-logout-user.spec.js
│   ├── tc05-register-existing-email.spec.js
│   ├── tc06-contact-us.spec.js
│   ├── tc07-test-cases-page.spec.js
│   ├── tc08-products-and-detail.spec.js
│   ├── tc09-search-product.spec.js
│   └── tc10-subscription-home.spec.js
├── .gitignore
├── package.json
├── package-lock.json
├── playwright.config.js
└── README.md
```

## Casos de Teste Automatizados

| Código | Caso de Teste | Arquivo |
| :---: | :--- | :--- |
| **TC01** | Register User | [tc01-register-user.spec.js](tests/tc01-register-user.spec.js) |
| **TC02** | Login User with correct email and password | [tc02-login-valid.spec.js](tests/tc02-login-valid.spec.js) |
| **TC03** | Login User with incorrect email and password | [tc03-login-invalid.spec.js](tests/tc03-login-invalid.spec.js) |
| **TC04** | Logout User | [tc04-logout-user.spec.js](tests/tc04-logout-user.spec.js) |
| **TC05** | Register User with existing email | [tc05-register-existing-email.spec.js](tests/tc05-register-existing-email.spec.js) |
| **TC06** | Contact Us Form | [tc06-contact-us.spec.js](tests/tc06-contact-us.spec.js) |
| **TC07** | Verify Test Cases Page | [tc07-test-cases-page.spec.js](tests/tc07-test-cases-page.spec.js) |
| **TC08** | Verify All Products and product detail page | [tc08-products-and-detail.spec.js](tests/tc08-products-and-detail.spec.js) |
| **TC09** | Search Product | [tc09-search-product.spec.js](tests/tc09-search-product.spec.js) |
| **TC10** | Verify Subscription in home page | [tc10-subscription-home.spec.js](tests/tc10-subscription-home.spec.js) |

## Organização dos Testes

- **Page Object Model (POM):** mapeamento de locators e interações separado em `tests/pages/`, mantendo os `.spec.js` focados nos fluxos e assertions.
- **Reexecutabilidade:** dados fictícios são gerados de forma única a cada execução (`testData.js`). Nos cenários que dependem de conta prévia (`TC02`, `TC04` e `TC05`), a conta é criada via `/api/createAccount` e removida no teardown via `/api/deleteAccount`. A suíte roda de forma sequencial (`workers: 1`) para evitar rejeições `HTTP 503` do servidor público.
- **Sincronização:** todas as verificações usam auto-waiting do Playwright, assertions web-first e `waitForLoadState('load')` quando necessário aguardar o carregamento de scripts síncronos, sem `waitForTimeout()`.
- **Estabilidade:** a fixture base intercepta apenas scripts de anúncios de terceiros (`googlesyndication.com`, `doubleclick.net`, etc.) para evitar overlays `#google_vignette` durante os cliques.

## Instalação

1. Instale o **Node.js (LTS)** e o **Git**.
2. Clone o repositório e entre na pasta do projeto:

```bash
git clone https://github.com/ericksdevv/atividade-playwright-ads.git
cd atividade-playwright-ads
```

3. Instale as dependências e o navegador Chromium:

```bash
npm install
npx playwright install chromium
```

## Execução

| Finalidade | Comando |
| :--- | :--- |
| Executar todos os 10 casos de teste | `npx playwright test` (ou `npm test`) |
| Executar com navegador visível (`headed`) | `npx playwright test --headed` (ou `npm run test:headed`) |
| Abrir interface interativa (`UI mode`) | `npx playwright test --ui` (ou `npm run test:ui`) |
| Executar um arquivo específico | `npx playwright test tc01-register-user.spec.js` |
| Filtrar cenários por título (`--grep`) | `npx playwright test --grep "Login"` |
| Abrir o relatório HTML do Playwright | `npx playwright show-report` (ou `npm run report`) |

## Evidências

- O resultado detalhado da execução e os prints de cada cenário estão em [evidencias/RELATORIO_EXECUCAO.md](evidencias/RELATORIO_EXECUCAO.md).
- As imagens ficam salvas em `evidencias/screenshots/` e também são anexadas ao relatório HTML (`playwright-report/index.html`, ignorado no Git pelo `.gitignore`).
