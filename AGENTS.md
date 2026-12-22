# E2ETesting-Cypress

Testes E2E do front da ServeRest (https://front.serverest.dev) com Cypress, JavaScript e Page Objects.

## Comandos

```bash
npm install
npm test                                                  # headless
npm run open                                              # interface do Cypress
npx cypress run --spec cypress/e2e/full_cart_flow.cy.js   # um arquivo
```

## Onde fica cada coisa

- `cypress/e2e/`: um arquivo por cenário
- `cypress/pages/`: Page Objects. Cada arquivo exporta uma instância pronta (`export default new ProductPage()`)
- `cypress/support/e2e.js`: comandos customizados e tratamento global de erros

## Regras

- Seletores ficam nos Page Objects, não nos testes. Prefira `data-testid`.
- Cada teste cadastra o próprio usuário com `@faker-js/faker` e termina com logout.
- Espere por um estado da tela (`should('be.visible')`), não por tempo fixo com `cy.wait()`.
- Os cenários buscam produtos que já existem na ServeRest, um ambiente público e compartilhado. Se um teste falhar na busca, confira primeiro se o produto ainda existe: pode ser dado, não regressão.
- `addProductToCart()` clica no único botão da lista, então a busca anterior precisa retornar só um produto.
- `e2e.js` ignora toda exceção não tratada da página. Um teste verde não prova que a página não teve erro de JavaScript.
- Títulos e comentários em português.
