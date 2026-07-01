import {
  Component,
  Input,
} from '@angular/core';

import { NgxEchartsDirective } from 'ngx-echarts';
import { EChartsCoreOption } from 'echarts/core';

import { DashboardGraficas } from '../../../../core/models/dashboards-graficas';

@Component({
  selector: 'app-dashboard-charts',
  imports: [
    NgxEchartsDirective,
  ],
  templateUrl: './dashboard-charts.html',
  styleUrl: './dashboard-charts.scss',
})
export class DashboardCharts {
  ventasOption: EChartsCoreOption = {};
  productosOption: EChartsCoreOption = {};
  pagosOption: EChartsCoreOption = {};
  incidenciasOption: EChartsCoreOption = {};

  @Input({ required: true })
  set data(value: DashboardGraficas) {
    if (!value) {
      return;
    }

    this.construirGraficas(value);
  }

  private construirGraficas(
    data: DashboardGraficas,
  ): void {
    this.ventasOption = {
      color: ['#2563eb'],

      tooltip: {
        trigger: 'axis',
      },

      grid: {
        left: 20,
        right: 20,
        top: 30,
        bottom: 20,
        containLabel: true,
      },

      xAxis: {
        type: 'category',
        boundaryGap: false,
        data: data.ventasDiarias.map(
          (registro) => this.formatearFecha(registro.fecha),
        ),
        axisLine: {
          lineStyle: {
            color: '#cbd5e1',
          },
        },
        axisLabel: {
          color: '#64748b',
        },
      },

      yAxis: {
        type: 'value',
        axisLabel: {
          color: '#64748b',
          formatter: '${value}',
        },
        splitLine: {
          lineStyle: {
            color: '#e2e8f0',
          },
        },
      },

      series: [
        {
          name: 'Ventas',
          type: 'line',
          smooth: true,
          symbol: 'circle',
          symbolSize: 8,
          data: data.ventasDiarias.map(
            (registro) => registro.total,
          ),
          lineStyle: {
            width: 3,
          },
          areaStyle: {
            opacity: 0.09,
          },
        },
      ],
    };

    this.productosOption = {
      color: ['#2563eb'],

      tooltip: {
        trigger: 'axis',
        axisPointer: {
          type: 'shadow',
        },
      },

      grid: {
        left: 20,
        right: 25,
        top: 20,
        bottom: 20,
        containLabel: true,
      },

      xAxis: {
        type: 'value',
        minInterval: 1,
        axisLabel: {
          color: '#64748b',
        },
        splitLine: {
          lineStyle: {
            color: '#e2e8f0',
          },
        },
      },

      yAxis: {
        type: 'category',
        data: data.productosMasVendidos.map(
          (registro) => registro.producto,
        ),
        axisLabel: {
          color: '#64748b',
          width: 140,
          overflow: 'truncate',
        },
      },

      series: [
        {
          name: 'Unidades',
          type: 'bar',
          barWidth: 22,
          data: data.productosMasVendidos.map(
            (registro) => registro.unidades,
          ),
          itemStyle: {
            borderRadius: [0, 8, 8, 0],
          },
        },
      ],
    };

    this.pagosOption = {
      color: [
        '#2563eb',
        '#16a34a',
        '#f59e0b',
        '#9333ea',
      ],

      tooltip: {
        trigger: 'item',
        formatter: '{b}: ${c} ({d}%)',
      },

      legend: {
        bottom: 0,
        left: 'center',
        textStyle: {
          color: '#64748b',
        },
      },

      series: [
        {
          name: 'Métodos de pago',
          type: 'pie',
          radius: ['52%', '76%'],
          center: ['50%', '43%'],
          avoidLabelOverlap: true,

          itemStyle: {
            borderColor: '#ffffff',
            borderWidth: 4,
            borderRadius: 8,
          },

          label: {
            show: false,
          },

          emphasis: {
            label: {
              show: true,
              fontSize: 16,
              fontWeight: 'bold',
            },
          },

          data: data.metodosPago.map(
            (registro) => ({
              name: registro.metodo,
              value: registro.total,
            }),
          ),
        },
      ],
    };

    this.incidenciasOption = {
      color: [
        '#ef4444',
        '#f59e0b',
        '#22c55e',
      ],

      tooltip: {
        trigger: 'item',
        formatter: '{b}: {c} ({d}%)',
      },

      legend: {
        bottom: 0,
        left: 'center',
        textStyle: {
          color: '#64748b',
        },
      },

      series: [
        {
          name: 'Incidencias',
          type: 'pie',
          radius: ['52%', '76%'],
          center: ['50%', '43%'],
          avoidLabelOverlap: true,

          itemStyle: {
            borderColor: '#ffffff',
            borderWidth: 4,
            borderRadius: 8,
          },

          label: {
            show: false,
          },

          emphasis: {
            label: {
              show: true,
              fontSize: 16,
              fontWeight: 'bold',
            },
          },

          data: data.incidenciasPorEstado.map(
            (registro) => ({
              name: registro.estado,
              value: registro.cantidad,
            }),
          ),
        },
      ],
    };
  }

  private formatearFecha(fecha: string): string {
    const partes = fecha.split('-');

    if (partes.length !== 3) {
      return fecha;
    }

    return `${partes[2]}/${partes[1]}`;
  }
}
