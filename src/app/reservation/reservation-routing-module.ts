import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {CreateReservation} from './create-reservation/create-reservation';
import {ListReservation} from './list-reservation/list-reservation';

const routes: Routes = [
  {
    path: 'add',
    component: CreateReservation
  },
  {
    path: 'all',
    component: ListReservation
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ReservationRoutingModule { }
