import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { ReservasService } from '../services/reservas.service';
import { DestinosService } from '../services/destinos.service';
import { TuristasService } from '../services/turistas.service';
import { Reserva, ReservaCreateDto } from '../models/reserva';
import { Destino } from '../models/destino';
import { Turista } from '../models/turista';

@Component({
  standalone: true,
  selector: 'app-reservas',
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="grid">
      <div class="card">
        <h3>Nueva reserva</h3>
        <form [formGroup]="form" (ngSubmit)="save()">
          <label>Destino</label>
          <select formControlName="destinoId">
            <option [ngValue]="null">-- seleccione --</option>
            <option *ngFor="let d of destinos()" [value]="d.destinoId">{{ d.nombre }} ({{ d.pais }}) -  {{ d.costo | number:'1.2-2' }}</option>
          </select>
          <label>Turista</label>
          <select formControlName="turistaId">
            <option [ngValue]="null">-- seleccione --</option>
            <option *ngFor="let t of turistas()" [value]="t.turistaId">{{ t.nombre }} {{ t.apellido }}</option>
          </select>
          <label>Fecha</label>
          <input type="date" formControlName="fechaReserva">
          <label>Personas</label>
          <input type="number" min="1" formControlName="cantidadPersonas">

          <button type="submit" [disabled]="form.invalid || loading">Reservar</button>
        </form>
      </div>
      <div class="card">
        <h3>Reservas</h3>
        <table class="table">
          <thead><tr><th>#</th><th>Destino</th><th>Turista</th><th>Fecha</th><th>Personas</th><th>Monto</th><th></th></tr></thead>
          <tbody>
            <tr *ngFor="let r of data">
              <td>{{ r.reservaId }}</td>
              <td>{{ r.destino?.nombre }}</td>
              <td>{{ r.turista?.nombre }} {{ r.turista?.apellido }}</td>
              <td>{{ r.fechaReserva | date:'yyyy-MM-dd' }}</td>
              <td><span class="badge">{{ r.cantidadPersonas }}</span></td>
              <td>\${{ r.montoTotal | number:'1.2-2' }}</td>
              <td><button class="secondary" (click)="remove(r)">Eliminar</button></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `
})
export class ReservasComponent implements OnInit {
  private reservasApi = inject(ReservasService);
  private destinosApi = inject(DestinosService);
  private turistasApi = inject(TuristasService);
  private fb = inject(FormBuilder);

  data: Reserva[] = [];
  loading = false;

  destinos = signal<Destino[]>([]);
  turistas = signal<Turista[]>([]);

  todayStr = new Date().toISOString().substring(0,10);

  form = this.fb.group({
    destinoId: [null as number | null, Validators.required],
    turistaId: [null as number | null, Validators.required],
    fechaReserva: [this.todayStr, Validators.required],
    cantidadPersonas: [1, [Validators.required, Validators.min(1)]]
  });

  ngOnInit() {
    this.load();
  }

  load() {
    this.reservasApi.getAll().subscribe((r: Reserva[]) => this.data = r);
    this.destinosApi.getAll().subscribe((r: Destino[]) => this.destinos.set(r));
    this.turistasApi.getAll().subscribe((r: Turista[]) => this.turistas.set(r));
  }

  save() {
    if (this.form.invalid) return;
    this.loading = true;
    const dto: ReservaCreateDto = {
      destinoId: this.form.value.destinoId!,
      turistaId: this.form.value.turistaId!,
      fechaReserva: this.form.value.fechaReserva!,
      cantidadPersonas: this.form.value.cantidadPersonas!
    };
    this.reservasApi.create(dto).subscribe({
      next: () => { this.form.patchValue({ cantidadPersonas: 1, fechaReserva: this.todayStr }); this.load(); },
      complete: () => this.loading = false
    });
  }

  remove(r: Reserva) {
    if (!confirm('Eliminar reserva #' + r.reservaId + '?')) return;
    this.reservasApi.delete(r.reservaId).subscribe(() => this.load());
  }
}
