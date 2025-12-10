import {Component, Inject} from '@angular/core';
import {MAT_DIALOG_DATA, MatDialogRef} from '@angular/material/dialog';
import {ReservationService} from '../../services/reservation.services';
import {ReservationResponse} from '../../models/reservation-response';
import {map} from 'rxjs';

@Component({
  selector: 'app-reservation-detail',
  templateUrl: './reservation-detail.html',
  styleUrl: './reservation-detail.css',
  standalone: false
})
export class ReservationDetail {
  reservationData?: ReservationResponse | null;

  constructor(@Inject(MAT_DIALOG_DATA) public data: { id: number }, private dialogRef: MatDialogRef<ReservationDetail> ,private reservationService: ReservationService) {
    this.dialogRef.updateSize('800px');
    this.reservationService.getReservation(this.data.id).pipe(map(reservation => this.reservationData = reservation)).subscribe();
  }

  onClose(): void {
    this.dialogRef.close();
  }
}
