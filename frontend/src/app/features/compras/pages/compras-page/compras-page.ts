import {
  ChangeDetectorRef,
  Component,
  OnInit,
  inject,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { forkJoin } from 'rxjs';

import { ComprasApi } from '../../../../core/services/compras-api';
import {
  CatalogosCompras,
  Compra,
  CrearCompraPayload,
  ProductoCompraCatalogo,
  ResumenCompras,
} from '../../../../core/models/compras';

interface LineaCompraFormulario {
  producto: ProductoCompraCatalogo;
  cantidad: number;
  costoUnitario: number;
  subtotal: number;
}

@Component({
  selector: 'app-compras-page',
  imports: [CommonModule, FormsModule],
  templateUrl: './compras-page.html',
  styleUrl: './compras-page.scss',
})
export class ComprasPage implements OnInit {
  private readonly comprasApi = inject(ComprasApi);
  private readonly cdr = inject(ChangeDetectorRef);

  compras: Compra[] = [];
  catalogos: CatalogosCompras = {
    proveedores: [],
    productos: [],
  };

  resumen: ResumenCompras = {
    cantidadCompras: 0,
    montoComprado: 0,
    montoRecibido: 0,
    montoPendiente: 0,
  };

  cargando = true;
  guardando = false;
  recibiendo = false;
  error = '';
  mensajeFormulario = '';
  mensajeRecepcion = '';

  buscar = '';
  estadoFiltro = '';

  mostrarFormulario = false;
  mostrarDetalle = false;
  mostrarRecepcion = false;

  compraSeleccionada: Compra | null = null;
  compraARecibir: Compra | null = null;

  idProveedor: number | null = null;
  estadoCompra: 'Pendiente' | 'Recibida' = 'Pendiente';
  metodoPago = 'Transferencia';
  observaciones = '';

  idProducto: number | null = null;
  cantidadProducto = 1;
  costoProducto = 0;
  lineas: LineaCompraFormulario[] = [];

  metodoPagoRecepcion = 'Transferencia';

  ngOnInit(): void {
    this.cargarModulo();
  }

  cargarModulo(): void {
    this.cargando = true;
    this.error = '';

    forkJoin({
      compras: this.comprasApi.obtenerCompras(
        this.buscar,
        this.estadoFiltro,
      ),
      catalogos: this.comprasApi.obtenerCatalogos(),
    }).subscribe({
      next: ({ compras, catalogos }) => {
        this.compras = compras.compras;
        this.resumen = compras.resumen;
        this.catalogos = catalogos;
        this.cargando = false;
        this.cdr.markForCheck();
      },
      error: (error) => {
        console.error(error);
        this.error = 'No se pudo cargar el módulo de compras.';
        this.cargando = false;
        this.cdr.markForCheck();
      },
    });
  }

  buscarCompras(): void {
    this.cargando = true;
    this.error = '';

    this.comprasApi
      .obtenerCompras(this.buscar, this.estadoFiltro)
      .subscribe({
        next: (respuesta) => {
          this.compras = respuesta.compras;
          this.resumen = respuesta.resumen;
          this.cargando = false;
          this.cdr.markForCheck();
        },
        error: (error) => {
          console.error(error);
          this.error = 'No se pudieron filtrar las compras.';
          this.cargando = false;
          this.cdr.markForCheck();
        },
      });
  }

  limpiarFiltros(): void {
    this.buscar = '';
    this.estadoFiltro = '';
    this.buscarCompras();
  }

  abrirNuevaCompra(): void {
    this.limpiarFormulario();
    this.mostrarFormulario = true;
  }

  cerrarFormulario(): void {
    if (!this.guardando) {
      this.mostrarFormulario = false;
    }
  }

  seleccionarProducto(): void {
    const producto = this.catalogos.productos.find(
      (item) => item.idProducto === Number(this.idProducto),
    );

    this.costoProducto = producto
      ? Number(producto.costoUnitario)
      : 0;
  }

  agregarProducto(): void {
    this.mensajeFormulario = '';

    if (!this.idProducto) {
      this.mensajeFormulario = 'Selecciona un producto.';
      return;
    }

    const producto = this.catalogos.productos.find(
      (item) => item.idProducto === Number(this.idProducto),
    );

    const cantidad = Number(this.cantidadProducto);
    const costoUnitario = Number(this.costoProducto);

    if (!producto) {
      this.mensajeFormulario = 'El producto seleccionado no existe.';
      return;
    }

    if (!Number.isInteger(cantidad) || cantidad <= 0) {
      this.mensajeFormulario = 'La cantidad debe ser mayor a cero.';
      return;
    }

    if (!Number.isFinite(costoUnitario) || costoUnitario <= 0) {
      this.mensajeFormulario = 'El costo debe ser mayor a cero.';
      return;
    }

    const existente = this.lineas.some(
      (linea) => linea.producto.idProducto === producto.idProducto,
    );

    if (existente) {
      this.mensajeFormulario =
        'Ese producto ya fue agregado. Elimínalo para cambiarlo.';
      return;
    }

    this.lineas = [
      ...this.lineas,
      {
        producto,
        cantidad,
        costoUnitario,
        subtotal: cantidad * costoUnitario,
      },
    ];

    this.idProducto = null;
    this.cantidadProducto = 1;
    this.costoProducto = 0;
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

  guardarCompra(): void {
    this.mensajeFormulario = '';

    if (!this.idProveedor) {
      this.mensajeFormulario = 'Selecciona un proveedor.';
      return;
    }

    if (this.lineas.length === 0) {
      this.mensajeFormulario = 'Agrega al menos un producto.';
      return;
    }

    if (this.estadoCompra === 'Recibida' && !this.metodoPago) {
      this.mensajeFormulario = 'Selecciona el método de pago.';
      return;
    }

    const payload: CrearCompraPayload = {
      idProveedor: this.idProveedor,
      estado: this.estadoCompra,
      metodoPago:
        this.estadoCompra === 'Recibida'
          ? this.metodoPago
          : null,
      observaciones: this.observaciones,
      detalles: this.lineas.map((linea) => ({
        idProducto: linea.producto.idProducto,
        cantidad: linea.cantidad,
        costoUnitario: linea.costoUnitario,
      })),
    };

    this.guardando = true;

    this.comprasApi.crearCompra(payload).subscribe({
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
          'No se pudo registrar la compra.';
        this.cdr.markForCheck();
      },
    });
  }

  verDetalle(compra: Compra): void {
    this.compraSeleccionada = compra;
    this.mostrarDetalle = true;
  }

  cerrarDetalle(): void {
    this.mostrarDetalle = false;
    this.compraSeleccionada = null;
  }

  abrirRecepcion(compra: Compra): void {
    this.compraARecibir = compra;
    this.metodoPagoRecepcion = 'Transferencia';
    this.mensajeRecepcion = '';
    this.mostrarRecepcion = true;
  }

  cerrarRecepcion(): void {
    if (!this.recibiendo) {
      this.mostrarRecepcion = false;
      this.compraARecibir = null;
    }
  }

  confirmarRecepcion(): void {
    this.mensajeRecepcion = '';

    if (!this.compraARecibir) {
      return;
    }

    if (!this.metodoPagoRecepcion) {
      this.mensajeRecepcion = 'Selecciona un método de pago.';
      return;
    }

    this.recibiendo = true;

    this.comprasApi
      .recibirCompra(this.compraARecibir.idCompra, {
        metodoPago: this.metodoPagoRecepcion,
      })
      .subscribe({
        next: () => {
          this.recibiendo = false;
          this.mostrarRecepcion = false;
          this.compraARecibir = null;
          this.cargarModulo();
          this.cdr.markForCheck();
        },
        error: (error) => {
          console.error(error);
          this.recibiendo = false;
          this.mensajeRecepcion =
            error?.error?.message ??
            'No se pudo recibir la compra.';
          this.cdr.markForCheck();
        },
      });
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
    this.idProveedor = null;
    this.estadoCompra = 'Pendiente';
    this.metodoPago = 'Transferencia';
    this.observaciones = '';
    this.idProducto = null;
    this.cantidadProducto = 1;
    this.costoProducto = 0;
    this.lineas = [];
    this.mensajeFormulario = '';
  }
}
