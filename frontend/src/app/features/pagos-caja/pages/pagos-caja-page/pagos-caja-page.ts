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
  MetodoPagoCaja,
  MovimientoCaja,
  PagoVenta,
  RegistrarMovimientoCajaPayload,
  RegistrarPagoPayload,
  ResumenPagosCaja,
  TipoMovimientoCaja,
  VentaPendientePago,
} from '../../../../core/models/pagos-caja';
import { PagosCajaApi } from '../../../../core/services/pagos-caja-api';

@Component({
  selector: 'app-pagos-caja-page',
  imports: [CommonModule, FormsModule],
  templateUrl: './pagos-caja-page.html',
  styleUrl: './pagos-caja-page.scss',
})
export class PagosCajaPage implements OnInit {
  private readonly pagosCajaApi = inject(PagosCajaApi);
  private readonly cdr = inject(ChangeDetectorRef);

  resumen: ResumenPagosCaja = {
    ingresos: 0,
    egresos: 0,
    saldoDisponible: 0,
    saldoPorCobrar: 0,
    cobradoVentas: 0,
    ventasPendientes: 0,
  };

  ventasPendientes: VentaPendientePago[] = [];
  pagos: PagoVenta[] = [];
  movimientosCaja: MovimientoCaja[] = [];
  metodosPago: MetodoPagoCaja[] = [
    'Efectivo',
    'Tarjeta',
    'Transferencia',
    'Otro',
  ];

  cargando = true;
  guardando = false;
  error = '';
  mensajeFormulario = '';

  pestanaActiva: 'pagos' | 'caja' = 'pagos';
  buscar = '';
  tipoMovimientoFiltro = '';
  metodoPagoFiltro = '';

  mostrarPago = false;
  idVentaPago: number | null = null;
  montoPago: number | null = null;
  metodoPago: MetodoPagoCaja = 'Transferencia';
  fechaPago = this.fechaHoraActual();
  referenciaPago = '';

  mostrarMovimiento = false;
  tipoMovimiento: TipoMovimientoCaja = 'Egreso';
  conceptoMovimiento = '';
  montoMovimiento: number | null = null;
  metodoMovimiento: MetodoPagoCaja = 'Transferencia';
  fechaMovimiento = this.fechaHoraActual();

  ngOnInit(): void {
    this.cargarDatos();
  }

  cargarDatos(): void {
    this.cargando = true;
    this.error = '';

    this.pagosCajaApi
      .obtenerDatos(
        this.buscar,
        this.tipoMovimientoFiltro,
        this.metodoPagoFiltro,
      )
      .subscribe({
        next: (respuesta) => {
          this.resumen = respuesta.resumen;
          this.ventasPendientes = respuesta.ventasPendientes;
          // Orden defensivo en el frontend: el registro con ID más alto
          // fue el último insertado y debe mostrarse arriba.
          this.pagos = [...respuesta.pagos].sort(
            (a, b) => b.idPago - a.idPago,
          );
          this.movimientosCaja = [
            ...respuesta.movimientosCaja,
          ].sort(
            (a, b) =>
              b.idMovimientoCaja - a.idMovimientoCaja,
          );
          this.metodosPago = respuesta.metodosPago;
          this.cargando = false;
          this.cdr.markForCheck();
        },
        error: (error) => {
          console.error(error);
          this.error =
            'No se pudo cargar la información de pagos y caja.';
          this.cargando = false;
          this.cdr.markForCheck();
        },
      });
  }

  limpiarFiltros(): void {
    this.buscar = '';
    this.tipoMovimientoFiltro = '';
    this.metodoPagoFiltro = '';
    this.cargarDatos();
  }

  cambiarPestana(pestana: 'pagos' | 'caja'): void {
    this.pestanaActiva = pestana;
  }

  abrirPago(venta?: VentaPendientePago): void {
    this.idVentaPago = venta?.idVenta ?? null;
    this.montoPago = venta?.saldoPendiente ?? null;
    this.metodoPago = 'Transferencia';
    this.fechaPago = this.fechaHoraActual();
    this.referenciaPago = '';
    this.mensajeFormulario = '';
    this.mostrarPago = true;
  }

  cerrarPago(): void {
    if (!this.guardando) {
      this.mostrarPago = false;
    }
  }

  actualizarMontoPago(): void {
    const venta = this.ventaSeleccionada();

    if (venta) {
      this.montoPago = venta.saldoPendiente;
    }
  }

  ventaSeleccionada(): VentaPendientePago | undefined {
    return this.ventasPendientes.find(
      (venta) => venta.idVenta === Number(this.idVentaPago),
    );
  }

  guardarPago(): void {
    this.mensajeFormulario = '';

    const venta = this.ventaSeleccionada();
    const monto = Number(this.montoPago);

    if (!venta) {
      this.mensajeFormulario = 'Selecciona una venta pendiente.';
      return;
    }

    if (!Number.isFinite(monto) || monto <= 0) {
      this.mensajeFormulario =
        'Escribe un monto mayor que cero.';
      return;
    }

    if (monto > venta.saldoPendiente + 0.001) {
      this.mensajeFormulario =
        'El pago no puede superar el saldo pendiente.';
      return;
    }

    const payload: RegistrarPagoPayload = {
      idVenta: venta.idVenta,
      monto,
      metodoPago: this.metodoPago,
      fechaPago: this.fechaPago,
      referencia: this.referenciaPago.trim(),
    };

    this.guardando = true;

    this.pagosCajaApi.registrarPago(payload).subscribe({
      next: () => {
        this.guardando = false;
        this.mostrarPago = false;
        this.cargarDatos();
        this.cdr.markForCheck();
      },
      error: (error: HttpErrorResponse) => {
        console.error(error);
        this.guardando = false;
        this.mensajeFormulario =
          error.error?.message ?? 'No se pudo registrar el pago.';
        this.cdr.markForCheck();
      },
    });
  }

  abrirMovimiento(): void {
    this.tipoMovimiento = 'Egreso';
    this.conceptoMovimiento = '';
    this.montoMovimiento = null;
    this.metodoMovimiento = 'Transferencia';
    this.fechaMovimiento = this.fechaHoraActual();
    this.mensajeFormulario = '';
    this.mostrarMovimiento = true;
  }

  cerrarMovimiento(): void {
    if (!this.guardando) {
      this.mostrarMovimiento = false;
    }
  }

  guardarMovimiento(): void {
    this.mensajeFormulario = '';

    const concepto = this.conceptoMovimiento.trim();
    const monto = Number(this.montoMovimiento);

    if (concepto.length < 3) {
      this.mensajeFormulario = 'Escribe un concepto válido.';
      return;
    }

    if (!Number.isFinite(monto) || monto <= 0) {
      this.mensajeFormulario =
        'Escribe un monto mayor que cero.';
      return;
    }

    const payload: RegistrarMovimientoCajaPayload = {
      tipo: this.tipoMovimiento,
      concepto,
      monto,
      metodoPago: this.metodoMovimiento,
      fechaMovimiento: this.fechaMovimiento,
    };

    this.guardando = true;

    this.pagosCajaApi.registrarMovimiento(payload).subscribe({
      next: () => {
        this.guardando = false;
        this.mostrarMovimiento = false;
        this.cargarDatos();
        this.cdr.markForCheck();
      },
      error: (error: HttpErrorResponse) => {
        console.error(error);
        this.guardando = false;
        this.mensajeFormulario =
          error.error?.message ??
          'No se pudo registrar el movimiento.';
        this.cdr.markForCheck();
      },
    });
  }

  claseMovimiento(tipo: string): string {
    return tipo.toLowerCase();
  }

  private fechaHoraActual(): string {
    const ahora = new Date();
    const anio = ahora.getFullYear();
    const mes = String(ahora.getMonth() + 1).padStart(2, '0');
    const dia = String(ahora.getDate()).padStart(2, '0');
    const hora = String(ahora.getHours()).padStart(2, '0');
    const minutos = String(ahora.getMinutes()).padStart(2, '0');

    return `${anio}-${mes}-${dia}T${hora}:${minutos}`;
  }
}
