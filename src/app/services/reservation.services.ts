import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {environment} from '../../environments/environment';
import {Reservation} from '../models/reservation';
import {catchError, Observable, of, tap} from 'rxjs';
import {ReservationResponse} from '../models/reservation-response';

@Injectable({
  providedIn: 'root'
})
export class ReservationService {

  constructor(private httpClient: HttpClient) {
  }

  addReservation(reservation: Reservation): Observable<boolean | null> {
    return this.httpClient.post<boolean>(`${environment.baseUrl}${environment.addReservation}`, reservation)
      .pipe(
        tap(data => {
          return this.handleSuccess(data);
        }),
        catchError(err => {
          this.handleError(err);
          return of(null);
        })
      );
  }

  listReservations(): Observable<ReservationResponse[] | null> {
    return this.httpClient.get<ReservationResponse[]>(`${environment.baseUrl}${environment.listReservation}`)
      .pipe(
        tap(data => {
          return this.handleSuccess(data)
        }),
        catchError(err => {
          this.handleError(err);
          return of(null);
        })
      );
  }

  getReservation(id: number): Observable<ReservationResponse | null> {
    return this.httpClient.get<ReservationResponse>(`${environment.baseUrl}${environment.getReservation}${id}`)
      .pipe(
        tap(data => {
          return this.handleSuccess(data)
        }),
        catchError(err => {
          this.handleError(err);
          return of(null);
        })
      );
  }

  private handleSuccess(data: any) {
    return of(data);
  }

  private handleError(error: any) {
    console.error(error);
  }
}
