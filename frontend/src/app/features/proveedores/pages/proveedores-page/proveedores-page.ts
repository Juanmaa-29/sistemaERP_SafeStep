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
  EstadoProveedor,
  GuardarProveedorPayload,
  ProveedoresRespuesta,
  RegistroProveedor,
  ResumenProveedores,
} from '../../../../core/models/proveedores';
import { ProveedoresApi } from '../../../../core/services/proveedores-api';

@Component({
  selector: 'app-proveedores-page',
  imports: [CommonModule, FormsModule],
  templateUrl: './proveedores-page.html',
  styleUrl: './proveedores-page.scss',
})
export class ProveedoresPage implements OnInit {
  private readonly proveedoresApi = inject(ProveedoresApi);
  private readonly cdr = inject(ChangeDetectorRef);

  proveedores: RegistroProveedor[] = [];

  resumen: ResumenProveedores = {
    totalProveedores: 0,
    proveedoresActivos: 0,
    proveedoresInactivos: 0,
    proveedoresConCompras: 0,
    montoComprado: 0,
  };

  cargando = true;
  guardando = false;
  cambiandoEstadoId: number | null = null;
  error = '';
  mensajeFormulario = '';

  buscar = '';
  estadoFiltro = '';

  mostrarFormulario = false;
  idProveedorEdicion: number | null = null;

  nombre = '';
  telefono = '';
  correo = '';
  direccion = '';
  ciudad = '';
  productoSuministrado = '';
  estado: EstadoProveedor = 'Activo';

  ngOnInit(): void {
    this.cargarProveedores();
  }

  cargarProveedores(): void {
    this.cargando = true;
    this.error = '';

    this.proveedoresApi
      .obtenerProveedores(this.buscar, this.estadoFiltro)
      .subscribe({
        next: (respuesta) => {
          this.aplicarRespuesta(respuesta);
          this.cargando = false;
          this.cdr.markForCheck();
        },
        error: (error) => {
          console.error(error);
          this.error = 'No se pudo cargar el catálogo de proveedores.';
          this.cargando = false;
          this.cdr.markForCheck();
        },
      });
  }

  limpiarFiltros(): void {
    this.buscar = '';
    this.estadoFiltro = '';
    this.cargarProveedores();
  }

  abrirNuevoProveedor(): void {
    this.limpiarFormulario();
    this.mostrarFormulario = true;
  }

  abrirEditarProveedor(proveedor: RegistroProveedor): void {
    this.idProveedorEdicion = proveedor.idProveedor;
    this.nombre = proveedor.nombre;
    this.telefono = proveedor.telefono ?? '';
    this.correo = proveedor.correo ?? '';
    this.direccion = proveedor.direccion ?? '';
    this.ciudad = proveedor.ciudad ?? '';
    this.productoSuministrado =
      proveedor.productoSuministrado ?? '';
    this.estado = proveedor.estado;
    this.mensajeFormulario = '';
    this.mostrarFormulario = true;
  }

  cerrarFormulario(): void {
    if (!this.guardando) {
      this.mostrarFormulario = false;
    }
  }

  guardarProveedor(): void {
    this.mensajeFormulario = '';

    const nombre = this.nombre.trim();
    const telefono = this.telefono.trim();
    const correo = this.correo.trim().toLowerCase();

    if (nombre.length < 3) {
      this.mensajeFormulario =
        'Escribe un nombre válido para el proveedor.';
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

    const payload: GuardarProveedorPayload = {
      nombre,
      telefono,
      correo,
      direccion: this.direccion.trim(),
      ciudad: this.ciudad.trim(),
      productoSuministrado: this.productoSuministrado.trim(),
      estado: this.estado,
    };

    this.guardando = true;

    const peticion = this.idProveedorEdicion
      ? this.proveedoresApi.actualizarProveedor(
          this.idProveedorEdicion,
          payload,
        )
      : this.proveedoresApi.crearProveedor(payload);

    peticion.subscribe({
      next: () => {
        this.guardando = false;
        this.mostrarFormulario = false;
        this.cargarProveedores();
        this.cdr.markForCheck();
      },
      error: (error: HttpErrorResponse) => {
        console.error(error);
        this.guardando = false;
        this.mensajeFormulario =
          error.error?.message ??
          'No se pudo guardar el proveedor.';
        this.cdr.markForCheck();
      },
    });
  }

  cambiarEstadoProveedor(proveedor: RegistroProveedor): void {
    const nuevoEstado: EstadoProveedor =
      proveedor.estado === 'Activo' ? 'Inactivo' : 'Activo';

    const accion =
      nuevoEstado === 'Activo' ? 'activar' : 'desactivar';

    const confirmado = window.confirm(
      `¿Deseas ${accion} al proveedor ${proveedor.nombre}?`,
    );

    if (!confirmado) {
      return;
    }

    this.cambiandoEstadoId = proveedor.idProveedor;

    this.proveedoresApi
      .cambiarEstado(proveedor.idProveedor, nuevoEstado)
      .subscribe({
        next: () => {
          this.cambiandoEstadoId = null;
          this.cargarProveedores();
          this.cdr.markForCheck();
        },
        error: (error: HttpErrorResponse) => {
          console.error(error);
          this.error =
            error.error?.message ??
            'No se pudo cambiar el estado del proveedor.';
          this.cambiandoEstadoId = null;
          this.cdr.markForCheck();
        },
      });
  }

  claseEstado(proveedor: RegistroProveedor): string {
    return proveedor.estado.toLowerCase();
  }

  etiquetaBotonEstado(proveedor: RegistroProveedor): string {
    if (this.cambiandoEstadoId === proveedor.idProveedor) {
      return 'Guardando...';
    }

    return proveedor.estado === 'Activo'
      ? 'Desactivar'
      : 'Activar';
  }

  private aplicarRespuesta(respuesta: ProveedoresRespuesta): void {
    this.proveedores = respuesta.proveedores;
    this.resumen = respuesta.resumen;
  }

  private limpiarFormulario(): void {
    this.idProveedorEdicion = null;
    this.nombre = '';
    this.telefono = '';
    this.correo = '';
    this.direccion = '';
    this.ciudad = '';
    this.productoSuministrado = '';
    this.estado = 'Activo';
    this.mensajeFormulario = '';
  }
}
