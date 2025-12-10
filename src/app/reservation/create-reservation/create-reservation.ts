import {ChangeDetectionStrategy, Component} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {ReservationService} from '../../services/reservation.services';
import {Reservation} from '../../models/reservation';
import {ToastrService} from 'ngx-toastr';

@Component({
  selector: 'app-create-reservation',
  templateUrl: './create-reservation.html',
  styleUrl: './create-reservation.css',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CreateReservation {
  readonly email = new FormControl('', [Validators.required, Validators.email]);
  readonly country = new FormControl('', [Validators.required]);
  readonly amount = new FormControl(0);

  constructor(private reservationService: ReservationService, private toastrService: ToastrService) {
  }

  checkValue() {
    //@ts-ignore
    if (this.amount.value <= 0) {
      this.amount.reset();
    }
  }

  resetAll(): void {
    this.amount.reset();
    this.email.reset();
    this.country.reset();
  }

  formValidate() {
    return this.email.valid && this.country.valid;
  }

  markFieldAsTouched() {
    this.email.markAsTouched();
    this.country.markAsTouched();
  }

  addReservation(): void {
    if (!this.formValidate()) {
      this.markFieldAsTouched();
      return;
    } else {

      let reservation: Reservation = {
        email: this.email.value || '',
        country: this.country.value || '',
        amount: this.amount.value || 0
      }
      this.reservationService.addReservation(reservation)
        .subscribe(value => {
          if (value) {
            this.resetAll();
            this.toastrService.success('Reservation added successfully.');
          } else {
            this.resetAll();
            this.toastrService.error('Reservation failed');
          }
        });
    }
  }
}
