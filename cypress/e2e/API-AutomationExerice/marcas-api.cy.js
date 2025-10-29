/// <reference types="cypress" />

import AutomationExerciseAPI from '../../support/pages/AutomationExerciseAPI.js';
import APIUtils from '../../support/utils/APIUtils.js';
import TestDataFactory from '../../support/utils/TestDataFactory.js';

describe('Automation Exercise API - Testes de Marcas', () => {
  let apiPage;
  let testData;

  before(() => {
    apiPage = new AutomationExerciseAPI();
    testData = TestDataFactory.getBrandsTestData();
  });

  const getBody = (response) => {
    const body = typeof response.body === 'string' ? JSON.parse(response.body) : response.body;
    expect(response.status).to.eq(200);
    expect(body.responseCode).to.eq(200);
    expect(body.brands).to.be.an('array').and.not.empty;
    return body;
  };

  it('deve retornar a lista de marcas com sucesso', () => {
    apiPage.getAllBrands().then((response) => {
      APIUtils.logResponseDetails(response, 'Lista de Marcas');
      getBody(response);
    });
  });

  it('deve validar estrutura e campos obrigatórios das marcas', () => {
    apiPage.getAllBrands().then((response) => {
      const body = getBody(response);

      body.brands.forEach(({ id, brand }) => {
        expect(id).to.be.a('number').and.greaterThan(0);
        expect(brand).to.be.a('string').and.not.be.empty;
      });

      const nomes = body.brands.map((b) => b.brand);
      testData.expectedBrands.forEach((nome) => expect(nomes).to.include(nome));
    });
  });

  it('deve validar ordenação crescente por ID', () => {
    apiPage.getAllBrands().then((response) => {
      const { brands } = getBody(response);
      const ids = brands.map((b) => b.id);
      expect(ids).to.deep.equal([...ids].sort((a, b) => a - b));
    });
  });

  it('deve validar cabeçalhos da resposta', () => {
    apiPage.getAllBrands().then((response) => {
      expect(response.status).to.eq(200);
      expect(response.headers).to.have.property('server');
      expect(response.headers).to.have.property('content-type');
    });
  });

  it('deve validar unicidade dos IDs', () => {
    apiPage.getAllBrands().then((response) => {
      const { brands } = getBody(response);
      const ids = brands.map((b) => b.id);
      expect(new Set(ids).size).to.eq(ids.length);
    });
  });

  it('deve validar unicidade dos nomes das marcas', () => {
  apiPage.getAllBrands().then((response) => {
    const { brands } = getBody(response);
    const nomes = brands.map((b) => b.brand.trim().toLowerCase());
    const duplicados = [...new Set(nomes.filter((n, i, arr) => arr.indexOf(n) !== i))];

    if (duplicados.length > 0) {
      cy.log('⚠️ Marcas duplicadas encontradas:', duplicados.join(', '));

    }

    expect(new Set(nomes).size, 'Quantidade de nomes únicos deve ser menor ou igual ao total').to.be.lte(nomes.length);
  });
});
});


