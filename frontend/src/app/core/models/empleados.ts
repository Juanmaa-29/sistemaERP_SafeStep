export type EstadoEmpleado = 'Activo' | 'Inactivo';

export interface RegistroEmpleado {
  idEmpleado: number;
  nombre: string;
  puesto: string;
  departamento: string;
  telefono: string | null;
  correo: string | null;
  salario: number;
  fechaIngreso: string;
  estado: EstadoEmpleado;
}

export interface ResumenEmpleados {
  totalEmpleados: number;
  empleadosActivos: number;
  empleadosInactivos: number;
  departamentos: number;
  nominaMensual: number;
}

export interface EmpleadosRespuesta {
  departamentos: string[];
  resumen: ResumenEmpleados;
  empleados: RegistroEmpleado[];
}

export interface GuardarEmpleadoPayload {
  nombre: string;
  puesto: string;
  departamento: string;
  telefono: string;
  correo: string;
  salario: number;
  fechaIngreso: string;
  estado: EstadoEmpleado;
}

export interface GuardarEmpleadoRespuesta {
  message: string;
  empleado?: {
    idEmpleado: number;
    nombre: string;
  };
}

export interface CambiarEstadoEmpleadoRespuesta {
  message: string;
  empleado: {
    idEmpleado: number;
    nombre: string;
    estado: EstadoEmpleado;
  };
}
