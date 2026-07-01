import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import {
  CatalogosInventario,
  CrearAjusteInventarioPayload,
  CrearAjusteInventarioRespuesta,
  InventarioRespuesta,
  MovimientosInventarioRespuesta,
} from '../models/inventario';

@Injectable({
  providedIn: 'root',
})
export class InventarioApi {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:4000/api/inventario';

  obtenerInventario(
    buscar = '',
    categoria = '',
    estadoStock = '',
  ): Observable<InventarioRespuesta> {
    let params = new HttpParams();

    if (buscar.trim()) {
      params = params.set('buscar', buscar.trim());
    }

    if (categoria) {
      params = params.set('categoria', categoria);
    }

    if (estadoStock) {
      params = params.set('estadoStock', estadoStock);
    }

    return this.http.get<InventarioRespuesta>(this.apiUrl, {
      params,
    });
  }

  obtenerCatalogos(): Observable<CatalogosInventario> {
    return this.http.get<CatalogosInventario>(
      `${this.apiUrl}/catalogos`,
    );
  }

  obtenerMovimientos(
    buscar = '',
    tipo = '',
  ): Observable<MovimientosInventarioRespuesta> {
    let params = new HttpParams().set('limite', '150');

    if (buscar.trim()) {
      params = params.set('buscar', buscar.trim());
    }

    if (tipo) {
      params = params.set('tipo', tipo);
    }

    return this.http.get<MovimientosInventarioRespuesta>(
      `${this.apiUrl}/movimientos`,
      { params },
    );
  }

  crearAjuste(
    payload: CrearAjusteInventarioPayload,
  ): Observable<CrearAjusteInventarioRespuesta> {
    return this.http.post<CrearAjusteInventarioRespuesta>(
      `${this.apiUrl}/ajustes`,
      payload,
    );
  }
}
