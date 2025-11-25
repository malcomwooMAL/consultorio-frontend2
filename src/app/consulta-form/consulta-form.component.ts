import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ConsultaService } from '../services/consulta.service';
import { PacienteService } from '../services/paciente.service';
import { DentistaService } from '../services/dentista.service';
import { Paciente } from '../models/paciente.model';
import { Dentista } from '../models/dentista.model';
import { AgendamentoRequest } from '../models/consulta.model';

@Component({
  selector: 'app-consulta-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="container mt-4">
      <div class="card shadow">
        <div class="card-header bg-primary text-white">
          <h3 class="mb-0">Agendar Consulta</h3>
        </div>
        <div class="card-body">
          <form [formGroup]="form" (ngSubmit)="onSubmit()">

            <div class="mb-3">
              <label for="pacienteId" class="form-label">Paciente</label>
              <select
                id="pacienteId"
                class="form-select"
                formControlName="pacienteId"
                [ngClass]="{'is-invalid': form.get('pacienteId')?.invalid && form.get('pacienteId')?.touched}"
              >
                <option value="">Selecione um paciente...</option>
                <option *ngFor="let paciente of pacientes" [value]="paciente.id">{{ paciente.nome }}</option>
              </select>
              <div class="invalid-feedback">Selecione um paciente</div>
            </div>

            <div class="mb-3">
              <label for="dentistaId" class="form-label">Dentista</label>
              <select
                id="dentistaId"
                class="form-select"
                formControlName="dentistaId"
                [ngClass]="{'is-invalid': form.get('dentistaId')?.invalid && form.get('dentistaId')?.touched}"
              >
                <option value="">Selecione um dentista...</option>
                <option *ngFor="let dentista of dentistas" [value]="dentista.id">{{ dentista.nome }}</option>
              </select>
              <div class="invalid-feedback">Selecione um dentista</div>
            </div>

            <div class="mb-3">
              <label for="dataHora" class="form-label">Data e Hora</label>
              <input
                type="datetime-local"
                id="dataHora"
                class="form-control"
                formControlName="dataHora"
                [ngClass]="{'is-invalid': form.get('dataHora')?.invalid && form.get('dataHora')?.touched}"
              >
              <div class="invalid-feedback">Data e hora são obrigatórias</div>
            </div>

            <div class="d-flex justify-content-end gap-2">
              <a routerLink="/consultas" class="btn btn-secondary">Cancelar</a>
              <button type="submit" class="btn btn-success" [disabled]="form.invalid">Agendar</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  `
})
export class ConsultaFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private consultaService = inject(ConsultaService);
  private pacienteService = inject(PacienteService);
  private dentistaService = inject(DentistaService);
  private router = inject(Router);

  form = this.fb.group({
    pacienteId: ['', Validators.required],
    dentistaId: ['', Validators.required],
    dataHora: ['', Validators.required]
  });

  pacientes: Paciente[] = [];
  dentistas: Dentista[] = [];

  ngOnInit() {
    this.pacienteService.listarTodos().subscribe(data => this.pacientes = data);
    this.dentistaService.listar().subscribe(data => this.dentistas = data);
  }

  onSubmit() {
    if (this.form.valid) {
      // Formata a data para ISO string, mas mantendo o formato local necessário se o backend esperar offset ou UTC.
      // O input datetime-local retorna algo como "YYYY-MM-DDTHH:mm".
      // Vamos garantir que seja enviado como string simples que o Java LocalDateTime aceite (geralmente ISO-8601 sem Z no final se for LocalDateTime puro, ou com se for Instant).
      // A especificação diz "ISO-8601 String". O valor do input já é próximo disso.

      const formValue = this.form.value;
      const request: AgendamentoRequest = {
        pacienteId: formValue.pacienteId!,
        dentistaId: formValue.dentistaId!,
        dataHora: formValue.dataHora! // O valor do input "datetime-local" já é "yyyy-MM-ddThh:mm", o que é um ISO-8601 válido para LocalDateTime.
      };

      this.consultaService.agendar(request).subscribe(() => {
        this.router.navigate(['/consultas']);
      });
    }
  }
}
