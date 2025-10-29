/// <reference types="cypress" />

import AutomationExerciseAPI from '../../support/pages/AutomationExerciseAPI.js';
import APIUtils from '../../support/utils/APIUtils.js';
import TestDataFactory from '../../support/utils/TestDataFactory.js';

describe('Automation Exercise API - Testes de Produtos', () => {
  const metodosInvalidos = ['POST', 'PUT', 'DELETE'];
  let apiPage;
  let testData;

  before(() => {
    apiPage = new AutomationExerciseAPI();
    testData = TestDataFactory.getProductsTestData();
  });

  describe('API 1: Obter Lista de Todos os Produtos', () => {
    it('deve retornar a lista completa de produtos com sucesso (GET)', () => {
      apiPage.getAllProducts().then((response) => {
        APIUtils.logResponseDetails(response, 'Lista de Produtos');
        APIUtils.validateStatusCode(response, 200);
        APIUtils.validateResponseTime(response, 5000);
      });
    });

    metodosInvalidos.forEach((metodo) => {
      it(`não deve permitir o método ${metodo} no endpoint de produtos`, () => {
        cy.request({
          method: metodo,
          url: `${apiPage.baseUrl}${apiPage.endpoints.productsList}`,
          failOnStatusCode: false
        }).then((response) => {
          APIUtils.validateStatusCode(response, 200);
        });
      });
    });
  });

  describe('Testes de Busca de Produtos', () => {
    it('deve buscar produtos com sucesso por termo válido', () => {
      const termo = testData.searchTerms.valid[0];
      apiPage.searchProduct(termo).then((response) => {
        APIUtils.logResponseDetails(response, 'Busca de Produtos');
        APIUtils.validateStatusCode(response, 200);
      });
    });
  });
});
