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
  ClientesRespuesta,
  EstadoCliente,
  GuardarClientePayload,
  RegistroCliente,
  ResumenClientes,
  TipoCliente,
} from '../../../../core/models/clientes';
import { ClientesApi } from '../../../../core/services/clientes-api';

@Component({
  selector: 'app-clientes-page',
  imports: [CommonModule, FormsModule],
  templateUrl: './clientes-page.html',
  styleUrl: './clientes-page.scss',
})
export class ClientesPage implements OnInit {
  private readonly clientesApi = inject(ClientesApi);
  private readonly cdr = inject(ChangeDetectorRef);

  clientes: RegistroCliente[] = [];
  tiposCliente: TipoCliente[] = [];

  resumen: ResumenClientes = {
    totalClientes: 0,
    clientesActivos: 0,
    clientesInactivos: 0,
    familiares: 0,
    instituciones: 0,
  };

  cargando = true;
  guardando = false;
  cambiandoEstadoId: number | null = null;
  error = '';
  mensajeFormulario = '';

  buscar = '';
  tipoFiltro = '';
  estadoFiltro = '';

  mostrarFormulario = false;
  idClienteEdicion: number | null = null;

  nombre = '';
  telefono = '';
  correo = '';
  direccion = '';
  ciudad = '';
  tipoCliente: TipoCliente = 'Familiar';
  estado: EstadoCliente = 'Activo';

  ngOnInit(): void {
    this.cargarClientes();
  }

  cargarClientes(): void {
    this.cargando = true;
    this.error = '';

    this.clientesApi
      .obtenerClientes(
        this.buscar,
        this.tipoFiltro,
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
          this.error = 'No se pudo cargar el catálogo de clientes.';
          this.cargando = false;
          this.cdr.markForCheck();
        },
      });
  }

  limpiarFiltros(): void {
    this.buscar = '';
    this.tipoFiltro = '';
    this.estadoFiltro = '';
    this.cargarClientes();
  }

  abrirNuevoCliente(): void {
    this.limpiarFormulario();
    this.mostrarFormulario = true;
  }

  abrirEditarCliente(cliente: RegistroCliente): void {
    this.idClienteEdicion = cliente.idCliente;
    this.nombre = cliente.nombre;
    this.telefono = cliente.telefono ?? '';
    this.correo = cliente.correo ?? '';
    this.direccion = cliente.direccion ?? '';
    this.ciudad = cliente.ciudad ?? '';
    this.tipoCliente = cliente.tipoCliente;
    this.estado = cliente.estado;
    this.mensajeFormulario = '';
    this.mostrarFormulario = true;
  }

  cerrarFormulario(): void {
    if (!this.guardando) {
      this.mostrarFormulario = false;
    }
  }

  guardarCliente(): void {
    this.mensajeFormulario = '';

    const nombre = this.nombre.trim();
    const telefono = this.telefono.trim();
    const correo = this.correo.trim().toLowerCase();

    if (nombre.length < 3) {
      this.mensajeFormulario =
        'Escribe un nombre válido para el cliente.';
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

    const payload: GuardarClientePayload = {
      nombre,
      telefono,
      correo,
      direccion: this.direccion.trim(),
      ciudad: this.ciudad.trim(),
      tipoCliente: this.tipoCliente,
      estado: this.estado,
    };

    this.guardando = true;

    const peticion = this.idClienteEdicion
      ? this.clientesApi.actualizarCliente(
          this.idClienteEdicion,
          payload,
        )
      : this.clientesApi.crearCliente(payload);

    peticion.subscribe({
      next: () => {
        this.guardando = false;
        this.mostrarFormulario = false;
        this.cargarClientes();
        this.cdr.markForCheck();
      },
      error: (error: HttpErrorResponse) => {
        console.error(error);
        this.guardando = false;
        this.mensajeFormulario =
          error.error?.message ??
          'No se pudo guardar el cliente.';
        this.cdr.markForCheck();
      },
    });
  }

  cambiarEstadoCliente(cliente: RegistroCliente): void {
    const nuevoEstado: EstadoCliente =
      cliente.estado === 'Activo' ? 'Inactivo' : 'Activo';

    const accion =
      nuevoEstado === 'Activo' ? 'activar' : 'desactivar';

    const confirmado = window.confirm(
      `¿Deseas ${accion} al cliente ${cliente.nombre}?`,
    );

    if (!confirmado) {
      return;
    }

    this.cambiandoEstadoId = cliente.idCliente;

    this.clientesApi
      .cambiarEstado(cliente.idCliente, nuevoEstado)
      .subscribe({
        next: () => {
          this.cambiandoEstadoId = null;
          this.cargarClientes();
          this.cdr.markForCheck();
        },
        error: (error: HttpErrorResponse) => {
          console.error(error);
          this.error =
            error.error?.message ??
            'No se pudo cambiar el estado del cliente.';
          this.cambiandoEstadoId = null;
          this.cdr.markForCheck();
        },
      });
  }

  claseEstado(cliente: RegistroCliente): string {
    return cliente.estado.toLowerCase();
  }

  etiquetaBotonEstado(cliente: RegistroCliente): string {
    if (this.cambiandoEstadoId === cliente.idCliente) {
      return 'Guardando...';
    }

    return cliente.estado === 'Activo'
      ? 'Desactivar'
      : 'Activar';
  }

  private aplicarRespuesta(respuesta: ClientesRespuesta): void {
    this.clientes = respuesta.clientes;
    this.tiposCliente = respuesta.tiposCliente;
    this.resumen = respuesta.resumen;
  }

  private limpiarFormulario(): void {
    this.idClienteEdicion = null;
    this.nombre = '';
    this.telefono = '';
    this.correo = '';
    this.direccion = '';
    this.ciudad = '';
    this.tipoCliente = 'Familiar';
    this.estado = 'Activo';
    this.mensajeFormulario = '';
  }
}
