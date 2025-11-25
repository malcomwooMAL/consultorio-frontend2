import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { PacienteService } from '../services/paciente.service';
import { Paciente } from '../models/paciente.model';

@Component({
  selector: 'app-paciente-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './paciente-form.component.html'
})
export class PacienteFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private pacienteService = inject(PacienteService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  pacienteForm: FormGroup;
  modoEdicao = false;

  constructor() {
    this.pacienteForm = this.fb.group({
      id: [null],
      nome: ['', Validators.required],
      cpf: ['', [Validators.required, Validators.pattern(/^\d{11}$/)]],
      email: ['', [Validators.required, Validators.email]],
      telefoneWhatsapp: ['', Validators.required],
      dataNascimento: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.modoEdicao = true;
      this.pacienteService.buscarPorId(id).subscribe(paciente => {
        this.pacienteForm.patchValue(paciente);
      });
    }
  }

  onSubmit(): void {
    if (this.pacienteForm.valid) {
      const paciente = this.pacienteForm.value as Paciente;

      if (this.modoEdicao) {
        this.pacienteService.atualizar(paciente.id!, paciente).subscribe(() => {
          this.router.navigate(['/pacientes']);
        });
      } else {
        // Remove ID null antes de enviar se for novo cadastro, caso o backend não goste,
        // mas aqui estamos tipando como Omit<Paciente, 'id'> no serviço, o que é bom.
        const { id, ...novoPaciente } = paciente;
        this.pacienteService.cadastrar(novoPaciente).subscribe(() => {
          this.router.navigate(['/pacientes']);
        });
      }
    }
  }

  cancelar(): void {
    this.router.navigate(['/pacientes']);
  }
}
