import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { DashboardGraficas } from '../models/dashboards-graficas';

import { DashboardResumen } from '../models/dashboard-resumen';

@Injectable({
  providedIn: 'root',
})
export class DashboardApi {
  private readonly http = inject(HttpClient);

  private readonly apiUrl =
    'http://localhost:4000/api/dashboard';

  obtenerResumen(): Observable<DashboardResumen> {
    return this.http.get<DashboardResumen>(
      `${this.apiUrl}/resumen`,
    );
  }

  obtenerGraficas(): Observable<DashboardGraficas> {
  return this.http.get<DashboardGraficas>(
    `${this.apiUrl}/graficas`,
  );
}

}
