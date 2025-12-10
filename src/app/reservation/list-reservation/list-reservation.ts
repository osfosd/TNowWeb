import {AfterViewInit, ChangeDetectionStrategy, Component, ViewChild} from '@angular/core';
import {ReservationService} from '../../services/reservation.services';
import {ReservationResponse} from '../../models/reservation-response';
import {map} from 'rxjs';
import {MatPaginator} from '@angular/material/paginator';
import {MatTableDataSource} from '@angular/material/table';
import {MatDialog} from '@angular/material/dialog';
import {ReservationDetail} from '../reservation-detail/reservation-detail';

@Component({
  selector: 'app-list-reservation',
  templateUrl: './list-reservation.html',
  styleUrl: './list-reservation.css',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ListReservation implements AfterViewInit {
  @ViewChild(MatPaginator) paginator: MatPaginator | undefined;
  displayedColumns: string[] = ['email', 'country', 'amount'];
  data = new MatTableDataSource<ReservationResponse>();

  constructor(private reservationService: ReservationService, private dialog: MatDialog) {
    this.reservationService.listReservations().pipe(map(source => this.data.data = source || [])).subscribe();
  }

  ngAfterViewInit() {
    this.data.paginator = this.paginator;
  }

  reservationDetail(id: number) {
    this.dialog.open(ReservationDetail, {
      data: {id}
    });
  }
}
