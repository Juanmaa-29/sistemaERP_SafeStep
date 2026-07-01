import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import {
  CatalogosCompras,
  ComprasRespuesta,
  CrearCompraPayload,
  CrearCompraRespuesta,
  RecibirCompraPayload,
  RecibirCompraRespuesta,
} from '../models/compras';

@Injectable({
  providedIn: 'root',
})
export class ComprasApi {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:4000/api/compras';

  obtenerCompras(
    buscar = '',
    estado = '',
  ): Observable<ComprasRespuesta> {
    let params = new HttpParams();

    if (buscar.trim()) {
      params = params.set('buscar', buscar.trim());
    }

    if (estado) {
      params = params.set('estado', estado);
    }

    return this.http.get<ComprasRespuesta>(this.apiUrl, {
      params,
    });
  }

  obtenerCatalogos(): Observable<CatalogosCompras> {
    return this.http.get<CatalogosCompras>(
      `${this.apiUrl}/catalogos`,
    );
  }

  crearCompra(
    payload: CrearCompraPayload,
  ): Observable<CrearCompraRespuesta> {
    return this.http.post<CrearCompraRespuesta>(
      this.apiUrl,
      payload,
    );
  }

  recibirCompra(
    idCompra: number,
    payload: RecibirCompraPayload,
  ): Observable<RecibirCompraRespuesta> {
    return this.http.put<RecibirCompraRespuesta>(
      `${this.apiUrl}/${idCompra}/recibir`,
      payload,
    );
  }
}
