export interface VentaDiaria {
  fecha: string;
  total: number;
}

export interface ProductoMasVendido {
  producto: string;
  unidades: number;
  total: number;
}

export interface MetodoPago {
  metodo: string;
  total: number;
}

export interface IncidenciaPorEstado {
  estado: string;
  cantidad: number;
}

export interface DashboardGraficas {
  periodo: {
    desde: string;
    hasta: string;
  };

  ventasDiarias: VentaDiaria[];
  productosMasVendidos: ProductoMasVendido[];
  metodosPago: MetodoPago[];
  incidenciasPorEstado: IncidenciaPorEstado[];
}
