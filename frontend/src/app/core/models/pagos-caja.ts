export type MetodoPagoCaja =
  | 'Efectivo'
  | 'Tarjeta'
  | 'Transferencia'
  | 'Otro';

export type TipoMovimientoCaja = 'Ingreso' | 'Egreso';

export interface ResumenPagosCaja {
  ingresos: number;
  egresos: number;
  saldoDisponible: number;
  saldoPorCobrar: number;
  cobradoVentas: number;
  ventasPendientes: number;
}

export interface VentaPendientePago {
  idVenta: number;
  fechaVenta: string;
  cliente: {
    idCliente: number;
    nombre: string;
  };
  total: number;
  totalPagado: number;
  saldoPendiente: number;
  estadoPago: string;
  fechaVencimiento: string | null;
}

export interface PagoVenta {
  idPago: number;
  idVenta: number;
  fechaPago: string;
  cliente: string;
  monto: number;
  metodoPago: string;
  referencia: string | null;
  estado: string;
}

export interface MovimientoCaja {
  idMovimientoCaja: number;
  tipo: TipoMovimientoCaja;
  concepto: string;
  monto: number;
  metodoPago: string;
  fechaMovimiento: string;
  referenciaTipo: string | null;
  referenciaId: number | null;
  estado: string;
}

export interface PagosCajaRespuesta {
  metodosPago: MetodoPagoCaja[];
  resumen: ResumenPagosCaja;
  ventasPendientes: VentaPendientePago[];
  pagos: PagoVenta[];
  movimientosCaja: MovimientoCaja[];
}

export interface RegistrarPagoPayload {
  idVenta: number;
  monto: number;
  metodoPago: MetodoPagoCaja;
  fechaPago: string;
  referencia: string;
}

export interface RegistrarMovimientoCajaPayload {
  tipo: TipoMovimientoCaja;
  concepto: string;
  monto: number;
  metodoPago: MetodoPagoCaja;
  fechaMovimiento: string;
}
