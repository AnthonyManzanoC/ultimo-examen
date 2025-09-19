import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { DestinosService } from '../services/destinos.service';
import { Destino } from '../models/destino';

@Component({
  standalone: true,
  selector: 'app-destinos',
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="grid">
      <div class="card">
        <h3>Nuevo destino</h3>
        <form [formGroup]="form" (ngSubmit)="save()">
          <input placeholder="Nombre" formControlName="nombre">
          <input placeholder="País" formControlName="pais">
          <textarea placeholder="Descripción" formControlName="descripcion"></textarea>
          <input placeholder="Costo" type="number" step="0.01" formControlName="costo">
          <button type="submit" [disabled]="form.invalid || loading">Guardar</button>
        </form>
      </div>
      <div class="card">
        <h3>Destinos</h3>
        <table class="table">
          <thead><tr><th>#</th><th>Nombre</th><th>País</th><th>Costo</th><th></th></tr></thead>
          <tbody>
            <tr *ngFor="let d of data">
              <td>{{ d.destinoId }}</td>
              <td>{{ d.nombre }}</td>
              <td>{{ d.pais }}</td>
              <td>\${{ d.costo | number:'1.2-2' }}</td>
              <td><button class="secondary" (click)="remove(d)">Eliminar</button></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `
})
export class DestinosComponent implements OnInit {
  private api = inject(DestinosService);
  private fb = inject(FormBuilder);

  data: Destino[] = [];
  loading = false;

  form = this.fb.group({
    nombre: ['', Validators.required],
    pais: ['', Validators.required],
    descripcion: [''],
    costo: [0, [Validators.required, Validators.min(0)]]
  });

  ngOnInit() { this.load(); }

  load() {
    this.api.getAll().subscribe((r: Destino[]) => this.data = r);
  }

  save() {
    if (this.form.invalid) return;
    this.loading = true;
    this.api.create(this.form.value as any).subscribe({
      next: () => { this.form.reset({ costo: 0 }); this.load(); },
      complete: () => this.loading = false
    });
  }

  remove(d: Destino) {
    if (!confirm('Eliminar destino ' + d.nombre + '?')) return;
    this.api.delete(d.destinoId).subscribe(() => this.load());
  }
}
