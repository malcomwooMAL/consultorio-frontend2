import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PacienteService } from '../services/paciente.service';
import { Paciente } from '../models/paciente.model';

@Component({
  selector: 'app-paciente-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="container mt-4">
      <div class="d-flex justify-content-between align-items-center mb-4">
        <h2>Pacientes</h2>
        <a routerLink="/pacientes/novo" class="btn btn-primary">Novo Paciente</a>
      </div>

      <table class="table table-striped table-hover shadow-sm">
        <thead class="table-dark">
          <tr>
            <th>Nome</th>
            <th>Email</th>
            <th>Telefone</th>
            <th style="width: 150px;">Ações</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let paciente of pacientes">
            <td>{{ paciente.nome }}</td>
            <td>{{ paciente.email }}</td>
            <td>{{ paciente.telefoneWhatsapp }}</td>
            <td>
              <a [routerLink]="['/pacientes', paciente.id]" class="btn btn-sm btn-warning me-2">Editar</a>
              <button (click)="excluir(paciente)" class="btn btn-sm btn-danger">Excluir</button>
            </td>
          </tr>
          <tr *ngIf="pacientes.length === 0">
            <td colspan="4" class="text-center">Nenhum paciente cadastrado.</td>
          </tr>
        </tbody>
      </table>
    </div>
  `
})
export class PacienteListComponent implements OnInit {
  private pacienteService = inject(PacienteService);
  pacientes: Paciente[] = [];

  ngOnInit() {
    this.carregarPacientes();
  }

  carregarPacientes() {
    this.pacienteService.listarTodos().subscribe(data => {
      this.pacientes = data;
    });
  }

  excluir(paciente: Paciente) {
    if (confirm(`Deseja realmente excluir o paciente ${paciente.nome}?`)) {
      this.pacienteService.deletar(paciente.id!).subscribe(() => {
        this.carregarPacientes();
      });
    }
  }
}
