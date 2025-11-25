import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { DentistaService } from '../services/dentista.service';
import { Dentista } from '../models/dentista.model';

@Component({
  selector: 'app-dentista-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="container mt-4">
      <div class="card shadow">
        <div class="card-header bg-primary text-white">
          <h3 class="mb-0">{{ isEditMode ? 'Editar' : 'Novo' }} Dentista</h3>
        </div>
        <div class="card-body">
          <form [formGroup]="form" (ngSubmit)="onSubmit()">
            <div class="mb-3">
              <label for="nome" class="form-label">Nome</label>
              <input
                type="text"
                id="nome"
                class="form-control"
                formControlName="nome"
                [ngClass]="{'is-invalid': form.get('nome')?.invalid && form.get('nome')?.touched}"
              >
              <div class="invalid-feedback">Nome é obrigatório</div>
            </div>

            <div class="mb-3">
              <label for="especialidade" class="form-label">Especialidade</label>
              <input
                type="text"
                id="especialidade"
                class="form-control"
                formControlName="especialidade"
                [ngClass]="{'is-invalid': form.get('especialidade')?.invalid && form.get('especialidade')?.touched}"
              >
              <div class="invalid-feedback">Especialidade é obrigatória</div>
            </div>

            <div class="d-flex justify-content-end gap-2">
              <a routerLink="/dentistas" class="btn btn-secondary">Cancelar</a>
              <button type="submit" class="btn btn-success" [disabled]="form.invalid">Salvar</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  `
})
export class DentistaFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private dentistaService = inject(DentistaService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  form = this.fb.group({
    id: [''],
    nome: ['', Validators.required],
    especialidade: ['', Validators.required]
  });

  isEditMode = false;

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      this.dentistaService.buscarPorId(id).subscribe(dentista => {
        this.form.patchValue(dentista);
      });
    }
  }

  onSubmit() {
    if (this.form.valid) {
      const dentista = this.form.value as Dentista;
      this.dentistaService.salvar(dentista).subscribe(() => {
        this.router.navigate(['/dentistas']);
      });
    }
  }
}
