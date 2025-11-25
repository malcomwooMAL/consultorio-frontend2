# Consultório Odontológico - Frontend

Interface de gestão de pacientes desenvolvida para um consultório odontológico. Este projeto compõe a camada de **Frontend**, consumindo uma API REST desenvolvida em Spring Boot (backend gerenciado em repositório separado).

O sistema permite o cadastro, listagem, edição e remoção de pacientes, proporcionando uma interface amigável e responsiva para a administração do consultório.

## 🚀 Tecnologias Utilizadas

O projeto foi desenvolvido utilizando as seguintes tecnologias e bibliotecas:

- **[Angular 19](https://angular.io/)**: Framework principal para construção da interface.
- **[TypeScript](https://www.typescriptlang.org/)**: Superset do JavaScript para tipagem estática.
- **[RxJS](https://rxjs.dev/)**: Biblioteca para programação reativa.
- **[Angular CLI](https://angular.io/cli)**: Ferramenta de linha de comando para gerenciamento do projeto.
- **HTML5 & CSS3**: Estruturação e estilização da interface.

## 📋 Pré-requisitos

Antes de começar, certifique-se de ter instalado em sua máquina:

- **[Node.js](https://nodejs.org/)** (Recomendado v18 ou superior)
- **[NPM](https://www.npmjs.com/)** (Geralmente instalado junto com o Node.js)
- **Backend API**: A API Spring Boot deve estar em execução para que o frontend consiga buscar e persistir os dados.

## 🔧 Instalação

Siga os passos abaixo para configurar o ambiente de desenvolvimento:

1. **Clone o repositório:**
   ```bash
   git clone <URL_DO_REPOSITORIO>
   cd consultorio-frontend
   ```

2. **Instale as dependências:**
   ```bash
   npm install
   ```

## ▶️ Como Rodar a Aplicação

Para iniciar o servidor de desenvolvimento:

1. **Execute o comando:**
   ```bash
   ng serve
   ```
   Ou, alternativamente:
   ```bash
   npm start
   ```

2. **Acesse no navegador:**
   Abra o navegador e acesse `http://localhost:4200/`. A aplicação recarregará automaticamente se você alterar qualquer arquivo de origem.

## 🏗️ Estrutura do Projeto

A estrutura principal do código fonte em `src/app` está organizada da seguinte forma:

```
src/app/
├── models/             # Definição das interfaces e modelos de dados (ex: Paciente)
├── services/           # Serviços para comunicação com a API Backend (ex: PacienteService)
├── paciente-form/      # Componente de formulário para cadastro e edição de pacientes
├── app.component.*     # Componente raiz e layout principal da aplicação
├── app.routes.ts       # Configuração das rotas da aplicação
└── app.config.ts       # Configurações globais do Angular (ex: Providers)
```

## 📄 Licença

Este projeto é destinado a fins de estudo e desenvolvimento.

## 👥 Autores

Desenvolvido como parte do projeto de gestão de consultório odontológico.
