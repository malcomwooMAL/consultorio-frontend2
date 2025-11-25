# Consultório Odontológico - Frontend

Interface de gestão de pacientes desenvolvida para um consultório odontológico. Este projeto compõe a camada de **Frontend**, consumindo uma API REST desenvolvida em Spring Boot (backend gerenciado em repositório separado).

O sistema conta com controle de acesso (Autenticação JWT) e permite o gerenciamento completo de **Pacientes**, **Dentistas** e **Agendamento de Consultas**.

## 🚀 Tecnologias Utilizadas

O projeto foi desenvolvido utilizando as seguintes tecnologias e bibliotecas:

- **[Angular 19](https://angular.io/)**: Framework principal para construção da interface.
- **[TypeScript](https://www.typescriptlang.org/)**: Superset do JavaScript para tipagem estática.
- **[RxJS](https://rxjs.dev/)**: Biblioteca para programação reativa.
- **[Bootstrap 5](https://getbootstrap.com/)**: Framework CSS para estilização e responsividade (via CDN).
- **[Angular CLI](https://angular.io/cli)**: Ferramenta de linha de comando para gerenciamento do projeto.
- **HTML5 & CSS3**: Estruturação e estilização da interface.

## ✨ Funcionalidades

- **Segurança**:
  - Login com autenticação JWT.
  - Proteção de rotas (Guards).
  - Interceptação automática de requisições para anexar token.
- **Gestão de Pacientes**: Cadastro completo, listagem, edição e exclusão.
- **Gestão de Dentistas**: Cadastro, listagem e edição de profissionais.
- **Agendamento de Consultas**: Marcação de consultas vinculando pacientes e dentistas, com visualização de agenda.

## 📋 Pré-requisitos

Antes de começar, certifique-se de ter instalado em sua máquina:

- **[Node.js](https://nodejs.org/)** (Recomendado v18 ou superior)
- **[NPM](https://www.npmjs.com/)** (Geralmente instalado junto com o Node.js)
- **Backend API**: Os serviços de Autenticação (Porta 9000) e API de Recursos (Porta 8080) devem estar em execução.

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
   Abra o navegador e acesse `http://localhost:4200/`. A aplicação redirecionará automaticamente para a tela de login caso não esteja autenticado.

## 🏗️ Estrutura do Projeto

A estrutura principal do código fonte em `src/app` está organizada da seguinte forma:

```
src/app/
├── guards/             # Guardas de rota (AuthGuard)
├── interceptors/       # Interceptadores HTTP (AuthInterceptor)
├── models/             # Interfaces TypeScript (Auth, Paciente, Dentista, Consulta)
├── services/           # Serviços de comunicação com API (Auth, Paciente, Dentista, Consulta)
├── login/              # Componente de Login
├── paciente-list/      # Listagem de pacientes
├── paciente-form/      # Formulário de pacientes
├── dentista-list/      # Listagem de dentistas
├── dentista-form/      # Formulário de dentistas
├── consulta-list/      # Listagem de consultas
├── consulta-form/      # Formulário de agendamento
├── app.component.*     # Componente raiz (Layout e Navbar)
├── app.routes.ts       # Configuração de rotas
└── app.config.ts       # Configuração global (Providers)
```

## 📄 Licença

Este projeto é destinado a fins de estudo e desenvolvimento.

## 👥 Autores

Desenvolvido como parte do projeto de gestão de consultório odontológico.
