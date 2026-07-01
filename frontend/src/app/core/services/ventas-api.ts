import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import {
  CatalogosVentas,
  CrearVentaPayload,
  CrearVentaRespuesta,
  VentasRespuesta,
} from '../models/ventas';

@Injectable({
  providedIn: 'root',
})
export class VentasApi {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:4000/api/ventas';

  obtenerVentas(
    buscar = '',
    estadoPago = '',
  ): Observable<VentasRespuesta> {
    let params = new HttpParams();

    if (buscar.trim()) {
      params = params.set('buscar', buscar.trim());
    }

    if (estadoPago) {
      params = params.set('estadoPago', estadoPago);
    }

    return this.http.get<VentasRespuesta>(this.apiUrl, {
      params,
    });
  }

  obtenerCatalogos(): Observable<CatalogosVentas> {
    return this.http.get<CatalogosVentas>(
      `${this.apiUrl}/catalogos`,
    );
  }

  crearVenta(
    payload: CrearVentaPayload,
  ): Observable<CrearVentaRespuesta> {
    return this.http.post<CrearVentaRespuesta>(
      this.apiUrl,
      payload,
    );
  }
}
