🚀 Automação de API com Cypress - Automação API
Autora: Susilene Nunes
Este projeto demonstra testes de automação de API de nível empresarial para o site Automação API usando Cypress com as melhores práticas modernas, incluindo padrão de design Page Object Model, relatórios de teste abrangentes e integração CI/CD.

🎯 Visão Geral
Este repositório contém testes de automação de API prontos para produção que validam as APIs do Automação APIusando Cypress. A implementação segue padrões do setor com arquitetura limpa, componentes reutilizáveis, cobertura de teste abrangente e relatórios de teste HTML profissionais.

🔗 APIs Testadas
API	Endpoint	Método	Descrição
API 1	/api/productsList	GET	Obter Lista de Todos os Produtos
API 3	/api/brandsList	GET	Obter Lista de Todas as Marcas
✨ Características Principais
🏗️ Page Object Model (POM) - Separação limpa da lógica de teste e interações com API

📊 Relatórios de Teste HTML - Relatórios Mochawesome interativos com gráficos e métricas

🛠️ Funções Utilitárias - Métodos de validação e auxiliares reutilizáveis

🎨 Comandos Personalizados - Funcionalidade Cypress aprimorada para testes de API

✅ Testes Abrangentes - Validação de resposta, teste de performance, tratamento de erros

🔄 Testes de Integração - Validação de consistência de dados entre APIs

📝 Gerenciamento de Dados de Teste - Geração e gerenciamento centralizado de dados de teste

🚀 Testes de Performance - Validação e otimização do tempo de resposta

🛡️ Tratamento de Erros - Testes abrangentes de cenários de erro

📋 Pronto para CI/CD - Fluxo do GitHub Actions incluído

🎯 Taxa de Sucesso 100% - Todos os 8 testes passando consistentemente

🏛️ Arquitetura do Projeto
text
cypress/
├── e2e/
│   └── API-AutomationExerice/
│       ├── simple-api-tests.cy.js          ✅ Testes principais funcionando (8/8 passando)
│       ├── products-api.cy.js              📦 Testes da API de produtos com POM
│       ├── brands-api.cy.js                🏷️ Testes da API de marcas com POM
│       └── complete-api-suite.cy.js        🔄 Testes de integração
├── support/
│   ├── commands.js                         🛠️ Comandos personalizados do Cypress
│   ├── e2e.js                             ⚙️ Configuração global de teste
│   ├── pages/
│   │   └── AutomationExerciseAPI.js       📄 Page Object Model
│   └── utils/
│       ├── APIUtils.js                    🔧 Funções utilitárias de API
│       └── TestDataFactory.js            🏭 Gerador de dados de teste
├── reports/                               📊 Relatórios de teste (gerados automaticamente)
│   ├── html/
│   │   └── merged-report.html             🎯 Relatório HTML interativo
│   └── *.json                            📄 Dados brutos de teste
docs/
├── REPORTING.md                           📋 Guia de relatórios
└── TEST_REPORT.md                         📊 Resultados mais recentes de teste
🚀 Início Rápido
Pré-requisitos
Node.js (v14 ou superior)

npm ou yarn

Instalação
Clone o repositório:

bash
git clone https://github.com/adityadwic/Cypress-API-Automation.git
cd Cypress-API-Automation
Instale as dependências:

bash
npm install
🧪 Executando os Testes
Execução Rápida de Testes
bash
# 🎯 Gerar testes com relatórios HTML (RECOMENDADO)
npm run test:report

# Executar todos os testes
npm test

# Executar testes principais funcionando
npm run test:simple

# Executar testes de API específicos
npm run test:products      # Apenas API de produtos
npm run test:brands        # Apenas API de marcas
npm run test:complete      # Suíte completa de testes
npm run test:all          # Todos os testes de API

# Executar testes em modos diferentes
npm run test:headed       # Modo headed
npm run test:chrome       # Navegador Chrome
npm run test:firefox      # Navegador Firefox
📊 Relatórios de Teste
bash
# Gerar e visualizar relatórios HTML
npm run test:report       # Executar testes + gerar relatório
npm run generate:report   # Gerar relatório a partir de dados existentes
npm run report:open       # Abrir relatório HTML no navegador
npm run clean:reports     # Limpar relatórios antigos
Modo Interativo do Cypress
bash
# Abrir Cypress Test Runner
npm run test:open
📊 Resultados dos Testes e Relatórios
🎯 Status Atual dos Testes
✅ 8/8 Testes Passando (Taxa de Sucesso 100%)

Suíte de Testes	Status	Duração	Cobertura
API de Produtos	✅ 3/3	~1.2s	GET, Tratamento de Erros
API de Marcas	✅ 3/3	~1.1s	GET, Validação, Tratamento de Erros
Performance	✅ 1/1	~0.7s	Tempo de Resposta < 5s
Integração	✅ 1/1	~0.8s	Consistência entre APIs
📈 Relatórios de Teste HTML
O projeto gera relatórios HTML interativos usando Mochawesome:

Características:

📊 Gráficos e diagramas visuais

🎯 Estatísticas de Passar/Falhar

⏱️ Métricas de performance

🔍 Resultados detalhados de teste

💻 Visualização amigável no navegador

Localização do Relatório: cypress/reports/html/merged-report.html

Acesso Rápido:

bash
npm run test:report    # Gerar novo relatório
npm run report:open    # Visualizar relatório mais recente
📋 Detalhes da Cobertura de Testes
✅ Testes Bem-sucedidos:

API de Produtos - Validação de requisição GET

API de Produtos - Tratamento de erro do método POST

API de Marcas - Validação de requisição GET

API de Marcas - Verificação de marcas esperadas

API de Marcas - Tratamento de erro do método POST

Teste de performance para ambas as APIs

Consistência de dados entre APIs

Tratamento de erros para endpoints inválidos

🏗️ Implementação do Page Object Model
Page Object da API (AutomationExerciseAPI.js)
javascript
import AutomationExerciseAPI from '../../support/pages/AutomationExerciseAPI.js';

const apiPage = new AutomationExerciseAPI();

// Obter todos os produtos
apiPage.getAllProducts().then((response) => {
  // Lógica de teste aqui
});

// Obter todas as marcas
apiPage.getAllBrands().then((response) => {
  // Lógica de teste aqui
});
Funções Utilitárias (APIUtils.js)
javascript
import APIUtils from '../../support/utils/APIUtils.js';

// Validar código de status
APIUtils.validateStatusCode(response, 200);

// Validar estrutura da resposta
APIUtils.validateProductsListStructure(response);

// Log de detalhes da resposta
APIUtils.logResponseDetails(response, 'Nome do Teste');
Comandos Personalizados
javascript
// Requisição de API aprimorada com logging
cy.apiRequest('GET', 'https://automationexercise.com/api/productsList');

// Validar resposta da API
cy.validateApiResponse(response, 200);

// Chamadas de API específicas do Automação API
cy.automationExerciseApi('/productsList');
🎯 Cobertura de Testes
Validação de API
✅ Requisições HTTP bem-sucedidas (GET)

✅ Validação de métodos HTTP (POST, PUT, DELETE não permitidos)

✅ Validação da estrutura da resposta

✅ Validação de tipos de dados

✅ Validação do código de resposta

Testes de Performance
✅ Validação do tempo de resposta (< 5 segundos)

✅ Manipulação de requisições concorrentes

✅ Capacidades de teste de carga

Tratamento de Erros
✅ Métodos HTTP inválidos

✅ Endpoints inválidos

✅ Requisições malformadas

✅ Cenários de erro de rede

Testes de Integração
✅ Consistência de dados entre APIs

✅ Validação de relação Marca-Produto

✅ Verificações de integridade de dados

🛠️ Configuração
Scripts do Package (package.json)
json
{
  "scripts": {
    "test": "cypress run",
    "test:open": "cypress open",
    "test:simple": "cypress run --spec 'cypress/e2e/API-AutomationExerice/simple-api-tests.cy.js'",
    "test:products": "cypress run --spec 'cypress/e2e/API-AutomationExerice/products-api.cy.js'",
    "test:brands": "cypress run --spec 'cypress/e2e/API-AutomationExerice/brands-api.cy.js'",
    "test:complete": "cypress run --spec 'cypress/e2e/API-AutomationExerice/complete-api-suite.cy.js'",
    "test:all": "cypress run --spec 'cypress/e2e/API-AutomationExerice/*.cy.js'",
    "test:headed": "cypress run --headed",
    "test:chrome": "cypress run --browser chrome",
    "test:firefox": "cypress run --browser firefox",
    "test:report": "npm run test:simple && npm run generate:report",
    "generate:report": "mochawesome-merge cypress/reports/*.json > cypress/reports/merged-report.json && marge cypress/reports/merged-report.json --reportDir cypress/reports/html",
    "clean:reports": "rm -rf cypress/reports",
    "report:open": "open cypress/reports/html/merged-report.html"
  }
}
Configuração do Cypress (cypress.config.js)
javascript
module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://automationexercise.com',
    requestTimeout: 10000,
    responseTimeout: 10000,
    retries: { runMode: 2, openMode: 1 },
    env: { apiBaseUrl: 'https://automationexercise.com/api' }
  },
  reporter: 'mochawesome',
  reporterOptions: {
    reportDir: 'cypress/reports',
    overwrite: false,
    html: true,
    json: true,
    timestamp: 'mmddyyyy_HHMMss'
  }
});
📈 Integração CI/CD
Este projeto está pronto para produção para integração CI/CD com relatórios de teste automatizados.

Fluxo do GitHub Actions (.github/workflows/api-tests.yml)
yaml
name: 🚀 Testes de Automação de API
on: 
  push:
    branches: [ master, main ]
  pull_request:
    branches: [ master, main ]
  schedule:
    - cron: '0 6 * * *'  # Diariamente às 6 AM

jobs:
  test:
    runs-on: ubuntu-latest
    strategy:
      matrix:
        node-version: [18.x, 20.x]
    
    steps:
      - name: 📥 Checkout do Repositório
        uses: actions/checkout@v4
        
      - name: 🔧 Configurar Node.js ${{ matrix.node-version }}
        uses: actions/setup-node@v4
        with:
          node-version: ${{ matrix.node-version }}
          
      - name: 📦 Instalar Dependências
        run: npm ci
        
      - name: 🧪 Executar Testes de API
        run: npm run test:report
        
      - name: 📊 Fazer Upload dos Relatórios de Teste
        uses: actions/upload-artifact@v3
        if: always()
        with:
          name: test-reports-node-${{ matrix.node-version }}
          path: cypress/reports/html/
          retention-days: 30
          
      - name: 📈 Publicar Resumo dos Testes
        if: always()
        run: |
          echo "## 🧪 Resumo dos Resultados dos Testes" >> $GITHUB_STEP_SUMMARY
          echo "- **Versão do Node:** ${{ matrix.node-version }}" >> $GITHUB_STEP_SUMMARY
          echo "- **Status dos Testes:** $(if [ $? -eq 0 ]; then echo '✅ PASSOU'; else echo '❌ FALHOU'; fi)" >> $GITHUB_STEP_SUMMARY
Teste Local CI/CD
bash
# Simular ambiente CI
npm ci                    # Instalação limpa
npm run clean:reports     # Limpar relatórios anteriores
npm run test:report       # Gerar relatórios novos
npm run report:open       # Visualizar resultados
📚 Documentação
📄 TEST_REPORT.md - Resultados de teste abrangentes e análise

📊 REPORTING.md - Guia completo dos recursos de relatórios de teste

🏗️ cypress/support/ - Documentação do Page Object Model e utilitários

📋 cypress/reports/html/ - Relatórios de teste HTML interativos

🛠️ Stack Tecnológica
Componente	Tecnologia	Versão
Framework de Teste	Cypress	13.3.1
Runtime	Node.js	18.20.5+
Relatórios	Mochawesome	7.1.3
Arquitetura	Page Object Model	Customizado
CI/CD	GitHub Actions	Latest
🤝 Contribuindo
Fluxo de Desenvolvimento
Faça um fork do repositório

# Crie um branch de feature

bash
git checkout -b feature/feature-incrivel
Faça suas alterações

# Execute testes e gere relatórios

bash
npm run test:report
Commit suas alterações

bash
git commit -m 'Adiciona uma feature incrível'
Push para o branch

bash
git push origin feature/feature-incrivel
Abra um Pull Request

# Padrões de Código
✅ Seguir padrão Page Object Model

✅ Adicionar cobertura de teste abrangente

✅ Incluir tratamento de erro adequado

✅ Atualizar documentação

✅ Garantir que todos os testes passem

👩‍💻 Autora
Susilene Nunes

🐙 GitHub: @susilenentunes

📁 Repositório: Cypress-API-Automation

🌐 Website: automationexercise.com

🔗 Links Úteis
📖 Documentação do Cypress

🎯 Website Automação API

🌐 Guia de Teste de API com Cypress

📊 Documentação do Mochawesome

🏗️ Melhores Práticas do Page Object Model

📊 Status do Projeto

# Métrica	Status
Testes	✅ 8/8 Passando (100%)
Cobertura	✅ Ambas as APIs Cobertas
Performance	✅ Tempo de Resposta < 5s
Relatórios	✅ HTML + Markdown
CI/CD	✅ GitHub Actions Pronto
Documentação	✅ Completa
🚀 Comandos de Início Rápido
bash
# Clonar e configurar
git clone https://github.com/adityadwic/Cypress-API-Automation.git
cd Cypress-API-Automation
npm install

# Executar testes com relatórios
npm run test:report

# Abrir relatório HTML
npm run report:open

# Visualizar na UI do Cypress
npm run test:open
⭐ Dê uma estrela neste repositório se achou útil!
🐛 Encontrou um problema? Crie uma issue
💡 Tem sugestões? Inicie uma discussão

