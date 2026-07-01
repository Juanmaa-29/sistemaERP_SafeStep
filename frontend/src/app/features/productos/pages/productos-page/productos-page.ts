import { CommonModule } from '@angular/common';
import {
  ChangeDetectorRef,
  Component,
  OnInit,
  inject,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';

import { ProductosApi } from '../../../../core/services/productos-api';
import {
  CategoriaProducto,
  EstadoProducto,
  GuardarProductoPayload,
  ProductosRespuesta,
  RegistroProducto,
  ResumenProductos,
} from '../../../../core/models/productos';

@Component({
  selector: 'app-productos-page',
  imports: [CommonModule, FormsModule],
  templateUrl: './productos-page.html',
  styleUrl: './productos-page.scss',
})
export class ProductosPage implements OnInit {
  private readonly productosApi = inject(ProductosApi);
  private readonly cdr = inject(ChangeDetectorRef);

  productos: RegistroProducto[] = [];
  categorias: CategoriaProducto[] = [];

  resumen: ResumenProductos = {
    totalProductos: 0,
    productosActivos: 0,
    productosInactivos: 0,
    productosVenta: 0,
    componentes: 0,
  };

  cargando = true;
  guardando = false;
  cambiandoEstadoId: number | null = null;
  error = '';
  mensajeFormulario = '';

  buscar = '';
  categoriaFiltro = '';
  estadoFiltro = '';

  mostrarFormulario = false;
  idProductoEdicion: number | null = null;

  sku = '';
  nombre = '';
  descripcion = '';
  categoria: CategoriaProducto = 'Producto terminado';
  precioVenta = 0;
  costoUnitario = 0;
  stockMinimo = 0;
  ubicacion = 'Almacén de producto terminado';
  estado: EstadoProducto = 'Activo';

  ngOnInit(): void {
    this.cargarProductos();
  }

  cargarProductos(): void {
    this.cargando = true;
    this.error = '';

    this.productosApi
      .obtenerProductos(
        this.buscar,
        this.categoriaFiltro,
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
          this.error = 'No se pudo cargar el catálogo de productos.';
          this.cargando = false;
          this.cdr.markForCheck();
        },
      });
  }

  limpiarFiltros(): void {
    this.buscar = '';
    this.categoriaFiltro = '';
    this.estadoFiltro = '';
    this.cargarProductos();
  }

  abrirNuevoProducto(): void {
    this.limpiarFormulario();
    this.mostrarFormulario = true;
  }

  abrirEditarProducto(producto: RegistroProducto): void {
    this.idProductoEdicion = producto.idProducto;
    this.sku = producto.sku;
    this.nombre = producto.nombre;
    this.descripcion = producto.descripcion ?? '';
    this.categoria = producto.categoria;
    this.precioVenta = producto.precioVenta;
    this.costoUnitario = producto.costoUnitario;
    this.stockMinimo = producto.stockMinimo;
    this.ubicacion = producto.ubicacion;
    this.estado = producto.estado;
    this.mensajeFormulario = '';
    this.mostrarFormulario = true;
  }

  cerrarFormulario(): void {
    if (!this.guardando) {
      this.mostrarFormulario = false;
    }
  }

  cambiarCategoria(): void {
    const ubicacionesPredeterminadas = [
      'Almacén de componentes',
      'Almacén de producto terminado',
      'Almacén de accesorios',
      'Almacén de kits',
      'Almacén general',
      '',
    ];

    if (
      this.idProductoEdicion === null ||
      ubicacionesPredeterminadas.includes(this.ubicacion)
    ) {
      this.ubicacion = this.ubicacionSugerida(this.categoria);
    }
  }

  guardarProducto(): void {
    this.mensajeFormulario = '';

    const sku = this.sku.trim().toUpperCase();
    const nombre = this.nombre.trim();
    const precioVenta = Number(this.precioVenta);
    const costoUnitario = Number(this.costoUnitario);
    const stockMinimo = Number(this.stockMinimo);

    if (!/^[A-Z0-9-]{3,30}$/.test(sku)) {
      this.mensajeFormulario =
        'El SKU debe usar letras, números o guiones.';
      return;
    }

    if (nombre.length < 3) {
      this.mensajeFormulario =
        'Escribe un nombre válido para el producto.';
      return;
    }

    if (
      !Number.isFinite(precioVenta) ||
      precioVenta < 0 ||
      !Number.isFinite(costoUnitario) ||
      costoUnitario < 0
    ) {
      this.mensajeFormulario =
        'Revisa el precio de venta y el costo unitario.';
      return;
    }

    if (!Number.isInteger(stockMinimo) || stockMinimo < 0) {
      this.mensajeFormulario =
        'El stock mínimo debe ser un entero igual o mayor a cero.';
      return;
    }

    if (this.ubicacion.trim().length < 3) {
      this.mensajeFormulario =
        'Escribe una ubicación válida para el producto.';
      return;
    }

    const payload: GuardarProductoPayload = {
      sku,
      nombre,
      descripcion: this.descripcion.trim(),
      categoria: this.categoria,
      precioVenta,
      costoUnitario,
      stockMinimo,
      ubicacion: this.ubicacion.trim(),
      estado: this.estado,
    };

    this.guardando = true;

    const peticion = this.idProductoEdicion
      ? this.productosApi.actualizarProducto(
          this.idProductoEdicion,
          payload,
        )
      : this.productosApi.crearProducto(payload);

    peticion.subscribe({
      next: () => {
        this.guardando = false;
        this.mostrarFormulario = false;
        this.cargarProductos();
        this.cdr.markForCheck();
      },
      error: (error: HttpErrorResponse) => {
        console.error(error);
        this.guardando = false;
        this.mensajeFormulario =
          error.error?.message ??
          'No se pudo guardar el producto.';
        this.cdr.markForCheck();
      },
    });
  }

  cambiarEstadoProducto(producto: RegistroProducto): void {
    const nuevoEstado: EstadoProducto =
      producto.estado === 'Activo' ? 'Inactivo' : 'Activo';

    const accion =
      nuevoEstado === 'Activo' ? 'activar' : 'desactivar';

    const confirmado = window.confirm(
      `¿Deseas ${accion} el producto ${producto.nombre}?`,
    );

    if (!confirmado) {
      return;
    }

    this.cambiandoEstadoId = producto.idProducto;

    this.productosApi
      .cambiarEstado(producto.idProducto, nuevoEstado)
      .subscribe({
        next: () => {
          this.cambiandoEstadoId = null;
          this.cargarProductos();
          this.cdr.markForCheck();
        },
        error: (error: HttpErrorResponse) => {
          console.error(error);
          this.error =
            error.error?.message ??
            'No se pudo cambiar el estado del producto.';
          this.cambiandoEstadoId = null;
          this.cdr.markForCheck();
        },
      });
  }

  claseEstadoStock(producto: RegistroProducto): string {
    return producto.estadoStock.toLowerCase().replace(' ', '-');
  }

  claseEstadoProducto(producto: RegistroProducto): string {
    return producto.estado.toLowerCase();
  }

  etiquetaBotonEstado(producto: RegistroProducto): string {
    if (this.cambiandoEstadoId === producto.idProducto) {
      return 'Guardando...';
    }

    return producto.estado === 'Activo' ? 'Desactivar' : 'Activar';
  }

  private aplicarRespuesta(respuesta: ProductosRespuesta): void {
    this.productos = respuesta.productos;
    this.categorias = respuesta.categorias;
    this.resumen = respuesta.resumen;
  }

  private limpiarFormulario(): void {
    this.idProductoEdicion = null;
    this.sku = '';
    this.nombre = '';
    this.descripcion = '';
    this.categoria = 'Producto terminado';
    this.precioVenta = 0;
    this.costoUnitario = 0;
    this.stockMinimo = 0;
    this.ubicacion = 'Almacén de producto terminado';
    this.estado = 'Activo';
    this.mensajeFormulario = '';
  }

  private ubicacionSugerida(
    categoria: CategoriaProducto,
  ): string {
    switch (categoria) {
      case 'Componente':
        return 'Almacén de componentes';
      case 'Producto terminado':
        return 'Almacén de producto terminado';
      case 'Accesorio':
        return 'Almacén de accesorios';
      case 'Kit':
        return 'Almacén de kits';
    }
  }
}
