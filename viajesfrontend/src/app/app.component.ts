import { Component } from '@angular/core';
import { RouterLink, RouterOutlet, Routes } from '@angular/router';
import { CommonModule } from '@angular/common';
import { DestinosComponent } from './destinos/destinos.component';
import { TuristasComponent } from './turistas/turistas.component';
import { ReservasComponent } from './reservas/reservas.component';

export const routes: Routes = [
  { path: '', redirectTo: 'destinos', pathMatch: 'full' },
  { path: 'destinos', component: DestinosComponent },
  { path: 'turistas', component: TuristasComponent },
  { path: 'reservas', component: ReservasComponent },
  { path: '**', redirectTo: 'destinos' }
];

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink],
  template: `
    <nav>
      <a routerLink="/destinos" routerLinkActive="active">Destinos</a>
      <a routerLink="/turistas" routerLinkActive="active">Turistas</a>
      <a routerLink="/reservas" routerLinkActive="active">Reservas</a>
    </nav>
    <div class="container">
      <router-outlet></router-outlet>
    </div>
  `
})
export class AppComponent {}
