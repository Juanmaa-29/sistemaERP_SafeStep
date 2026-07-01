import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import {
  CambiarEstadoProductoRespuesta,
  EstadoProducto,
  GuardarProductoPayload,
  GuardarProductoRespuesta,
  ProductosRespuesta,
} from '../models/productos';

@Injectable({
  providedIn: 'root',
})
export class ProductosApi {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:4000/api/productos';

  obtenerProductos(
    buscar = '',
    categoria = '',
    estado = '',
  ): Observable<ProductosRespuesta> {
    let params = new HttpParams();

    if (buscar.trim()) {
      params = params.set('buscar', buscar.trim());
    }

    if (categoria) {
      params = params.set('categoria', categoria);
    }

    if (estado) {
      params = params.set('estado', estado);
    }

    return this.http.get<ProductosRespuesta>(this.apiUrl, {
      params,
    });
  }

  crearProducto(
    payload: GuardarProductoPayload,
  ): Observable<GuardarProductoRespuesta> {
    return this.http.post<GuardarProductoRespuesta>(
      this.apiUrl,
      payload,
    );
  }

  actualizarProducto(
    idProducto: number,
    payload: GuardarProductoPayload,
  ): Observable<GuardarProductoRespuesta> {
    return this.http.put<GuardarProductoRespuesta>(
      `${this.apiUrl}/${idProducto}`,
      payload,
    );
  }

  cambiarEstado(
    idProducto: number,
    estado: EstadoProducto,
  ): Observable<CambiarEstadoProductoRespuesta> {
    return this.http.patch<CambiarEstadoProductoRespuesta>(
      `${this.apiUrl}/${idProducto}/estado`,
      { estado },
    );
  }
}
