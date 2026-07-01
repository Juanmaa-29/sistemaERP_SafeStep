import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';

import { DashboardApi } from '../../../../core/services/dashboard-api';
import { DashboardResumen } from '../../../../core/models/dashboard-resumen';
import { KpiCard } from '../../../../shared/components/kpi-card/kpi-card';

import { forkJoin } from 'rxjs';

import { DashboardGraficas } from '../../../../core/models/dashboards-graficas';
import { DashboardCharts } from '../../components/dashboard-charts/dashboard-charts';

interface DashboardCard {
  title: string;
  value: string;
  subtitle: string;
  icon: string;
  variant:
    | 'blue'
    | 'green'
    | 'orange'
    | 'purple'
    | 'red'
    | 'gray';
}

@Component({
  selector: 'app-dashboard-page',
  imports: [KpiCard, DashboardCharts],
  templateUrl: './dashboard-page.html',
  styleUrl: './dashboard-page.scss',
})
export class DashboardPage implements OnInit {
  private readonly dashboardApi = inject(DashboardApi);
  private readonly cdr = inject(ChangeDetectorRef);

  resumen: DashboardResumen | null = null;
  graficas: DashboardGraficas | null = null;
  cargando = true;
  error = '';

 ngOnInit(): void {
  this.cargarDashboard();
}

  cargarDashboard(): void {
  this.cargando = true;
  this.error = '';

  forkJoin({
    resumen: this.dashboardApi.obtenerResumen(),
    graficas: this.dashboardApi.obtenerGraficas(),
  }).subscribe({
    next: ({ resumen, graficas }) => {
      this.resumen = resumen;
      this.graficas = graficas;
      this.cargando = false;

      this.cdr.markForCheck();
    },

    error: (error) => {
      console.error(
        'Error al cargar el dashboard:',
        error,
      );

      this.error =
        'No se pudieron cargar los datos del dashboard.';

      this.cargando = false;

      this.cdr.markForCheck();
    },
  });
}

  obtenerTarjetas(): DashboardCard[] {
    if (!this.resumen) {
      return [];
    }

    return [
      {
        title: 'Ventas del mes',
        value: this.formatearMoneda(
          this.resumen.ventasMes,
        ),
        subtitle: `${this.resumen.unidadesVendidasMes} unidades vendidas`,
        icon: '↗',
        variant: 'blue',
      },
      {
        title: 'Ingresos del mes',
        value: this.formatearMoneda(
          this.resumen.ingresosMes,
        ),
        subtitle: 'Cobros confirmados',
        icon: '$',
        variant: 'green',
      },
      {
        title: 'Gastos del mes',
        value: this.formatearMoneda(
          this.resumen.gastosMes,
        ),
        subtitle: 'Egresos confirmados',
        icon: '↘',
        variant: 'orange',
      },
      {
        title: 'Saldo de caja',
        value: this.formatearMoneda(
          this.resumen.saldoCaja,
        ),
        subtitle: 'Ingresos menos egresos',
        icon: '▣',
        variant: 'purple',
      },
      {
        title: 'Ticket promedio',
        value: this.formatearMoneda(
          this.resumen.ticketPromedioMes,
        ),
        subtitle: 'Promedio por venta',
        icon: '◎',
        variant: 'gray',
      },
      {
        title: 'Clientes activos',
        value: String(
          this.resumen.clientesActivos,
        ),
        subtitle: `${this.resumen.productosActivos} productos activos`,
        icon: '♙',
        variant: 'blue',
      },
      {
        title: 'Incidencias pendientes',
        value: String(
          this.resumen.incidenciasPendientes,
        ),
        subtitle: 'Abiertas o en proceso',
        icon: '!',
        variant: this.resumen.incidenciasPendientes > 0
          ? 'red'
          : 'green',
      },
      {
        title: 'Productos con stock bajo',
        value: String(
          this.resumen.productosStockBajo,
        ),
        subtitle: 'Requieren revisión',
        icon: '□',
        variant: this.resumen.productosStockBajo > 0
          ? 'orange'
          : 'green',
      },
    ];
  }

  private formatearMoneda(valor: number): string {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
      minimumFractionDigits: 2,
    }).format(valor);
  }
}
