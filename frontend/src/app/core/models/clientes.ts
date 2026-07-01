export type TipoCliente = 'Familiar' | 'Institución';
export type EstadoCliente = 'Activo' | 'Inactivo';

export interface RegistroCliente {
  idCliente: number;
  nombre: string;
  telefono: string | null;
  correo: string | null;
  direccion: string | null;
  ciudad: string | null;
  tipoCliente: TipoCliente;
  fechaRegistro: string;
  estado: EstadoCliente;
  ventasRealizadas: number;
  totalComprado: number;
  incidencias: number;
}

export interface ResumenClientes {
  totalClientes: number;
  clientesActivos: number;
  clientesInactivos: number;
  familiares: number;
  instituciones: number;
}

export interface ClientesRespuesta {
  tiposCliente: TipoCliente[];
  resumen: ResumenClientes;
  clientes: RegistroCliente[];
}

export interface GuardarClientePayload {
  nombre: string;
  telefono: string;
  correo: string;
  direccion: string;
  ciudad: string;
  tipoCliente: TipoCliente;
  estado: EstadoCliente;
}

export interface GuardarClienteRespuesta {
  message: string;
  cliente?: {
    idCliente: number;
    nombre: string;
  };
}

export interface CambiarEstadoClienteRespuesta {
  message: string;
  cliente: {
    idCliente: number;
    nombre: string;
    estado: EstadoCliente;
  };
}
