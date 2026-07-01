import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import {
  CambiarEstadoProveedorRespuesta,
  EstadoProveedor,
  GuardarProveedorPayload,
  GuardarProveedorRespuesta,
  ProveedoresRespuesta,
} from '../models/proveedores';

@Injectable({
  providedIn: 'root',
})
export class ProveedoresApi {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:4000/api/proveedores';

  obtenerProveedores(
    buscar = '',
    estado = '',
  ): Observable<ProveedoresRespuesta> {
    let params = new HttpParams();

    if (buscar.trim()) {
      params = params.set('buscar', buscar.trim());
    }

    if (estado) {
      params = params.set('estado', estado);
    }

    return this.http.get<ProveedoresRespuesta>(this.apiUrl, {
      params,
    });
  }

  crearProveedor(
    payload: GuardarProveedorPayload,
  ): Observable<GuardarProveedorRespuesta> {
    return this.http.post<GuardarProveedorRespuesta>(
      this.apiUrl,
      payload,
    );
  }

  actualizarProveedor(
    idProveedor: number,
    payload: GuardarProveedorPayload,
  ): Observable<GuardarProveedorRespuesta> {
    return this.http.put<GuardarProveedorRespuesta>(
      `${this.apiUrl}/${idProveedor}`,
      payload,
    );
  }

  cambiarEstado(
    idProveedor: number,
    estado: EstadoProveedor,
  ): Observable<CambiarEstadoProveedorRespuesta> {
    return this.http.patch<CambiarEstadoProveedorRespuesta>(
      `${this.apiUrl}/${idProveedor}/estado`,
      { estado },
    );
  }
}
