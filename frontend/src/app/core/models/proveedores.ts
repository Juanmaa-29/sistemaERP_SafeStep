export type EstadoProveedor = 'Activo' | 'Inactivo';

export interface RegistroProveedor {
  idProveedor: number;
  nombre: string;
  telefono: string | null;
  correo: string | null;
  direccion: string | null;
  ciudad: string | null;
  productoSuministrado: string | null;
  estado: EstadoProveedor;
  comprasRealizadas: number;
  totalComprado: number;
}

export interface ResumenProveedores {
  totalProveedores: number;
  proveedoresActivos: number;
  proveedoresInactivos: number;
  proveedoresConCompras: number;
  montoComprado: number;
}

export interface ProveedoresRespuesta {
  resumen: ResumenProveedores;
  proveedores: RegistroProveedor[];
}

export interface GuardarProveedorPayload {
  nombre: string;
  telefono: string;
  correo: string;
  direccion: string;
  ciudad: string;
  productoSuministrado: string;
  estado: EstadoProveedor;
}

export interface GuardarProveedorRespuesta {
  message: string;
  proveedor?: {
    idProveedor: number;
    nombre: string;
  };
}

export interface CambiarEstadoProveedorRespuesta {
  message: string;
  proveedor: {
    idProveedor: number;
    nombre: string;
    estado: EstadoProveedor;
  };
}
