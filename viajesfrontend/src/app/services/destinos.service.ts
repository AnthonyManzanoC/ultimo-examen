import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';
import { Destino } from '../models/destino';

@Injectable({ providedIn: 'root' })
export class DestinosService {
  private http = inject(HttpClient);
  private base = environment.apiUrl + '/api/destinos';

  getAll(): Observable<Destino[]> { return this.http.get<Destino[]>(this.base); }
  create(d: Partial<Destino>): Observable<Destino> { return this.http.post<Destino>(this.base, d); }
  update(id: number, d: Destino) { return this.http.put(this.base + '/' + id, d); }
  delete(id: number) { return this.http.delete(this.base + '/' + id); }
}
