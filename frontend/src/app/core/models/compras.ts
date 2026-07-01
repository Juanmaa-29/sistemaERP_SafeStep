export interface ProveedorCompraCatalogo {
  idProveedor: number;
  nombre: string;
  productoSuministrado: string | null;
}

export interface ProductoCompraCatalogo {
  idProducto: number;
  sku: string;
  nombre: string;
  categoria: string;
  costoUnitario: number;
  stockActual: number;
  idsProveedores: number[];
}

export interface CatalogosCompras {
  proveedores: ProveedorCompraCatalogo[];
  productos: ProductoCompraCatalogo[];
}

export interface DetalleCompra {
  idDetalleCompra: number;
  idProducto: number;
  sku: string;
  producto: string;
  categoria: string;
  cantidad: number;
  costoUnitario: number;
  subtotal: number;
}

export interface Compra {
  idCompra: number;
  fechaCompra: string;
  fechaRecepcion: string | null;
  proveedor: ProveedorCompraCatalogo;
  total: number;
  estado: string;
  observaciones: string | null;
  totalPagado: number;
  metodoPago: string | null;
  detalles: DetalleCompra[];
}

export interface ResumenCompras {
  cantidadCompras: number;
  montoComprado: number;
  montoRecibido: number;
  montoPendiente: number;
}

export interface ComprasRespuesta {
  resumen: ResumenCompras;
  compras: Compra[];
}

export interface CrearCompraDetalle {
  idProducto: number;
  cantidad: number;
  costoUnitario: number;
}

export interface CrearCompraPayload {
  idProveedor: number;
  estado: 'Pendiente' | 'Recibida';
  metodoPago: string | null;
  observaciones: string;
  detalles: CrearCompraDetalle[];
}

export interface CrearCompraRespuesta {
  message: string;
  compra: {
    idCompra: number;
    total: number;
    estado: string;
  };
}

export interface RecibirCompraPayload {
  metodoPago: string;
}

export interface RecibirCompraRespuesta {
  message: string;
  compra: {
    idCompra: number;
    total: number;
    estado: string;
  };
}
