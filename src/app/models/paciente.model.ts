/**
 * @file paciente.model.ts
 * @description Define a estrutura de dados (a "forma") de um objeto Paciente,
 * espelhando a entidade do backend. Usar uma interface garante a tipagem forte
 * em toda a aplicação, ajudando a prevenir erros.
 */
export interface Paciente {
  id: string; // UUID é tratado como string no frontend
  nome: string;
  cpf: string;
  email: string;
  telefoneWhatsapp: string;
  dataNascimento: string; // O tipo 'date' do HTML é tratado como string

  // Campos opcionais retornados pelo backend
  dataUltimaConsulta?: string;
  ultimoProcedimento?: string;
  dataUltimoContato?: string;
}
