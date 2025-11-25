# Changelog do Projeto - Consultório Odontológico

Este documento registra as principais alterações e marcos no desenvolvimento do projeto de gestão de pacientes.

## Backend - API de Pacientes (Spring Boot)

### 08/09/2025
- **CHORE**: Inicialização do projeto base utilizando o Spring Initializr, com as dependências Spring Web, Data JPA, PostgreSQL Driver e DevTools.
- **CHORE**: Configuração da conexão com o banco de dados PostgreSQL no arquivo application.properties.
- **FIX**: Ajuste na configuração de autenticação do PostgreSQL (pg_hba.conf) para permitir conexão via senha (scram-sha-256), resolvendo falhas de autenticação em ambiente Linux.
- **FEAT**: Estruturação da camada de dados para a entidade Paciente, definindo a classe com seus atributos, utilizando UUID como chave primária e criando a interface PacienteRepository com JpaRepository.
- **FEAT**: Implementação da camada de serviço (PacienteService) para encapsular a lógica de negócio das operações de CRUD.
- **FEAT**: Exposição dos endpoints REST na camada de controle (PacienteController), mapeando as operações CRUD para os verbos HTTP (GET, POST, PUT, DELETE).
- **TEST**: Validação completa da API REST de Pacientes via Insomnia. Todos os endpoints foram testados e confirmados como operacionais.

### 09/09/2025
- **FIX**: Configuração do Cross-Origin Resource Sharing (CORS) no PacienteController para permitir requisições do frontend (http://localhost:4200), solucionando o bloqueio de comunicação entre as aplicações.

## Frontend - Interface de Gestão (Angular)

### 09/09/2025
- **CHORE**: Criação da estrutura inicial do projeto frontend com o Angular CLI, utilizando a arquitetura de componentes standalone.
- **CHORE**: Limpeza do app.component padrão e aplicação de uma estrutura de layout e estilos CSS globais.
- **FEAT**: Definição do modelo de dados Paciente no frontend (paciente.model.ts) para garantir a tipagem forte e a consistência com a API.
- **FEAT**: Implementação do PacienteService para encapsular a comunicação com a API backend, utilizando o HttpClientModule para realizar as requisições HTTP.
- **FEAT**: Desenvolvimento da funcionalidade de listagem de pacientes, conectando o app.component ao PacienteService para buscar e exibir os dados em uma tabela.
- **FEAT**: Criação de um componente reutilizável (paciente-form) para o formulário de cadastro e edição, utilizando ReactiveFormsModule para validação e gerenciamento dos dados.
- **FIX**: Correção de erros de compilação relacionados à importação do PacienteFormComponent no app.component, ajustando o caminho de importação e garantindo a correta integração entre os componentes.

### 24/02/2025
- **FEAT**: Implementação do módulo de **Autenticação**:
    - Serviço de Login e Logout com armazenamento de token JWT.
    - Interceptor HTTP para anexar token Bearer e tratar erros 401/403.
    - Guarda de Rotas (AuthGuard) para proteger acesso às páginas internas.
- **FEAT**: Desenvolvimento do módulo de **Dentistas**:
    - CRUD completo (Listagem, Cadastro, Edição, Exclusão) conectado à API.
- **FEAT**: Desenvolvimento do módulo de **Consultas**:
    - Tela de agendamento com seleção de paciente e dentista.
    - Listagem de consultas agendadas.
- **REFACTOR**: Reformulação da navegação do sistema:
    - Implementação de roteamento (Angular Router) para todas as telas.
    - Criação de Navbar responsiva com Bootstrap, visível apenas para usuários logados.
- **FIX**: Atualização do modelo de Paciente para alinhar com o DTO do backend (renomeação de `telefone` para `telefoneWhatsapp` e inclusão de campos opcionais).
