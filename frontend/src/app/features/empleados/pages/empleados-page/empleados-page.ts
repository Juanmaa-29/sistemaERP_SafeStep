import { CommonModule } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import {
  ChangeDetectorRef,
  Component,
  OnInit,
  inject,
} from '@angular/core';
import { FormsModule } from '@angular/forms';

import {
  EmpleadosRespuesta,
  EstadoEmpleado,
  GuardarEmpleadoPayload,
  RegistroEmpleado,
  ResumenEmpleados,
} from '../../../../core/models/empleados';
import { EmpleadosApi } from '../../../../core/services/empleados-api';

@Component({
  selector: 'app-empleados-page',
  imports: [CommonModule, FormsModule],
  templateUrl: './empleados-page.html',
  styleUrl: './empleados-page.scss',
})
export class EmpleadosPage implements OnInit {
  private readonly empleadosApi = inject(EmpleadosApi);
  private readonly cdr = inject(ChangeDetectorRef);

  empleados: RegistroEmpleado[] = [];
  departamentos: string[] = [];

  resumen: ResumenEmpleados = {
    totalEmpleados: 0,
    empleadosActivos: 0,
    empleadosInactivos: 0,
    departamentos: 0,
    nominaMensual: 0,
  };

  cargando = true;
  guardando = false;
  cambiandoEstadoId: number | null = null;
  error = '';
  mensajeFormulario = '';

  buscar = '';
  departamentoFiltro = '';
  estadoFiltro = '';

  mostrarFormulario = false;
  idEmpleadoEdicion: number | null = null;

  nombre = '';
  puesto = '';
  departamento = '';
  telefono = '';
  correo = '';
  salario: number | null = null;
  fechaIngreso = '';
  estado: EstadoEmpleado = 'Activo';

  ngOnInit(): void {
    this.cargarEmpleados();
  }

  cargarEmpleados(): void {
    this.cargando = true;
    this.error = '';

    this.empleadosApi
      .obtenerEmpleados(
        this.buscar,
        this.departamentoFiltro,
        this.estadoFiltro,
      )
      .subscribe({
        next: (respuesta) => {
          this.aplicarRespuesta(respuesta);
          this.cargando = false;
          this.cdr.markForCheck();
        },
        error: (error) => {
          console.error(error);
          this.error = 'No se pudo cargar el catálogo de empleados.';
          this.cargando = false;
          this.cdr.markForCheck();
        },
      });
  }

  limpiarFiltros(): void {
    this.buscar = '';
    this.departamentoFiltro = '';
    this.estadoFiltro = '';
    this.cargarEmpleados();
  }

  abrirNuevoEmpleado(): void {
    this.limpiarFormulario();
    this.mostrarFormulario = true;
  }

  abrirEditarEmpleado(empleado: RegistroEmpleado): void {
    this.idEmpleadoEdicion = empleado.idEmpleado;
    this.nombre = empleado.nombre;
    this.puesto = empleado.puesto;
    this.departamento = empleado.departamento;
    this.telefono = empleado.telefono ?? '';
    this.correo = empleado.correo ?? '';
    this.salario = empleado.salario;
    this.fechaIngreso = this.fechaParaInput(empleado.fechaIngreso);
    this.estado = empleado.estado;
    this.mensajeFormulario = '';
    this.mostrarFormulario = true;
  }

  cerrarFormulario(): void {
    if (!this.guardando) {
      this.mostrarFormulario = false;
    }
  }

  guardarEmpleado(): void {
    this.mensajeFormulario = '';

    const nombre = this.nombre.trim();
    const puesto = this.puesto.trim();
    const departamento = this.departamento.trim();
    const telefono = this.telefono.trim();
    const correo = this.correo.trim().toLowerCase();
    const salario = Number(this.salario);

    if (nombre.length < 3) {
      this.mensajeFormulario = 'Escribe un nombre válido.';
      return;
    }

    if (puesto.length < 2) {
      this.mensajeFormulario = 'Escribe un puesto válido.';
      return;
    }

    if (departamento.length < 2) {
      this.mensajeFormulario = 'Escribe un departamento válido.';
      return;
    }

    if (
      telefono &&
      !/^[0-9+()\-\s]{7,20}$/.test(telefono)
    ) {
      this.mensajeFormulario = 'Escribe un teléfono válido.';
      return;
    }

    if (
      correo &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)
    ) {
      this.mensajeFormulario = 'Escribe un correo válido.';
      return;
    }

    if (!Number.isFinite(salario) || salario < 0) {
      this.mensajeFormulario = 'Escribe un salario válido.';
      return;
    }

    if (!this.fechaIngreso) {
      this.mensajeFormulario = 'Selecciona la fecha de ingreso.';
      return;
    }

    const payload: GuardarEmpleadoPayload = {
      nombre,
      puesto,
      departamento,
      telefono,
      correo,
      salario,
      fechaIngreso: this.fechaIngreso,
      estado: this.estado,
    };

    this.guardando = true;

    const peticion = this.idEmpleadoEdicion
      ? this.empleadosApi.actualizarEmpleado(
          this.idEmpleadoEdicion,
          payload,
        )
      : this.empleadosApi.crearEmpleado(payload);

    peticion.subscribe({
      next: () => {
        this.guardando = false;
        this.mostrarFormulario = false;
        this.cargarEmpleados();
        this.cdr.markForCheck();
      },
      error: (error: HttpErrorResponse) => {
        console.error(error);
        this.guardando = false;
        this.mensajeFormulario =
          error.error?.message ??
          'No se pudo guardar el empleado.';
        this.cdr.markForCheck();
      },
    });
  }

  cambiarEstadoEmpleado(empleado: RegistroEmpleado): void {
    const nuevoEstado: EstadoEmpleado =
      empleado.estado === 'Activo' ? 'Inactivo' : 'Activo';

    const accion =
      nuevoEstado === 'Activo' ? 'activar' : 'desactivar';

    const confirmado = window.confirm(
      `¿Deseas ${accion} a ${empleado.nombre}?`,
    );

    if (!confirmado) {
      return;
    }

    this.cambiandoEstadoId = empleado.idEmpleado;

    this.empleadosApi
      .cambiarEstado(empleado.idEmpleado, nuevoEstado)
      .subscribe({
        next: () => {
          this.cambiandoEstadoId = null;
          this.cargarEmpleados();
          this.cdr.markForCheck();
        },
        error: (error: HttpErrorResponse) => {
          console.error(error);
          this.error =
            error.error?.message ??
            'No se pudo cambiar el estado del empleado.';
          this.cambiandoEstadoId = null;
          this.cdr.markForCheck();
        },
      });
  }

  claseEstado(empleado: RegistroEmpleado): string {
    return empleado.estado.toLowerCase();
  }

  etiquetaBotonEstado(empleado: RegistroEmpleado): string {
    if (this.cambiandoEstadoId === empleado.idEmpleado) {
      return 'Guardando...';
    }

    return empleado.estado === 'Activo'
      ? 'Desactivar'
      : 'Activar';
  }

  formatearMoneda(valor: number): string {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
      minimumFractionDigits: 2,
    }).format(valor);
  }

  private aplicarRespuesta(respuesta: EmpleadosRespuesta): void {
    this.empleados = respuesta.empleados;
    this.departamentos = respuesta.departamentos;
    this.resumen = respuesta.resumen;
  }

  private limpiarFormulario(): void {
    this.idEmpleadoEdicion = null;
    this.nombre = '';
    this.puesto = '';
    this.departamento = '';
    this.telefono = '';
    this.correo = '';
    this.salario = null;
    this.fechaIngreso = new Date().toISOString().slice(0, 10);
    this.estado = 'Activo';
    this.mensajeFormulario = '';
  }

  private fechaParaInput(fecha: string): string {
    return String(fecha).slice(0, 10);
  }
}
