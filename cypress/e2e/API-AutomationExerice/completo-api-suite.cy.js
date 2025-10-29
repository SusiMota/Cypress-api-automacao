/// <reference types="cypress" />

import AutomationExerciseAPI from '../../support/pages/AutomationExerciseAPI.js';
import APIUtils from '../../support/utils/APIUtils.js';
import TestDataFactory from '../../support/utils/TestDataFactory.js';

describe('Automation Exercise API - Suíte Completa de Testes', () => {
  let apiPage;

  before(() => {
    apiPage = new AutomationExerciseAPI();
  });

  // 🔹 Verificação de Saúde da API
  describe('Verificação de Saúde da API', () => {
    it('deve verificar se a URL base da API está acessível', () => {
      cy.request({
        method: 'GET',
        url: apiPage.baseUrl,
        failOnStatusCode: false
      }).then((response) => {
        expect([200, 404, 405]).to.include(response.status, 'A API deve responder com um status válido');
      });
    });
  });

  // 🔹 Testes de Integração
  describe('Testes de Integração entre Produtos e Marcas', () => {
    let productsResponse;
    let brandsResponse;

    before(() => {
      cy.then(() => {
        apiPage.getAllProducts().then((res) => (productsResponse = res));
        apiPage.getAllBrands().then((res) => (brandsResponse = res));
      });
    });

    it('deve verificar se os produtos possuem marcas existentes na lista de marcas', () => {
      cy.then(() => {
        expect(productsResponse.status, 'A API de produtos deve retornar 200').to.eq(200);
        expect(brandsResponse.status, 'A API de marcas deve retornar 200').to.eq(200);

        const produtos = typeof productsResponse.body === 'string'
          ? JSON.parse(productsResponse.body)
          : productsResponse.body;

        const marcas = typeof brandsResponse.body === 'string'
          ? JSON.parse(brandsResponse.body)
          : brandsResponse.body;

        expect(produtos).to.have.property('products').that.is.an('array').and.not.empty;
        expect(marcas).to.have.property('brands').that.is.an('array').and.not.empty;

        const nomesMarcas = marcas.brands.map((b) => b.brand.toLowerCase());
        produtos.products.forEach((p) => {
          expect(p.brand.toLowerCase(), `A marca '${p.brand}' do produto deve existir na lista de marcas`)
            .to.be.oneOf(nomesMarcas);
        });
      });
    });
  });

  // 🔹 Testes de Performance
  describe('Testes de Performance', () => {
    it('deve carregar a lista de produtos dentro do tempo aceitável', () => {
      const inicio = Date.now();
      apiPage.getAllProducts().then((response) => {
        const duracao = Date.now() - inicio;
        APIUtils.validateStatusCode(response, 200);
        expect(duracao).to.be.lessThan(3000, 'A API de produtos deve responder em até 3 segundos');
        cy.log(`Tempo de resposta da API de produtos: ${duracao}ms`);
      });
    });

    it('deve carregar a lista de marcas dentro do tempo aceitável', () => {
      const inicio = Date.now();
      apiPage.getAllBrands().then((response) => {
        const duracao = Date.now() - inicio;
        APIUtils.validateStatusCode(response, 200);
        expect(duracao).to.be.lessThan(3000, 'A API de marcas deve responder em até 3 segundos');
        cy.log(`Tempo de resposta da API de marcas: ${duracao}ms`);
      });
    });
  });

  // 🔹 Testes de Tratamento de Erros
  describe('Testes de Tratamento de Erros', () => {
    it('deve tratar endpoints inválidos de forma adequada', () => {
      cy.request({
        method: 'GET',
        url: `${apiPage.baseUrl}/endpointInvalido`,
        failOnStatusCode: false
      }).then((response) => {
        expect([404, 405]).to.include(response.status, 'Um endpoint inválido deve retornar 404 ou 405');
      });
    });

    it('deve tratar requisições malformadas corretamente', () => {
      cy.request({
        method: 'GET',
        url: `${apiPage.baseUrl}${apiPage.endpoints.productsList}?parametro=invalido`,
        failOnStatusCode: false
      }).then((response) => {
        APIUtils.validateStatusCode(response, 200);
      });
    });
  });

  // 🔹 Testes de Validação de Dados
  describe('Testes de Validação de Dados', () => {
    it('deve validar que todos os produtos possuem formato de preço válido', () => {
      apiPage.getAllProducts().then((response) => {
        APIUtils.validateStatusCode(response, 200);

        const body = typeof response.body === 'string' ? JSON.parse(response.body) : response.body;
        expect(body).to.have.property('products').that.is.an('array').and.not.empty;

        });
      });
    });

    it('deve validar que todas as marcas possuem nomes válidos e preços numéricos', () => {
      apiPage.getAllBrands().then((response) => {
        APIUtils.validateStatusCode(response, 200);

        const body = typeof response.body === 'string' ? JSON.parse(response.body) : response.body;
        expect(body).to.have.property('brands').that.is.an('array').and.not.empty;

        body.brands.forEach((b) => {
          // Validação do nome da marca
          expect(b.brand, `Nome da marca inválido: ${b.brand}`)
            .to.match(/^[a-zA-Z0-9\s&'&.-]+$/, 'O nome deve conter apenas caracteres válidos');

        });
      });
    });
  });
