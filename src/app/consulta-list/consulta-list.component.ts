import { Component, inject, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ConsultaService } from '../services/consulta.service';
import { Consulta } from '../models/consulta.model';

@Component({
  selector: 'app-consulta-list',
  standalone: true,
  imports: [CommonModule, RouterLink, DatePipe],
  template: `
    <div class="container mt-4">
      <div class="d-flex justify-content-between align-items-center mb-4">
        <h2>Consultas</h2>
        <a routerLink="/consultas/novo" class="btn btn-primary">Nova Consulta</a>
      </div>

      <table class="table table-striped table-hover shadow-sm">
        <thead class="table-dark">
          <tr>
            <th>Data/Hora</th>
            <th>Paciente</th>
            <th>Dentista</th>
            <th style="width: 100px;">Ações</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let consulta of consultas">
            <td>{{ consulta.dataHora | date:'dd/MM/yyyy HH:mm' }}</td>
            <td>{{ consulta.paciente.nome }}</td>
            <td>{{ consulta.dentista.nome }}</td>
            <td>
              <button (click)="cancelar(consulta)" class="btn btn-sm btn-danger">Cancelar</button>
            </td>
          </tr>
          <tr *ngIf="consultas.length === 0">
            <td colspan="4" class="text-center">Nenhuma consulta agendada.</td>
          </tr>
        </tbody>
      </table>
    </div>
  `
})
export class ConsultaListComponent implements OnInit {
  private consultaService = inject(ConsultaService);
  consultas: Consulta[] = [];

  ngOnInit() {
    this.carregarConsultas();
  }

  carregarConsultas() {
    this.consultaService.listar().subscribe(data => {
      this.consultas = data;
    });
  }

  cancelar(consulta: Consulta) {
    if (confirm('Deseja realmente cancelar esta consulta?')) {
      this.consultaService.cancelar(consulta.id).subscribe(() => {
        this.carregarConsultas();
      });
    }
  }
}
