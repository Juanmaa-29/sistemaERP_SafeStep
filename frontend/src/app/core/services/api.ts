import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:4000/api';

  comprobarConexion() {
    return this.http.get(`${this.apiUrl}/health`);
  }

  obtenerClientes() {
    return this.http.get(`${this.apiUrl}/clientes`);
  }
}
