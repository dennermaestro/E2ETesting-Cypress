# E2ETesting-Cypress

Testes E2E do front da ServeRest (https://front.serverest.dev) com Cypress, JavaScript e Page Objects.

## Comandos

```bash
npm install
npm test                                                  # headless
npm run open                                              # interface do Cypress
npx cypress run --spec cypress/e2e/full_cart_flow.cy.js   # um arquivo
```

O CI (`.github/workflows/cypress.yml`) roda a suíte em cada PR e em push na `main`.

## Onde fica cada coisa

- `cypress/e2e/`: um arquivo por cenário
- `cypress/pages/`: Page Objects. Cada arquivo exporta uma instância pronta (`export default new ProductPage()`)
- `cypress/support/e2e.js`: comandos customizados e tratamento global de erros
- `cypress/support/serverest.js`: cria e apaga produtos pela API

## Regras

- Seletores ficam nos Page Objects, não nos testes. Prefira `data-testid`.
- Cada teste cadastra o próprio usuário com `@faker-js/faker` e termina com logout.
- Espere por um estado da tela (`should('be.visible')`), não por tempo fixo com `cy.wait()`.
- A ServeRest é pública e compartilhada, e os produtos somem. Nunca busque um produto existente: crie com `createProducts()` no `before` e apague com `removeProducts()` no `after` (`cypress/support/serverest.js`).
- `addProductToCart()` clica no único botão da lista, então a busca anterior precisa retornar só um produto.
- `e2e.js` ignora toda exceção não tratada da página. Um teste verde não prova que a página não teve erro de JavaScript.
- Títulos e comentários em português.
