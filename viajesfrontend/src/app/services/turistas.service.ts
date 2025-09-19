import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';
import { Turista } from '../models/turista';

@Injectable({ providedIn: 'root' })
export class TuristasService {
  private http = inject(HttpClient);
  private base = environment.apiUrl + '/api/turistas';

  getAll(): Observable<Turista[]> { return this.http.get<Turista[]>(this.base); }
  create(t: Partial<Turista>): Observable<Turista> { return this.http.post<Turista>(this.base, t); }
  update(id: number, t: Turista) { return this.http.put(this.base + '/' + id, t); }
  delete(id: number) { return this.http.delete(this.base + '/' + id); }
}
