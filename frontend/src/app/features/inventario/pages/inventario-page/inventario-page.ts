import {
  ChangeDetectorRef,
  Component,
  OnInit,
  inject,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { forkJoin } from 'rxjs';

import { InventarioApi } from '../../../../core/services/inventario-api';
import {
  CatalogosInventario,
  CrearAjusteInventarioPayload,
  InventarioRespuesta,
  MovimientoInventario,
  MovimientosInventarioRespuesta,
  ProductoInventarioCatalogo,
  RegistroInventario,
  ResumenInventario,
  TipoMovimientoInventario,
} from '../../../../core/models/inventario';

@Component({
  selector: 'app-inventario-page',
  imports: [CommonModule, FormsModule],
  templateUrl: './inventario-page.html',
  styleUrl: './inventario-page.scss',
})
export class InventarioPage implements OnInit {
  private readonly inventarioApi = inject(InventarioApi);
  private readonly cdr = inject(ChangeDetectorRef);

  inventario: RegistroInventario[] = [];
  movimientos: MovimientoInventario[] = [];
  catalogos: CatalogosInventario = {
    categorias: [],
    productos: [],
  };

  resumen: ResumenInventario = {
    productosControlados: 0,
    unidadesTotales: 0,
    valorInventario: 0,
    productosStockBajo: 0,
    productosAgotados: 0,
  };

  vistaActiva: 'existencias' | 'movimientos' = 'existencias';

  cargando = true;
  guardando = false;
  error = '';
  mensajeFormulario = '';

  buscar = '';
  categoria = '';
  estadoStock = '';

  buscarMovimiento = '';
  tipoMovimientoFiltro = '';

  mostrarAjuste = false;
  idProductoAjuste: number | null = null;
  tipoMovimientoAjuste: TipoMovimientoInventario = 'Entrada';
  cantidadAjuste = 1;
  motivoAjuste = '';
  ubicacionAjuste = '';

  ngOnInit(): void {
    this.cargarModulo();
  }

  cargarModulo(): void {
    this.cargando = true;
    this.error = '';

    forkJoin({
      inventario: this.inventarioApi.obtenerInventario(
        this.buscar,
        this.categoria,
        this.estadoStock,
      ),
      movimientos: this.inventarioApi.obtenerMovimientos(
        this.buscarMovimiento,
        this.tipoMovimientoFiltro,
      ),
      catalogos: this.inventarioApi.obtenerCatalogos(),
    }).subscribe({
      next: ({ inventario, movimientos, catalogos }) => {
        this.aplicarInventario(inventario);
        this.aplicarMovimientos(movimientos);
        this.catalogos = catalogos;
        this.cargando = false;
        this.cdr.markForCheck();
      },
      error: (error) => {
        console.error(error);
        this.error = 'No se pudo cargar el módulo de inventario.';
        this.cargando = false;
        this.cdr.markForCheck();
      },
    });
  }

  cambiarVista(vista: 'existencias' | 'movimientos'): void {
    this.vistaActiva = vista;
  }

  buscarInventario(): void {
    this.cargando = true;
    this.error = '';

    this.inventarioApi
      .obtenerInventario(
        this.buscar,
        this.categoria,
        this.estadoStock,
      )
      .subscribe({
        next: (respuesta) => {
          this.aplicarInventario(respuesta);
          this.cargando = false;
          this.cdr.markForCheck();
        },
        error: (error) => {
          console.error(error);
          this.error = 'No se pudo filtrar el inventario.';
          this.cargando = false;
          this.cdr.markForCheck();
        },
      });
  }

  limpiarFiltrosInventario(): void {
    this.buscar = '';
    this.categoria = '';
    this.estadoStock = '';
    this.buscarInventario();
  }

  buscarMovimientos(): void {
    this.cargando = true;
    this.error = '';

    this.inventarioApi
      .obtenerMovimientos(
        this.buscarMovimiento,
        this.tipoMovimientoFiltro,
      )
      .subscribe({
        next: (respuesta) => {
          this.aplicarMovimientos(respuesta);
          this.cargando = false;
          this.cdr.markForCheck();
        },
        error: (error) => {
          console.error(error);
          this.error = 'No se pudieron filtrar los movimientos.';
          this.cargando = false;
          this.cdr.markForCheck();
        },
      });
  }

  limpiarFiltrosMovimientos(): void {
    this.buscarMovimiento = '';
    this.tipoMovimientoFiltro = '';
    this.buscarMovimientos();
  }

  abrirNuevoAjuste(registro?: RegistroInventario): void {
    this.limpiarFormularioAjuste();

    if (registro) {
      this.idProductoAjuste = registro.idProducto;
      this.ubicacionAjuste = registro.ubicacion;
    }

    this.mostrarAjuste = true;
  }

  cerrarAjuste(): void {
    if (!this.guardando) {
      this.mostrarAjuste = false;
    }
  }

  productoAjusteSeleccionado(): ProductoInventarioCatalogo | null {
    if (!this.idProductoAjuste) {
      return null;
    }

    return (
      this.catalogos.productos.find(
        (producto) =>
          producto.idProducto === Number(this.idProductoAjuste),
      ) ?? null
    );
  }

  actualizarUbicacionDesdeProducto(): void {
    const producto = this.productoAjusteSeleccionado();

    if (producto?.ubicacion) {
      this.ubicacionAjuste = producto.ubicacion;
    }
  }

  guardarAjuste(): void {
    this.mensajeFormulario = '';

    if (!this.idProductoAjuste) {
      this.mensajeFormulario = 'Selecciona un producto.';
      return;
    }

    const cantidad = Number(this.cantidadAjuste);
    const producto = this.productoAjusteSeleccionado();

    if (!producto) {
      this.mensajeFormulario = 'El producto seleccionado no existe.';
      return;
    }

    if (!Number.isInteger(cantidad) || cantidad <= 0) {
      this.mensajeFormulario =
        'La cantidad debe ser un número entero mayor a cero.';
      return;
    }

    if (
      this.tipoMovimientoAjuste === 'Salida' &&
      cantidad > producto.stockActual
    ) {
      this.mensajeFormulario =
        `Stock insuficiente. Disponible: ${producto.stockActual}.`;
      return;
    }

    if (this.motivoAjuste.trim().length < 3) {
      this.mensajeFormulario = 'Escribe el motivo del ajuste.';
      return;
    }

    const payload: CrearAjusteInventarioPayload = {
      idProducto: this.idProductoAjuste,
      tipoMovimiento: this.tipoMovimientoAjuste,
      cantidad,
      motivo: this.motivoAjuste.trim(),
      ubicacion: this.ubicacionAjuste.trim(),
    };

    this.guardando = true;

    this.inventarioApi.crearAjuste(payload).subscribe({
      next: () => {
        this.guardando = false;
        this.mostrarAjuste = false;
        this.cargarModulo();
        this.cdr.markForCheck();
      },
      error: (error) => {
        console.error(error);
        this.guardando = false;
        this.mensajeFormulario =
          error?.error?.message ??
          'No se pudo registrar el ajuste de inventario.';
        this.cdr.markForCheck();
      },
    });
  }

  claseEstado(estado: string): string {
    return estado.toLowerCase().replaceAll(' ', '-');
  }

  claseMovimiento(tipo: string): string {
    return tipo.toLowerCase();
  }

  referenciaMovimiento(movimiento: MovimientoInventario): string {
    if (!movimiento.referenciaTipo) {
      return 'Sin referencia';
    }

    return movimiento.referenciaId
      ? `${movimiento.referenciaTipo} #${movimiento.referenciaId}`
      : movimiento.referenciaTipo;
  }

  formatearMoneda(valor: number): string {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
      minimumFractionDigits: 2,
    }).format(valor);
  }

  private aplicarInventario(respuesta: InventarioRespuesta): void {
    this.inventario = respuesta.inventario;
    this.resumen = respuesta.resumen;
  }

  private aplicarMovimientos(
    respuesta: MovimientosInventarioRespuesta,
  ): void {
    this.movimientos = respuesta.movimientos;
  }

  private limpiarFormularioAjuste(): void {
    this.idProductoAjuste = null;
    this.tipoMovimientoAjuste = 'Entrada';
    this.cantidadAjuste = 1;
    this.motivoAjuste = '';
    this.ubicacionAjuste = '';
    this.mensajeFormulario = '';
  }
}
