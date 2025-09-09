import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Paciente } from '../models/paciente.model';

@Component({
  selector: 'app-paciente-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './paciente-form.component.html',
  styleUrls: ['./paciente-form.component.css']
})
export class PacienteFormComponent implements OnChanges {
  @Input() pacienteParaEditar: Paciente | null = null;
  @Output() formSalvo = new EventEmitter<Paciente>();

  pacienteForm: FormGroup;
  modoEdicao = false;

  constructor(private fb: FormBuilder) {
    this.pacienteForm = this.fb.group({
      id: [null],
      nome: ['', Validators.required],
      cpf: ['', [Validators.required, Validators.pattern(/^\d{11}$/)]],
      email: ['', [Validators.required, Validators.email]],
      telefone: ['', Validators.required],
      dataNascimento: ['', Validators.required]
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['pacienteParaEditar'] && this.pacienteParaEditar) {
      this.modoEdicao = true;
      this.pacienteForm.patchValue(this.pacienteParaEditar);
    } else if (changes['pacienteParaEditar'] && !changes['pacienteParaEditar'].firstChange) {
      this.limparFormulario();
    }
  }

  onSubmit(): void {
    if (this.pacienteForm.valid) {
      this.formSalvo.emit(this.pacienteForm.value);
    }
  }

  limparFormulario(): void {
    this.pacienteForm.reset();
    this.modoEdicao = false;
    this.pacienteParaEditar = null;
  }
}

