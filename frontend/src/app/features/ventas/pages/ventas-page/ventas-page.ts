import {
  ChangeDetectorRef,
  Component,
  OnInit,
  inject,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { forkJoin } from 'rxjs';

import { VentasApi } from '../../../../core/services/ventas-api';
import {
  CatalogosVentas,
  CrearVentaPayload,
  ProductoVentaCatalogo,
  ResumenVentas,
  Venta,
} from '../../../../core/models/ventas';

interface LineaVentaFormulario {
  producto: ProductoVentaCatalogo;
  cantidad: number;
  subtotal: number;
}

@Component({
  selector: 'app-ventas-page',
  imports: [CommonModule, FormsModule],
  templateUrl: './ventas-page.html',
  styleUrl: './ventas-page.scss',
})
export class VentasPage implements OnInit {
  private readonly ventasApi = inject(VentasApi);
  private readonly cdr = inject(ChangeDetectorRef);

  ventas: Venta[] = [];
  catalogos: CatalogosVentas = {
    clientes: [],
    productos: [],
  };

  resumen: ResumenVentas = {
    cantidadVentas: 0,
    montoVendido: 0,
    totalCobrado: 0,
    totalPendiente: 0,
  };

  cargando = true;
  guardando = false;
  error = '';
  mensajeFormulario = '';

  buscar = '';
  estadoPago = '';

  mostrarFormulario = false;
  mostrarDetalle = false;
  ventaSeleccionada: Venta | null = null;

  idCliente: number | null = null;
  condicionPago: 'Contado' | 'Credito' = 'Contado';
  metodoPago = 'Efectivo';
  fechaVencimiento = '';
  observaciones = '';

  idProducto: number | null = null;
  cantidadProducto = 1;
  lineas: LineaVentaFormulario[] = [];

  ngOnInit(): void {
    this.cargarModulo();
  }

  cargarModulo(): void {
    this.cargando = true;
    this.error = '';

    forkJoin({
      ventas: this.ventasApi.obtenerVentas(
        this.buscar,
        this.estadoPago,
      ),
      catalogos: this.ventasApi.obtenerCatalogos(),
    }).subscribe({
      next: ({ ventas, catalogos }) => {
        this.ventas = ventas.ventas;
        this.resumen = ventas.resumen;
        this.catalogos = catalogos;
        this.cargando = false;
        this.cdr.markForCheck();
      },
      error: (error) => {
        console.error(error);
        this.error = 'No se pudo cargar el módulo de ventas.';
        this.cargando = false;
        this.cdr.markForCheck();
      },
    });
  }

  buscarVentas(): void {
    this.cargando = true;
    this.error = '';

    this.ventasApi
      .obtenerVentas(this.buscar, this.estadoPago)
      .subscribe({
        next: (respuesta) => {
          this.ventas = respuesta.ventas;
          this.resumen = respuesta.resumen;
          this.cargando = false;
          this.cdr.markForCheck();
        },
        error: (error) => {
          console.error(error);
          this.error = 'No se pudieron filtrar las ventas.';
          this.cargando = false;
          this.cdr.markForCheck();
        },
      });
  }

  limpiarFiltros(): void {
    this.buscar = '';
    this.estadoPago = '';
    this.buscarVentas();
  }

  abrirNuevaVenta(): void {
    this.limpiarFormulario();
    this.mostrarFormulario = true;
  }

  cerrarFormulario(): void {
    if (!this.guardando) {
      this.mostrarFormulario = false;
    }
  }

  agregarProducto(): void {
    this.mensajeFormulario = '';

    if (!this.idProducto) {
      this.mensajeFormulario = 'Selecciona un producto.';
      return;
    }

    const cantidad = Number(this.cantidadProducto);
    const producto = this.catalogos.productos.find(
      (item) => item.idProducto === Number(this.idProducto),
    );

    if (!producto) {
      this.mensajeFormulario = 'El producto seleccionado no existe.';
      return;
    }

    if (!Number.isInteger(cantidad) || cantidad <= 0) {
      this.mensajeFormulario = 'La cantidad debe ser mayor a cero.';
      return;
    }

    const existente = this.lineas.find(
      (linea) => linea.producto.idProducto === producto.idProducto,
    );

    const cantidadTotal = cantidad + (existente?.cantidad ?? 0);

    if (cantidadTotal > producto.stockActual) {
      this.mensajeFormulario =
        `Stock insuficiente. Disponible: ${producto.stockActual}.`;
      return;
    }

    if (existente) {
      existente.cantidad = cantidadTotal;
      existente.subtotal =
        existente.cantidad * existente.producto.precioVenta;
    } else {
      this.lineas = [
        ...this.lineas,
        {
          producto,
          cantidad,
          subtotal: cantidad * producto.precioVenta,
        },
      ];
    }

    this.idProducto = null;
    this.cantidadProducto = 1;
  }

  eliminarLinea(idProducto: number): void {
    this.lineas = this.lineas.filter(
      (linea) => linea.producto.idProducto !== idProducto,
    );
  }

  totalFormulario(): number {
    return this.lineas.reduce(
      (suma, linea) => suma + linea.subtotal,
      0,
    );
  }

  guardarVenta(): void {
    this.mensajeFormulario = '';

    if (!this.idCliente) {
      this.mensajeFormulario = 'Selecciona un cliente.';
      return;
    }

    if (this.lineas.length === 0) {
      this.mensajeFormulario = 'Agrega al menos un producto.';
      return;
    }

    if (
      this.condicionPago === 'Contado' &&
      !this.metodoPago
    ) {
      this.mensajeFormulario = 'Selecciona el método de pago.';
      return;
    }

    const payload: CrearVentaPayload = {
      idCliente: this.idCliente,
      condicionPago: this.condicionPago,
      metodoPago:
        this.condicionPago === 'Contado'
          ? this.metodoPago
          : null,
      fechaVencimiento:
        this.condicionPago === 'Credito'
          ? this.fechaVencimiento || null
          : null,
      observaciones: this.observaciones,
      detalles: this.lineas.map((linea) => ({
        idProducto: linea.producto.idProducto,
        cantidad: linea.cantidad,
      })),
    };

    this.guardando = true;

    this.ventasApi.crearVenta(payload).subscribe({
      next: () => {
        this.guardando = false;
        this.mostrarFormulario = false;
        this.cargarModulo();
        this.cdr.markForCheck();
      },
      error: (error) => {
        console.error(error);
        this.guardando = false;
        this.mensajeFormulario =
          error?.error?.message ??
          'No se pudo registrar la venta.';
        this.cdr.markForCheck();
      },
    });
  }

  verDetalle(venta: Venta): void {
    this.ventaSeleccionada = venta;
    this.mostrarDetalle = true;
  }

  cerrarDetalle(): void {
    this.mostrarDetalle = false;
    this.ventaSeleccionada = null;
  }

  claseEstado(estado: string): string {
    return estado.toLowerCase().replaceAll(' ', '-');
  }

  formatearMoneda(valor: number): string {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
      minimumFractionDigits: 2,
    }).format(valor);
  }

  private limpiarFormulario(): void {
    this.idCliente = null;
    this.condicionPago = 'Contado';
    this.metodoPago = 'Efectivo';
    this.fechaVencimiento = '';
    this.observaciones = '';
    this.idProducto = null;
    this.cantidadProducto = 1;
    this.lineas = [];
    this.mensajeFormulario = '';
  }
}
