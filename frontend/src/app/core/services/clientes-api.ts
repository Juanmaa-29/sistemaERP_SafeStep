import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import {
  CambiarEstadoClienteRespuesta,
  ClientesRespuesta,
  EstadoCliente,
  GuardarClientePayload,
  GuardarClienteRespuesta,
} from '../models/clientes';

@Injectable({
  providedIn: 'root',
})
export class ClientesApi {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:4000/api/clientes';

  obtenerClientes(
    buscar = '',
    tipo = '',
    estado = '',
  ): Observable<ClientesRespuesta> {
    let params = new HttpParams();

    if (buscar.trim()) {
      params = params.set('buscar', buscar.trim());
    }

    if (tipo) {
      params = params.set('tipo', tipo);
    }

    if (estado) {
      params = params.set('estado', estado);
    }

    return this.http.get<ClientesRespuesta>(this.apiUrl, {
      params,
    });
  }

  crearCliente(
    payload: GuardarClientePayload,
  ): Observable<GuardarClienteRespuesta> {
    return this.http.post<GuardarClienteRespuesta>(
      this.apiUrl,
      payload,
    );
  }

  actualizarCliente(
    idCliente: number,
    payload: GuardarClientePayload,
  ): Observable<GuardarClienteRespuesta> {
    return this.http.put<GuardarClienteRespuesta>(
      `${this.apiUrl}/${idCliente}`,
      payload,
    );
  }

  cambiarEstado(
    idCliente: number,
    estado: EstadoCliente,
  ): Observable<CambiarEstadoClienteRespuesta> {
    return this.http.patch<CambiarEstadoClienteRespuesta>(
      `${this.apiUrl}/${idCliente}/estado`,
      { estado },
    );
  }
}
