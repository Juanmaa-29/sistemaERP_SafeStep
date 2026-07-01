export type EstadoStock = 'Disponible' | 'Stock bajo' | 'Agotado';
export type TipoMovimientoInventario = 'Entrada' | 'Salida';

export interface ProductoInventarioCatalogo {
  idProducto: number;
  sku: string;
  nombre: string;
  categoria: string;
  stockActual: number;
  stockMinimo: number;
  ubicacion: string | null;
}

export interface CatalogosInventario {
  categorias: string[];
  productos: ProductoInventarioCatalogo[];
}

export interface RegistroInventario {
  idInventario: number | null;
  idProducto: number;
  sku: string;
  nombre: string;
  categoria: string;
  stockActual: number;
  stockMinimo: number;
  ubicacion: string;
  costoUnitario: number;
  valorInventario: number;
  estadoStock: EstadoStock;
  ultimaActualizacion: string | null;
}

export interface ResumenInventario {
  productosControlados: number;
  unidadesTotales: number;
  valorInventario: number;
  productosStockBajo: number;
  productosAgotados: number;
}

export interface InventarioRespuesta {
  resumen: ResumenInventario;
  inventario: RegistroInventario[];
}

export interface ProductoMovimientoInventario {
  idProducto: number;
  sku: string;
  nombre: string;
  categoria: string;
}

export interface MovimientoInventario {
  idMovimiento: number;
  fechaMovimiento: string;
  tipoMovimiento: TipoMovimientoInventario;
  cantidad: number;
  motivo: string;
  referenciaTipo: string | null;
  referenciaId: number | null;
  producto: ProductoMovimientoInventario;
}

export interface MovimientosInventarioRespuesta {
  cantidad: number;
  movimientos: MovimientoInventario[];
}

export interface CrearAjusteInventarioPayload {
  idProducto: number;
  tipoMovimiento: TipoMovimientoInventario;
  cantidad: number;
  motivo: string;
  ubicacion: string;
}

export interface CrearAjusteInventarioRespuesta {
  message: string;
  ajuste: {
    idMovimiento: number;
    idProducto: number;
    producto: string;
    tipoMovimiento: TipoMovimientoInventario;
    cantidad: number;
    stockAnterior: number;
    stockActual: number;
    ubicacion: string;
  };
}
