/// <reference types="cypress" />

describe('Testes Simples de API - Automation Exercise', () => {

  describe('API 1: Obter Lista de Todos os Produtos', () => {
    it('deve obter com sucesso a lista de produtos', () => {
      cy.request('GET', 'https://automationexercise.com/api/productsList')
        .then((response) => {
          expect(response.status).to.eq(200);

          const body = typeof response.body === 'string' ? JSON.parse(response.body) : response.body;

          expect(body.responseCode).to.eq(200);
          expect(body.products).to.be.an('array').and.not.empty;

          const primeiroProduto = body.products[0];
          expect(primeiroProduto).to.include.all.keys('id', 'name', 'price', 'brand');

          cy.log(`Foram obtidos ${body.products.length} produtos com sucesso.`);
        });
    });

    it('não deve permitir o método POST', () => {
      cy.request({
        method: 'POST',
        url: 'https://automationexercise.com/api/productsList',
        failOnStatusCode: false
      }).then((response) => {
        const body = typeof response.body === 'string' ? JSON.parse(response.body) : response.body;
        expect(response.status).to.eq(200);
        expect(body.responseCode).to.eq(405);
        expect(body.message).to.eq('This request method is not supported.');
      });
    });
  });

  describe('API 3: Obter Lista de Todas as Marcas', () => {
    it('deve obter com sucesso a lista de marcas', () => {
      cy.request('GET', 'https://automationexercise.com/api/brandsList')
        .then((response) => {
          expect(response.status).to.eq(200);

          const body = typeof response.body === 'string' ? JSON.parse(response.body) : response.body;

          expect(body.responseCode).to.eq(200);
          expect(body.brands).to.be.an('array').and.not.empty;

          const primeiraMarca = body.brands[0];
          expect(primeiraMarca).to.include.all.keys('id', 'brand');

          cy.log(`Foram obtidas ${body.brands.length} marcas.`);
          cy.log('Algumas marcas:', body.brands.slice(0, 5).map((b) => b.brand).join(', '));
        });
    });

    it('deve conter marcas esperadas', () => {
      cy.request('GET', 'https://automationexercise.com/api/brandsList')
        .then((response) => {
          const body = typeof response.body === 'string' ? JSON.parse(response.body) : response.body;
          const nomesMarcas = body.brands.map((b) => b.brand);

          ['Polo', 'H&M', 'Madame', 'Biba'].forEach((marca) => {
            expect(nomesMarcas).to.include(marca);
          });
        });
    });

    it('não deve permitir o método POST', () => {
      cy.request({
        method: 'POST',
        url: 'https://automationexercise.com/api/brandsList',
        failOnStatusCode: false
      }).then((response) => {
        const body = typeof response.body === 'string' ? JSON.parse(response.body) : response.body;
        expect(response.status).to.eq(200);
        expect(body.responseCode).to.eq(405);
        expect(body.message).to.eq('This request method is not supported.');
      });
    });
  });

  describe('Testes de Integração e Performance', () => {
    it('deve verificar o tempo de resposta das APIs', () => {
      cy.request('GET', 'https://automationexercise.com/api/productsList').then((response) => {
        expect(response.status).to.eq(200);
        expect(response.duration).to.be.lessThan(5000);
        cy.log(`API de Produtos respondeu em ${response.duration}ms`);
      });

      cy.request('GET', 'https://automationexercise.com/api/brandsList').then((response) => {
        expect(response.status).to.eq(200);
        expect(response.duration).to.be.lessThan(5000);
        cy.log(`API de Marcas respondeu em ${response.duration}ms`);
      });
    });

    it('deve verificar consistência entre produtos e marcas', () => {
      let dadosMarcas, dadosProdutos;

      cy.request('GET', 'https://automationexercise.com/api/brandsList')
        .then((response) => {
          dadosMarcas = typeof response.body === 'string' ? JSON.parse(response.body) : response.body;
          return cy.request('GET', 'https://automationexercise.com/api/productsList');
        })
        .then((response) => {
          dadosProdutos = typeof response.body === 'string' ? JSON.parse(response.body) : response.body;

          const marcas = dadosMarcas.brands.map((m) => m.brand);
          const marcasProdutos = [...new Set(dadosProdutos.products.map((p) => p.brand))];

          const comuns = marcasProdutos.filter((marca) => marcas.includes(marca));
          expect(comuns.length).to.be.greaterThan(0, 'Algumas marcas de produtos devem existir na lista de marcas');

          cy.log(`Encontradas ${comuns.length} marcas em comum entre produtos e marcas.`);
        });
    });
  });

  describe('Tratamento de Erros', () => {
    it('deve lidar corretamente com endpoints inválidos', () => {
      cy.request({
        method: 'GET',
        url: 'https://automationexercise.com/api/endpointInvalido',
        failOnStatusCode: false
      }).then((response) => {
        expect([404, 405, 500]).to.include(response.status);
      });
    });
  });
});