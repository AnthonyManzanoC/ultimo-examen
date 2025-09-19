import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { TuristasService } from '../services/turistas.service';
import { Turista } from '../models/turista';

@Component({
  standalone: true,
  selector: 'app-turistas',
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="grid">
      <div class="card">
        <h3>Nuevo turista</h3>
        <form [formGroup]="form" (ngSubmit)="save()">
          <input placeholder="Nombre" formControlName="nombre">
          <input placeholder="Apellido" formControlName="apellido">
          <input placeholder="Email" formControlName="email" type="email">
          <input placeholder="Teléfono" formControlName="telefono">
          <button type="submit" [disabled]="form.invalid || loading">Guardar</button>
        </form>
      </div>
      <div class="card">
        <h3>Turistas</h3>
        <table class="table">
          <thead><tr><th>#</th><th>Nombre</th><th>Email</th><th>Teléfono</th><th></th></tr></thead>
          <tbody>
            <tr *ngFor="let t of data">
              <td>{{ t.turistaId }}</td>
              <td>{{ t.nombre }} {{ t.apellido }}</td>
              <td>{{ t.email }}</td>
              <td>{{ t.telefono || '-' }}</td>
              <td><button class="secondary" (click)="remove(t)">Eliminar</button></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `
})
export class TuristasComponent implements OnInit {
  private api = inject(TuristasService);
  private fb = inject(FormBuilder);

  data: Turista[] = [];
  loading = false;

  form = this.fb.group({
    nombre: ['', Validators.required],
    apellido: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    telefono: ['']
  });

  ngOnInit() { this.load(); }

  load() {
    this.api.getAll().subscribe((r: Turista[]) => this.data = r);
  }

  save() {
    if (this.form.invalid) return;
    this.loading = true;
    this.api.create(this.form.value as any).subscribe({
      next: () => { this.form.reset(); this.load(); },
      complete: () => this.loading = false
    });
  }

  remove(t: Turista) {
    if (!confirm('Eliminar turista ' + t.nombre + ' ' + t.apellido + '?')) return;
    this.api.delete(t.turistaId).subscribe(() => this.load());
  }
}
