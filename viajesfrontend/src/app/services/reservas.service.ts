import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';
import { Reserva, ReservaCreateDto } from '../models/reserva';

@Injectable({ providedIn: 'root' })
export class ReservasService {
  private http = inject(HttpClient);
  private base = environment.apiUrl + '/api/reservas';

  getAll(): Observable<Reserva[]> { return this.http.get<Reserva[]>(this.base); }
  create(dto: ReservaCreateDto): Observable<Reserva> { return this.http.post<Reserva>(this.base, dto); }
  update(id: number, r: Reserva) { return this.http.put(this.base + '/' + id, r); }
  delete(id: number) { return this.http.delete(this.base + '/' + id); }
}
