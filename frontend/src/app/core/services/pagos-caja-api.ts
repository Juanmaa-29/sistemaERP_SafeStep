import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import {
  PagosCajaRespuesta,
  RegistrarMovimientoCajaPayload,
  RegistrarPagoPayload,
} from '../models/pagos-caja';

@Injectable({
  providedIn: 'root',
})
export class PagosCajaApi {
  private readonly http = inject(HttpClient);
  private readonly apiUrl =
    'http://localhost:4000/api/pagos-caja';

  obtenerDatos(
    buscar = '',
    tipoMovimiento = '',
    metodoPago = '',
  ): Observable<PagosCajaRespuesta> {
    let params = new HttpParams();

    if (buscar.trim()) {
      params = params.set('buscar', buscar.trim());
    }

    if (tipoMovimiento) {
      params = params.set('tipoMovimiento', tipoMovimiento);
    }

    if (metodoPago) {
      params = params.set('metodoPago', metodoPago);
    }

    return this.http.get<PagosCajaRespuesta>(this.apiUrl, {
      params,
    });
  }

  registrarPago(payload: RegistrarPagoPayload) {
    return this.http.post<{ message: string }>(
      `${this.apiUrl}/pagos`,
      payload,
    );
  }

  registrarMovimiento(
    payload: RegistrarMovimientoCajaPayload,
  ) {
    return this.http.post<{ message: string }>(
      `${this.apiUrl}/movimientos`,
      payload,
    );
  }
}
