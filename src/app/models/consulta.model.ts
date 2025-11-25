import { Paciente } from './paciente.model';
import { Dentista } from './dentista.model';

export interface Consulta {
  id: string;
  paciente: Paciente;
  dentista: Dentista;
  dataHora: string;
}

export interface AgendamentoRequest {
  pacienteId: string;
  dentistaId: string;
  dataHora: string;
}
