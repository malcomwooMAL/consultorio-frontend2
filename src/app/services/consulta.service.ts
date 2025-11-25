import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Consulta, AgendamentoRequest } from '../models/consulta.model';

@Injectable({
  providedIn: 'root'
})
export class ConsultaService {
  private apiUrl = 'http://localhost:8080/api/consultas';
  private http = inject(HttpClient);

  listar(): Observable<Consulta[]> {
    return this.http.get<Consulta[]>(this.apiUrl);
  }

  agendar(request: AgendamentoRequest): Observable<Consulta> {
    return this.http.post<Consulta>(`${this.apiUrl}/agendar`, request);
  }

  cancelar(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
