import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Paciente } from './models/paciente.model';
import { PacienteService } from './services/paciente.service';
import { PacienteFormComponent } from './paciente-form/paciente-form.component';

@Component({
  selector: 'app-root',
  standalone: true,
  // VERIFICAÇÃO CRÍTICA: Certifique-se de que PacienteFormComponent está importado aqui.
  imports: [CommonModule, PacienteFormComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  pacientes: Paciente[] = [];
  pacienteSelecionado: Paciente | null = null;

  constructor(private pacienteService: PacienteService) {}

  ngOnInit(): void {
    this.carregarPacientes();
  }

  carregarPacientes(): void {
    this.pacienteService.listarTodos().subscribe(dados => {
      this.pacientes = dados;
    });
  }

  salvarPaciente(paciente: Paciente): void {
    if (paciente.id) {
      this.pacienteService.atualizar(paciente.id, paciente).subscribe(() => {
        this.resetarEstado();
      });
    } else {
      // Remove o ID nulo antes de enviar para o backend
      const { id, ...pacienteSemId } = paciente;
      this.pacienteService.cadastrar(pacienteSemId as Omit<Paciente, 'id'>).subscribe(() => {
        this.resetarEstado();
      });
    }
  }

  editarPaciente(paciente: Paciente): void {
    // Cria uma cópia para evitar a mutação direta do objeto na lista
    this.pacienteSelecionado = { ...paciente };
  }

  deletarPaciente(id: string): void {
    if (confirm('Tem certeza que deseja excluir este paciente?')) {
      this.pacienteService.deletar(id).subscribe(() => {
        this.carregarPacientes();
      });
    }
  }

  private resetarEstado(): void {
    this.pacienteSelecionado = null;
    this.carregarPacientes();
  }
}

