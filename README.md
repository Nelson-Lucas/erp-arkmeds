# 🏢 ArkMeds ERP – Cadastro e Consulta de Empresas

## 📝 Descrição do Sistema

Este sistema ERP foi desenvolvido com foco na **consulta e cadastro de empresas**, oferecendo uma interface intuitiva e eficiente para gestão empresarial.

A aplicação permite:

- 🔍 **Pesquisar empresas por CNPJ**, com acesso direto à razão social, nome fantasia, localização (estado e município) e rendimento estimado.
- 🏢 **Cadastrar novas empresas** por meio de um formulário completo, com validação de dados e persistência local.
- 🔗 **Integração com serviços externos**, como a API da Receita Federal e o ViaCEP, permitindo que o usuário utilize o CNPJ para buscar automaticamente os dados da empresa e o CEP para preencher os campos de endereço com precisão.

Essa abordagem proporciona agilidade no preenchimento, evita erros manuais e melhora a experiência do usuário no processo de registro e consulta de empresas.

---

## 🛠️ Tecnologias Utilizadas

O projeto foi desenvolvido com um conjunto moderno de tecnologias que garantem performance, escalabilidade e uma excelente experiência de desenvolvimento:

| Tecnologia           | Descrição                                                                 |
|----------------------|---------------------------------------------------------------------------|
| **React**            | Biblioteca principal para construção da interface web                     |
| **TypeScript**       | Superset do JavaScript que adiciona tipagem estática e segurança ao código|
| **Vite**             | Bundler moderno e rápido para desenvolvimento com React                   |
| **Material-UI**      | Biblioteca de componentes visuais com design responsivo e acessível       |
| **React Router DOM** | Gerenciamento de rotas e navegação entre páginas                          |
| **React Query**      | Gerenciamento de estado assíncrono e cache de requisições HTTP            |
| **Axios**            | Cliente HTTP para comunicação com APIs                                    |
| **React Input Mask** | Máscaras de entrada para campos como CNPJ e CEP                           |
| **Node.js**          | Ambiente de execução JavaScript no backend                                |
| **Express**          | Framework leve para criação de APIs REST no servidor                      |
| **Cypress**          | Ferramenta de testes end-to-end para validação da interface e fluxo       |

---

## ⚙️ Inicialização do Projeto

Para executar o sistema completo, é necessário iniciar os três ambientes: **frontend**, **backend** e **ambiente de testes**.

### 🖥️ Frontend

```bash
# Acesse a pasta raiz do projeto
npm run dev

O frontend será iniciado utilizando Vite e estará disponível em `http://localhost:5173` (ou na porta configurada).

### 🗄️ Backend

```bash
node server.cjs

O backend será responsável por fornecer os dados da API utilizados pelo frontend.

### Testes Automatizados(Cypress)

```bash
npx cypress open

A interface do Cypress será exibida, permitindo a execução dos testes end-to-end disponíveis no projeto.

📄 Informações do Projeto
Autor: Nelson Lucas

Prazo de entrega original: 04/11

Status: Entrega adiada devido a instabilidades na API externa

⚠️ Observação importante
Os dados de rendimento exibidos nos três primeiros cards foram simulados (mockados) temporariamente. Isso ocorreu porque a API de rendimento está indisponível no momento, devido a restrições de CORS.

Os demais cards não possuem dados simulados e podem exibir o rendimento como “não disponível” até que a integração com a API seja restabelecida.
