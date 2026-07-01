export interface ClienteVentaCatalogo {
  idCliente: number;
  nombre: string;
  tipoCliente: string;
}

export interface ProductoVentaCatalogo {
  idProducto: number;
  sku: string;
  nombre: string;
  categoria: string;
  precioVenta: number;
  stockActual: number;
}

export interface CatalogosVentas {
  clientes: ClienteVentaCatalogo[];
  productos: ProductoVentaCatalogo[];
}

export interface DetalleVenta {
  idDetalleVenta: number;
  idProducto: number;
  sku: string;
  producto: string;
  cantidad: number;
  precioUnitario: number;
  subtotal: number;
}

export interface Venta {
  idVenta: number;
  fechaVenta: string;
  cliente: ClienteVentaCatalogo;
  total: number;
  condicionPago: string;
  metodoPago: string | null;
  estadoVenta: string;
  estadoPago: string;
  fechaVencimiento: string | null;
  observaciones: string | null;
  totalPagado: number;
  saldoPendiente: number;
  detalles: DetalleVenta[];
}

export interface ResumenVentas {
  cantidadVentas: number;
  montoVendido: number;
  totalCobrado: number;
  totalPendiente: number;
}

export interface VentasRespuesta {
  resumen: ResumenVentas;
  ventas: Venta[];
}

export interface CrearVentaDetalle {
  idProducto: number;
  cantidad: number;
}

export interface CrearVentaPayload {
  idCliente: number;
  condicionPago: 'Contado' | 'Credito';
  metodoPago: string | null;
  fechaVencimiento: string | null;
  observaciones: string;
  detalles: CrearVentaDetalle[];
}

export interface CrearVentaRespuesta {
  message: string;
  venta: {
    idVenta: number;
    total: number;
    estadoPago: string;
  };
}
