import { faker } from '@faker-js/faker';

// A ServeRest é pública e os produtos somem a qualquer momento. Por isso cada
// cenário cria, pela API, os produtos que vai buscar na tela, e os apaga no final.
const API = 'https://serverest.dev';

let adminId;
let adminToken;
let productIds = [];

export const uniqueProductName = () => `${faker.commerce.productName()} ${Date.now()}-${faker.string.alphanumeric(4)}`;

export function createProducts(names) {
  const admin = {
    nome: faker.person.fullName(),
    email: `qa.${Date.now()}.${faker.string.alphanumeric(6)}@example.com`,
    password: faker.internet.password(),
    administrador: 'true'
  };
  productIds = [];

  cy.request('POST', `${API}/usuarios`, admin).then(({ body }) => {
    adminId = body._id;
  });
  cy.request('POST', `${API}/login`, { email: admin.email, password: admin.password }).then(({ body }) => {
    adminToken = body.authorization;
    names.forEach((nome) => {
      cy.request({
        method: 'POST',
        url: `${API}/produtos`,
        headers: { Authorization: adminToken },
        body: { nome, preco: 100, descricao: 'Produto criado por teste automatizado', quantidade: 10 }
      }).then((res) => {
        productIds.push(res.body._id);
      });
    });
  });
}

// Uma falha na limpeza não invalida o cenário, por isso failOnStatusCode: false
export function removeProducts() {
  cy.then(() => {
    productIds.forEach((id) => {
      cy.request({
        method: 'DELETE',
        url: `${API}/produtos/${id}`,
        headers: { Authorization: adminToken },
        failOnStatusCode: false
      });
    });
    if (adminId) cy.request({ method: 'DELETE', url: `${API}/usuarios/${adminId}`, failOnStatusCode: false });
  });
}
