import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Dentista } from '../models/dentista.model';

@Injectable({
  providedIn: 'root'
})
export class DentistaService {
  private apiUrl = 'http://localhost:8080/api/dentistas';
  private http = inject(HttpClient);

  listar(): Observable<Dentista[]> {
    return this.http.get<Dentista[]>(this.apiUrl);
  }

  buscarPorId(id: string): Observable<Dentista> {
    return this.http.get<Dentista>(`${this.apiUrl}/${id}`);
  }

  salvar(dentista: Dentista): Observable<Dentista> {
    if (dentista.id) {
      return this.update(dentista);
    }
    return this.create(dentista);
  }

  private create(dentista: Dentista): Observable<Dentista> {
    return this.http.post<Dentista>(this.apiUrl, dentista);
  }

  private update(dentista: Dentista): Observable<Dentista> {
    return this.http.put<Dentista>(`${this.apiUrl}/${dentista.id}`, dentista);
  }

  excluir(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
