import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import {
  CambiarEstadoEmpleadoRespuesta,
  EmpleadosRespuesta,
  EstadoEmpleado,
  GuardarEmpleadoPayload,
  GuardarEmpleadoRespuesta,
} from '../models/empleados';

@Injectable({
  providedIn: 'root',
})
export class EmpleadosApi {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:4000/api/empleados';

  obtenerEmpleados(
    buscar = '',
    departamento = '',
    estado = '',
  ): Observable<EmpleadosRespuesta> {
    let params = new HttpParams();

    if (buscar.trim()) {
      params = params.set('buscar', buscar.trim());
    }

    if (departamento) {
      params = params.set('departamento', departamento);
    }

    if (estado) {
      params = params.set('estado', estado);
    }

    return this.http.get<EmpleadosRespuesta>(this.apiUrl, {
      params,
    });
  }

  crearEmpleado(
    payload: GuardarEmpleadoPayload,
  ): Observable<GuardarEmpleadoRespuesta> {
    return this.http.post<GuardarEmpleadoRespuesta>(
      this.apiUrl,
      payload,
    );
  }

  actualizarEmpleado(
    idEmpleado: number,
    payload: GuardarEmpleadoPayload,
  ): Observable<GuardarEmpleadoRespuesta> {
    return this.http.put<GuardarEmpleadoRespuesta>(
      `${this.apiUrl}/${idEmpleado}`,
      payload,
    );
  }

  cambiarEstado(
    idEmpleado: number,
    estado: EstadoEmpleado,
  ): Observable<CambiarEstadoEmpleadoRespuesta> {
    return this.http.patch<CambiarEstadoEmpleadoRespuesta>(
      `${this.apiUrl}/${idEmpleado}/estado`,
      { estado },
    );
  }
}
