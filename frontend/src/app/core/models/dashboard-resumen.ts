export interface DashboardResumen {
  periodo: {
    desde: string;
    hasta: string;
  };

  ventasMes: number;
  ingresosMes: number;
  gastosMes: number;
  comprasMes: number;
  saldoCaja: number;
  unidadesVendidasMes: number;
  ticketPromedioMes: number;
  clientesActivos: number;
  productosActivos: number;
  incidenciasPendientes: number;
  productosStockBajo: number;
}
