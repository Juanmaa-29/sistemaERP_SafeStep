export type CategoriaProducto =
  | 'Producto terminado'
  | 'Componente'
  | 'Accesorio'
  | 'Kit';

export type EstadoProducto = 'Activo' | 'Inactivo';
export type EstadoStockProducto =
  | 'Disponible'
  | 'Stock bajo'
  | 'Agotado';

export interface UsosProducto {
  compras: number;
  ventas: number;
  incidencias: number;
}

export interface RegistroProducto {
  idProducto: number;
  sku: string;
  nombre: string;
  descripcion: string | null;
  categoria: CategoriaProducto;
  precioVenta: number;
  costoUnitario: number;
  margenUnitario: number;
  porcentajeMargen: number;
  stockMinimo: number;
  stockActual: number;
  ubicacion: string;
  estadoStock: EstadoStockProducto;
  estado: EstadoProducto;
  usos: UsosProducto;
}

export interface ResumenProductos {
  totalProductos: number;
  productosActivos: number;
  productosInactivos: number;
  productosVenta: number;
  componentes: number;
}

export interface ProductosRespuesta {
  categorias: CategoriaProducto[];
  resumen: ResumenProductos;
  productos: RegistroProducto[];
}

export interface GuardarProductoPayload {
  sku: string;
  nombre: string;
  descripcion: string;
  categoria: CategoriaProducto;
  precioVenta: number;
  costoUnitario: number;
  stockMinimo: number;
  ubicacion: string;
  estado: EstadoProducto;
}

export interface GuardarProductoRespuesta {
  message: string;
  producto?: {
    idProducto: number;
    sku: string;
    nombre: string;
    stockInicial: number;
  };
}

export interface CambiarEstadoProductoRespuesta {
  message: string;
  producto: {
    idProducto: number;
    nombre: string;
    estado: EstadoProducto;
    stockActual: number;
  };
}
