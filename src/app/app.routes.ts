import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'reservations',
    loadChildren: () => import('./reservation/reservation-module').then(m => m.ReservationModule)
  }

];
