import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { DentistaService } from '../services/dentista.service';
import { Dentista } from '../models/dentista.model';

@Component({
  selector: 'app-dentista-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="container mt-4">
      <div class="d-flex justify-content-between align-items-center mb-4">
        <h2>Dentistas</h2>
        <a routerLink="/dentistas/novo" class="btn btn-primary">Novo Dentista</a>
      </div>

      <table class="table table-striped table-hover shadow-sm">
        <thead class="table-dark">
          <tr>
            <th>Nome</th>
            <th>Especialidade</th>
            <th style="width: 150px;">Ações</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let dentista of dentistas">
            <td>{{ dentista.nome }}</td>
            <td>{{ dentista.especialidade }}</td>
            <td>
              <a [routerLink]="['/dentistas', dentista.id]" class="btn btn-sm btn-warning me-2">Editar</a>
              <button (click)="excluir(dentista)" class="btn btn-sm btn-danger">Excluir</button>
            </td>
          </tr>
          <tr *ngIf="dentistas.length === 0">
            <td colspan="3" class="text-center">Nenhum dentista cadastrado.</td>
          </tr>
        </tbody>
      </table>
    </div>
  `
})
export class DentistaListComponent implements OnInit {
  private dentistaService = inject(DentistaService);
  dentistas: Dentista[] = [];

  ngOnInit() {
    this.carregarDentistas();
  }

  carregarDentistas() {
    this.dentistaService.listar().subscribe(data => {
      this.dentistas = data;
    });
  }

  excluir(dentista: Dentista) {
    if (confirm(`Deseja realmente excluir o dentista ${dentista.nome}?`)) {
      this.dentistaService.excluir(dentista.id!).subscribe(() => {
        this.carregarDentistas();
      });
    }
  }
}
