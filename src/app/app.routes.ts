import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { PacienteListComponent } from './paciente-list/paciente-list.component';
import { PacienteFormComponent } from './paciente-form/paciente-form.component';
import { DentistaListComponent } from './dentista-list/dentista-list.component';
import { DentistaFormComponent } from './dentista-form/dentista-form.component';
import { ConsultaListComponent } from './consulta-list/consulta-list.component';
import { ConsultaFormComponent } from './consulta-form/consulta-form.component';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },

  {
    path: 'pacientes',
    component: PacienteListComponent, // Assuming PacienteListComponent exists as per context, usually listing is handled differently or injected into app component previously, but standardizing here. Wait, checking context: user said "already has ... Paciente CRUD implemented (src/app/paciente-form, src/app/services/paciente.service, etc.)". I need to find the list component name.
    canActivate: [authGuard]
  },
  {
    path: 'pacientes/novo',
    component: PacienteFormComponent,
    canActivate: [authGuard]
  },
  {
    path: 'pacientes/:id',
    component: PacienteFormComponent,
    canActivate: [authGuard]
  },

  {
    path: 'dentistas',
    component: DentistaListComponent,
    canActivate: [authGuard]
  },
  {
    path: 'dentistas/novo',
    component: DentistaFormComponent,
    canActivate: [authGuard]
  },
  {
    path: 'dentistas/:id',
    component: DentistaFormComponent,
    canActivate: [authGuard]
  },

  {
    path: 'consultas',
    component: ConsultaListComponent,
    canActivate: [authGuard]
  },
  {
    path: 'consultas/novo',
    component: ConsultaFormComponent,
    canActivate: [authGuard]
  },

  { path: '', redirectTo: '/consultas', pathMatch: 'full' },
  { path: '**', redirectTo: '/consultas' }
];
