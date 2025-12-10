import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {ReservationRoutingModule} from './reservation-routing-module';
import {CreateReservation} from './create-reservation/create-reservation';
import {ListReservation} from './list-reservation/list-reservation';
import {MatButtonModule} from '@angular/material/button';
import {MatInputModule} from '@angular/material/input';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {ToastrModule} from 'ngx-toastr';
import {MatDividerModule} from '@angular/material/divider';
import {
  MatCell, MatCellDef,
  MatColumnDef,
  MatHeaderCell, MatHeaderCellDef,
  MatHeaderRow,
  MatHeaderRowDef,
  MatRow, MatRowDef,
  MatTable
} from '@angular/material/table';
import {MatPaginator} from '@angular/material/paginator';
import {ReservationDetail} from './reservation-detail/reservation-detail';
import {MatDialogActions, MatDialogContent, MatDialogTitle} from '@angular/material/dialog';


@NgModule({
  declarations: [CreateReservation, ListReservation, ReservationDetail],
  imports: [
    CommonModule,
    ReservationRoutingModule,
    MatButtonModule,
    MatInputModule,
    ReactiveFormsModule,
    MatDividerModule,
    FormsModule,
    ToastrModule.forRoot({
      timeOut: 5000,
      positionClass: 'toast-bottom-right',
      preventDuplicates: true,
    }),
    MatTable,
    MatColumnDef,
    MatHeaderCell,
    MatCell,
    MatHeaderRow,
    MatRow,
    MatHeaderRowDef,
    MatRowDef,
    MatCellDef,
    MatHeaderCellDef,
    MatPaginator,
    MatDialogActions,
    MatDialogContent,
    MatDialogTitle
  ]
})
export class ReservationModule {
}


