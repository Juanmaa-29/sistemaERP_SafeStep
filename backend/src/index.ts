import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import { PrismaClient } from '../generated/prisma/client.js';       //en esta linea le agreggue el .js al final del path para que no me de error


type VentaDiariaRaw = {
  fecha: string;
  total: unknown;
};

type ProductoVendidoRaw = {
  producto: string;
  unidades: unknown;
  total: unknown;
};

type MetodoPagoRaw = {
  metodo: string;
  total: unknown;
};

type IncidenciaEstadoRaw = {
  estado: string;
  cantidad: unknown;
};

const adapter = new PrismaMariaDb({
  host: process.env.DATABASE_HOST,
  user: process.env.DATABASE_USER,
  password: process.env.DATABASE_PASSWORD,
  database: process.env.DATABASE_NAME,
  connectionLimit: 5,
});

const prisma = new PrismaClient({ adapter });

const app = express();

app.use(
  cors({
    origin: process.env.FRONTEND_URL ?? 'http://localhost:4200',
  }),
);

app.use(express.json());

app.get('/api/health', async (_req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;

    res.json({
      ok: true,
      message: 'Backend de SafeStep funcionando',
      database: 'MySQL conectado correctamente',
    });
  } catch (error) {
    console.error('Error de conexión:', error);

    res.status(500).json({
      ok: false,
      message: 'No se pudo conectar con MySQL',
    });
  }
});

const port = Number(process.env.PORT ?? 4000);




type ResultadoNumerico = {
  total: bigint | number | string | null;
};



/*****DASHBORD******** */

app.get('/api/dashboard/resumen', async (_req, res) => {
  try {
    const ahora = new Date();

    const inicioMes = new Date(
      ahora.getFullYear(),
      ahora.getMonth(),
      1,
    );

    const inicioSiguienteMes = new Date(
      ahora.getFullYear(),
      ahora.getMonth() + 1,
      1,
    );

    const filtroMes = {
      gte: inicioMes,
      lt: inicioSiguienteMes,
    };

    const [
      ventasMesResultado,
      cantidadVentasMes,
      comprasMesResultado,
      ingresosMesResultado,
      egresosMesResultado,
      ingresosTotalesResultado,
      egresosTotalesResultado,
      clientesActivos,
      productosActivos,
      incidenciasPendientes,
      unidadesVendidasResultado,
      stockBajoResultado,
    ] = await Promise.all([
      prisma.ventas.aggregate({
        _sum: {
          total: true,
        },
        where: {
          estado_venta: 'Confirmada',
          fecha_venta: filtroMes,
        },
      }),

      prisma.ventas.count({
        where: {
          estado_venta: 'Confirmada',
          fecha_venta: filtroMes,
        },
      }),

      prisma.compras.aggregate({
        _sum: {
          total: true,
        },
        where: {
          estado: {
            not: 'Cancelada',
          },
          fecha_compra: filtroMes,
        },
      }),

      prisma.movimientos_caja.aggregate({
        _sum: {
          monto: true,
        },
        where: {
          tipo: 'Ingreso',
          estado: 'Confirmado',
          fecha_movimiento: filtroMes,
        },
      }),

      prisma.movimientos_caja.aggregate({
        _sum: {
          monto: true,
        },
        where: {
          tipo: 'Egreso',
          estado: 'Confirmado',
          fecha_movimiento: filtroMes,
        },
      }),

      prisma.movimientos_caja.aggregate({
        _sum: {
          monto: true,
        },
        where: {
          tipo: 'Ingreso',
          estado: 'Confirmado',
        },
      }),

      prisma.movimientos_caja.aggregate({
        _sum: {
          monto: true,
        },
        where: {
          tipo: 'Egreso',
          estado: 'Confirmado',
        },
      }),

      prisma.clientes.count({
        where: {
          estado: 'Activo',
        },
      }),

      prisma.productos.count({
        where: {
          estado: 'Activo',
        },
      }),

      prisma.incidencias_soporte.count({
        where: {
          estado: {
            not: 'Cerrada',
          },
        },
      }),

      prisma.$queryRaw<ResultadoNumerico[]>`
        SELECT COALESCE(SUM(dv.cantidad), 0) AS total
        FROM detalle_ventas AS dv
        INNER JOIN ventas AS v
          ON v.id_venta = dv.id_venta
        WHERE v.estado_venta = 'Confirmada'
          AND v.fecha_venta >= ${inicioMes}
          AND v.fecha_venta < ${inicioSiguienteMes}
      `,

      prisma.$queryRaw<ResultadoNumerico[]>`
        SELECT COUNT(*) AS total
        FROM inventario AS i
        INNER JOIN productos AS p
          ON p.id_producto = i.id_producto
        WHERE p.estado = 'Activo'
          AND i.stock_actual <= p.stock_minimo
      `,
    ]);

    const ventasMes = Number(
      ventasMesResultado._sum.total ?? 0,
    );

    const comprasMes = Number(
      comprasMesResultado._sum.total ?? 0,
    );

    const ingresosMes = Number(
      ingresosMesResultado._sum.monto ?? 0,
    );

    const gastosMes = Number(
      egresosMesResultado._sum.monto ?? 0,
    );

    const ingresosTotales = Number(
      ingresosTotalesResultado._sum.monto ?? 0,
    );

    const egresosTotales = Number(
      egresosTotalesResultado._sum.monto ?? 0,
    );

    const unidadesVendidasMes = Number(
      unidadesVendidasResultado[0]?.total ?? 0,
    );

    const productosStockBajo = Number(
      stockBajoResultado[0]?.total ?? 0,
    );

    const saldoCaja = ingresosTotales - egresosTotales;

    const ticketPromedioMes =
      cantidadVentasMes > 0
        ? ventasMes / cantidadVentasMes
        : 0;

    res.json({
      periodo: {
        desde: inicioMes,
        hasta: inicioSiguienteMes,
      },
      ventasMes,
      ingresosMes,
      gastosMes,
      comprasMes,
      saldoCaja,
      unidadesVendidasMes,
      ticketPromedioMes,
      clientesActivos,
      productosActivos,
      incidenciasPendientes,
      productosStockBajo,
    });
  } catch (error) {
    console.error('Error al obtener el dashboard:', error);

    res.status(500).json({
      ok: false,
      message: 'No se pudo obtener el resumen del dashboard',
    });
  }
});




app.get('/api/dashboard/graficas', async (_req, res) => {
  try {
    const ahora = new Date();

    const inicioMes = new Date(
      ahora.getFullYear(),
      ahora.getMonth(),
      1,
    );

    const inicioSiguienteMes = new Date(
      ahora.getFullYear(),
      ahora.getMonth() + 1,
      1,
    );

    const [
      ventasDiariasRaw,
      productosMasVendidosRaw,
      metodosPagoRaw,
      incidenciasPorEstadoRaw,
    ] = await Promise.all([
      prisma.$queryRaw<VentaDiariaRaw[]>`
        SELECT
          DATE_FORMAT(v.fecha_venta, '%Y-%m-%d') AS fecha,
          COALESCE(SUM(v.total), 0) AS total
        FROM ventas AS v
        WHERE v.estado_venta = 'Confirmada'
          AND v.fecha_venta >= ${inicioMes}
          AND v.fecha_venta < ${inicioSiguienteMes}
        GROUP BY DATE(v.fecha_venta)
        ORDER BY DATE(v.fecha_venta)
      `,

      prisma.$queryRaw<ProductoVendidoRaw[]>`
        SELECT
          p.nombre AS producto,
          COALESCE(SUM(dv.cantidad), 0) AS unidades,
          COALESCE(SUM(dv.subtotal), 0) AS total
        FROM detalle_ventas AS dv
        INNER JOIN ventas AS v
          ON v.id_venta = dv.id_venta
        INNER JOIN productos AS p
          ON p.id_producto = dv.id_producto
        WHERE v.estado_venta = 'Confirmada'
          AND v.fecha_venta >= ${inicioMes}
          AND v.fecha_venta < ${inicioSiguienteMes}
        GROUP BY
          p.id_producto,
          p.nombre
        ORDER BY unidades DESC
        LIMIT 5
      `,

      prisma.$queryRaw<MetodoPagoRaw[]>`
        SELECT
          pg.metodo_pago AS metodo,
          COALESCE(SUM(pg.monto), 0) AS total
        FROM pagos AS pg
        WHERE pg.estado = 'Confirmado'
          AND pg.fecha_pago >= ${inicioMes}
          AND pg.fecha_pago < ${inicioSiguienteMes}
        GROUP BY pg.metodo_pago
        ORDER BY total DESC
      `,

      prisma.$queryRaw<IncidenciaEstadoRaw[]>`
        SELECT
          i.estado,
          COUNT(*) AS cantidad
        FROM incidencias_soporte AS i
        GROUP BY i.estado
        ORDER BY FIELD(
          i.estado,
          'Abierta',
          'En proceso',
          'Cerrada'
        )
      `,
    ]);

    const ventasDiarias = ventasDiariasRaw.map((registro) => ({
      fecha: registro.fecha,
      total: Number(registro.total ?? 0),
    }));

    const productosMasVendidos =
      productosMasVendidosRaw.map((registro) => ({
        producto: registro.producto,
        unidades: Number(registro.unidades ?? 0),
        total: Number(registro.total ?? 0),
      }));

    const metodosPago = metodosPagoRaw.map((registro) => ({
      metodo: registro.metodo,
      total: Number(registro.total ?? 0),
    }));

    const incidenciasPorEstado =
      incidenciasPorEstadoRaw.map((registro) => ({
        estado: registro.estado,
        cantidad: Number(registro.cantidad ?? 0),
      }));

    res.json({
      periodo: {
        desde: inicioMes,
        hasta: inicioSiguienteMes,
      },
      ventasDiarias,
      productosMasVendidos,
      metodosPago,
      incidenciasPorEstado,
    });
  } catch (error) {
    console.error(
      'Error al obtener las gráficas del dashboard:',
      error,
    );

    res.status(500).json({
      ok: false,
      message:
        'No se pudieron obtener las gráficas del dashboard',
    });
  }
});







/**************************VENTAS*************************** */



app.get('/api/ventas/catalogos', async (_req, res) => {
  try {
    const [clientes, productos] = await Promise.all([
      prisma.clientes.findMany({
        where: { estado: 'Activo' },
        select: {
          id_cliente: true,
          nombre: true,
          tipo_cliente: true,
        },
        orderBy: { nombre: 'asc' },
      }),

      prisma.productos.findMany({
        where: {
          estado: 'Activo',
          categoria: { not: 'Componente' },
        },
        include: { inventario: true },
        orderBy: { nombre: 'asc' },
      }),
    ]);

    res.json({
      clientes: clientes.map((cliente) => ({
        idCliente: cliente.id_cliente,
        nombre: cliente.nombre,
        tipoCliente: cliente.tipo_cliente,
      })),

      productos: productos
        .map((producto) => ({
          idProducto: producto.id_producto,
          sku: producto.sku,
          nombre: producto.nombre,
          categoria: producto.categoria,
          precioVenta: Number(producto.precio_venta),
          stockActual: Number(producto.inventario?.stock_actual ?? 0),
        }))
        .filter((producto) => producto.stockActual > 0),
    });
  } catch (error) {
    console.error('Error al cargar catálogos de ventas:', error);

    res.status(500).json({
      message: 'No se pudieron cargar clientes y productos',
    });
  }
});

app.get('/api/ventas', async (req, res) => {
  try {
    const buscar = String(req.query.buscar ?? '').trim();
    const estadoPago = String(req.query.estadoPago ?? '').trim();

    const where: any = {};

    if (estadoPago) {
      where.estado_pago = estadoPago;
    }

    if (buscar) {
      const idBuscado = Number(buscar);

      where.OR = [
        ...(Number.isInteger(idBuscado) && idBuscado > 0
          ? [{ id_venta: idBuscado }]
          : []),
        {
          clientes: {
            is: {
              nombre: {
                contains: buscar,
              },
            },
          },
        },
      ];
    }

    const registros = await prisma.ventas.findMany({
      where,
      include: {
        clientes: {
          select: {
            id_cliente: true,
            nombre: true,
            tipo_cliente: true,
          },
        },
        detalle_ventas: {
          include: {
            productos: {
              select: {
                id_producto: true,
                sku: true,
                nombre: true,
              },
            },
          },
        },
        pagos: true,
      },
      orderBy: {
        fecha_venta: 'desc',
      },
    });

    const ventas = registros.map((venta) => {
      const total = Number(venta.total);

      const totalPagado = venta.pagos
        .filter((pago) => pago.estado === 'Confirmado')
        .reduce((suma, pago) => suma + Number(pago.monto), 0);

      return {
        idVenta: venta.id_venta,
        fechaVenta: venta.fecha_venta,
        cliente: {
          idCliente: venta.clientes.id_cliente,
          nombre: venta.clientes.nombre,
          tipoCliente: venta.clientes.tipo_cliente,
        },
        total,
        condicionPago: venta.condicion_pago,
        metodoPago: venta.metodo_pago,
        estadoVenta: venta.estado_venta,
        estadoPago: venta.estado_pago,
        fechaVencimiento: venta.fecha_vencimiento,
        observaciones: venta.observaciones,
        totalPagado,
        saldoPendiente: Math.max(total - totalPagado, 0),
        detalles: venta.detalle_ventas.map((detalle) => ({
          idDetalleVenta: detalle.id_detalle_venta,
          idProducto: detalle.productos.id_producto,
          sku: detalle.productos.sku,
          producto: detalle.productos.nombre,
          cantidad: detalle.cantidad,
          precioUnitario: Number(detalle.precio_unitario),
          subtotal: Number(detalle.subtotal),
        })),
      };
    });

    const resumen = ventas.reduce(
      (acumulado, venta) => {
        acumulado.cantidadVentas += 1;
        acumulado.montoVendido += venta.total;
        acumulado.totalCobrado += venta.totalPagado;
        acumulado.totalPendiente += venta.saldoPendiente;
        return acumulado;
      },
      {
        cantidadVentas: 0,
        montoVendido: 0,
        totalCobrado: 0,
        totalPendiente: 0,
      },
    );

    res.json({ resumen, ventas });
  } catch (error) {
    console.error('Error al consultar ventas:', error);

    res.status(500).json({
      message: 'No se pudieron consultar las ventas',
    });
  }
});

app.post('/api/ventas', async (req, res) => {
  try {
    const {
      idCliente,
      condicionPago,
      metodoPago,
      fechaVencimiento,
      observaciones,
      detalles,
    } = req.body ?? {};

    const clienteId = Number(idCliente);

    if (!Number.isInteger(clienteId) || clienteId <= 0) {
      return res.status(400).json({
        message: 'Selecciona un cliente válido',
      });
    }

    if (!Array.isArray(detalles) || detalles.length === 0) {
      return res.status(400).json({
        message: 'Agrega al menos un producto a la venta',
      });
    }

    const esCredito =
      condicionPago === 'Credito' || condicionPago === 'Crédito';

    const condicionNormalizada = esCredito ? 'Crédito' : 'Contado';

    if (!esCredito && !metodoPago) {
      return res.status(400).json({
        message: 'Selecciona el método de pago',
      });
    }

    // Agrupa productos repetidos para evitar duplicados en detalle_ventas.
    const cantidadesPorProducto = new Map<number, number>();

    for (const detalle of detalles) {
      const idProducto = Number(detalle.idProducto);
      const cantidad = Number(detalle.cantidad);

      if (
        !Number.isInteger(idProducto) ||
        idProducto <= 0 ||
        !Number.isInteger(cantidad) ||
        cantidad <= 0
      ) {
        return res.status(400).json({
          message: 'Hay productos o cantidades inválidas',
        });
      }

      cantidadesPorProducto.set(
        idProducto,
        (cantidadesPorProducto.get(idProducto) ?? 0) + cantidad,
      );
    }

    const detallesNormalizados = Array.from(
      cantidadesPorProducto,
      ([idProducto, cantidad]) => ({ idProducto, cantidad }),
    );

    const resultado = await prisma.$transaction(async (tx) => {
      const cliente = await tx.clientes.findFirst({
        where: {
          id_cliente: clienteId,
          estado: 'Activo',
        },
      });

      if (!cliente) {
        throw new Error('El cliente no existe o está inactivo');
      }

      const idsProductos = detallesNormalizados.map(
        (detalle) => detalle.idProducto,
      );

      const productos = await tx.productos.findMany({
        where: {
          id_producto: { in: idsProductos },
          estado: 'Activo',
        },
        include: {
          inventario: true,
        },
      });

      if (productos.length !== idsProductos.length) {
        throw new Error('Uno o más productos no están disponibles');
      }

      const lineas = detallesNormalizados.map((detalle) => {
        const producto = productos.find(
          (item) => item.id_producto === detalle.idProducto,
        );

        if (!producto) {
          throw new Error('No se encontró uno de los productos');
        }

        const stockActual = Number(producto.inventario?.stock_actual ?? 0);

        if (stockActual < detalle.cantidad) {
          throw new Error(
            `Stock insuficiente para ${producto.nombre}. Disponible: ${stockActual}`,
          );
        }

        const precioUnitario = Number(producto.precio_venta);

        return {
          idProducto: producto.id_producto,
          nombre: producto.nombre,
          cantidad: detalle.cantidad,
          precioUnitario,
          subtotal: precioUnitario * detalle.cantidad,
        };
      });

      const total = lineas.reduce(
        (suma, linea) => suma + linea.subtotal,
        0,
      );

      const fechaVenta = new Date();
      let vencimiento: Date | null = null;

      if (esCredito) {
        vencimiento = fechaVencimiento
          ? new Date(`${fechaVencimiento}T12:00:00`)
          : new Date(
              fechaVenta.getFullYear(),
              fechaVenta.getMonth(),
              fechaVenta.getDate() + 30,
              12,
            );
      }

      const venta = await tx.ventas.create({
        data: {
          id_cliente: clienteId,
          fecha_venta: fechaVenta,
          total,
          condicion_pago: condicionNormalizada,
          metodo_pago: esCredito ? null : String(metodoPago),
          estado_venta: 'Confirmada',
          estado_pago: esCredito ? 'Pendiente' : 'Pagada',
          fecha_vencimiento: vencimiento,
          observaciones: observaciones
            ? String(observaciones).trim().slice(0, 255)
            : null,
        },
      });

      await tx.detalle_ventas.createMany({
        data: lineas.map((linea) => ({
          id_venta: venta.id_venta,
          id_producto: linea.idProducto,
          cantidad: linea.cantidad,
          precio_unitario: linea.precioUnitario,
          subtotal: linea.subtotal,
        })),
      });

      for (const linea of lineas) {
        const actualizacion = await tx.inventario.updateMany({
          where: {
            id_producto: linea.idProducto,
            stock_actual: {
              gte: linea.cantidad,
            },
          },
          data: {
            stock_actual: {
              decrement: linea.cantidad,
            },
            ultima_actualizacion: fechaVenta,
          },
        });

        if (actualizacion.count !== 1) {
          throw new Error(
            `El inventario cambió. Revisa el stock de ${linea.nombre}`,
          );
        }

        await tx.movimientos_inventario.create({
          data: {
            id_producto: linea.idProducto,
            tipo_movimiento: 'Salida',
            cantidad: linea.cantidad,
            fecha_movimiento: fechaVenta,
            motivo: `Venta #${venta.id_venta}`,
            referencia_tipo: 'Venta',
            referencia_id: venta.id_venta,
          },
        });
      }

      if (!esCredito) {
        await tx.pagos.create({
          data: {
            id_venta: venta.id_venta,
            fecha_pago: fechaVenta,
            monto: total,
            metodo_pago: String(metodoPago),
            referencia: `Pago de venta #${venta.id_venta}`,
            estado: 'Confirmado',
          },
        });

        await tx.movimientos_caja.create({
          data: {
            tipo: 'Ingreso',
            concepto: `Cobro de venta #${venta.id_venta}`,
            monto: total,
            metodo_pago: String(metodoPago),
            fecha_movimiento: fechaVenta,
            referencia_tipo: 'Pago venta',
            referencia_id: venta.id_venta,
            estado: 'Confirmado',
          },
        });
      }

      return {
        idVenta: venta.id_venta,
        total,
        estadoPago: esCredito ? 'Pendiente' : 'Pagada',
      };
    });

    res.status(201).json({
      message: 'Venta registrada correctamente',
      venta: resultado,
    });
  } catch (error) {
    console.error('Error al registrar venta:', error);

    res.status(400).json({
      message:
        error instanceof Error
          ? error.message
          : 'No se pudo registrar la venta',
    });
  }
});





/**************COMPRAS*************** */

const metodosPagoCompraPermitidos = [
  'Efectivo',
  'Tarjeta',
  'Transferencia',
  'Otro',
];

function ubicacionPorCategoria(categoria: string): string {
  const valor = categoria.toLowerCase();

  if (valor.includes('componente')) {
    return 'Almacén de componentes';
  }

  if (valor.includes('accesorio')) {
    return 'Almacén de accesorios';
  }

  return 'Almacén principal';
}

app.get('/api/compras/catalogos', async (_req, res) => {
  try {
    const [proveedores, productos] = await Promise.all([
      prisma.proveedores.findMany({
        where: { estado: 'Activo' },
        select: {
          id_proveedor: true,
          nombre: true,
          producto_suministrado: true,
        },
        orderBy: { nombre: 'asc' },
      }),

      prisma.productos.findMany({
        where: { estado: 'Activo' },
        include: { inventario: true },
        orderBy: { nombre: 'asc' },
      }),
    ]);

    res.json({
      proveedores: proveedores.map((proveedor) => ({
        idProveedor: proveedor.id_proveedor,
        nombre: proveedor.nombre,
        productoSuministrado: proveedor.producto_suministrado,
      })),

      productos: productos.map((producto) => ({
        idProducto: producto.id_producto,
        sku: producto.sku,
        nombre: producto.nombre,
        categoria: producto.categoria,
        costoUnitario: Number(producto.costo_unitario),
        stockActual: Number(producto.inventario?.stock_actual ?? 0),
      })),
    });
  } catch (error) {
    console.error('Error al cargar catálogos de compras:', error);

    res.status(500).json({
      message: 'No se pudieron cargar proveedores y productos',
    });
  }
});

app.get('/api/compras', async (req, res) => {
  try {
    const buscar = String(req.query.buscar ?? '').trim();
    const estado = String(req.query.estado ?? '').trim();

    const where: any = {};

    if (estado) {
      where.estado = estado;
    }

    if (buscar) {
      const idBuscado = Number(buscar);

      where.OR = [
        ...(Number.isInteger(idBuscado) && idBuscado > 0
          ? [{ id_compra: idBuscado }]
          : []),
        {
          proveedores: {
            is: {
              nombre: {
                contains: buscar,
              },
            },
          },
        },
      ];
    }

    const registros = await prisma.compras.findMany({
      where,
      include: {
        proveedores: {
          select: {
            id_proveedor: true,
            nombre: true,
            producto_suministrado: true,
          },
        },
        detalle_compras: {
          include: {
            productos: {
              select: {
                id_producto: true,
                sku: true,
                nombre: true,
                categoria: true,
              },
            },
          },
        },
      },
      orderBy: {
        fecha_compra: 'desc',
      },
    });

    const idsCompras = registros.map((compra) => compra.id_compra);

    const egresos = idsCompras.length
      ? await prisma.movimientos_caja.findMany({
          where: {
            tipo: 'Egreso',
            estado: 'Confirmado',
            referencia_tipo: 'Pago compra',
            referencia_id: { in: idsCompras },
          },
          select: {
            referencia_id: true,
            monto: true,
            metodo_pago: true,
          },
        })
      : [];

    const pagosPorCompra = new Map<
      number,
      { total: number; metodo: string | null }
    >();

    for (const egreso of egresos) {
      if (!egreso.referencia_id) {
        continue;
      }

      const actual = pagosPorCompra.get(egreso.referencia_id) ?? {
        total: 0,
        metodo: null,
      };

      actual.total += Number(egreso.monto);
      actual.metodo = egreso.metodo_pago;
      pagosPorCompra.set(egreso.referencia_id, actual);
    }

    const compras = registros.map((compra) => {
      const pago = pagosPorCompra.get(compra.id_compra);

      return {
        idCompra: compra.id_compra,
        fechaCompra: compra.fecha_compra,
        fechaRecepcion: compra.fecha_recepcion,
        proveedor: {
          idProveedor: compra.proveedores.id_proveedor,
          nombre: compra.proveedores.nombre,
          productoSuministrado:
            compra.proveedores.producto_suministrado,
        },
        total: Number(compra.total),
        estado: compra.estado,
        observaciones: compra.observaciones,
        totalPagado: pago?.total ?? 0,
        metodoPago: pago?.metodo ?? null,
        detalles: compra.detalle_compras.map((detalle) => ({
          idDetalleCompra: detalle.id_detalle_compra,
          idProducto: detalle.productos.id_producto,
          sku: detalle.productos.sku,
          producto: detalle.productos.nombre,
          categoria: detalle.productos.categoria,
          cantidad: detalle.cantidad,
          costoUnitario: Number(detalle.costo_unitario),
          subtotal: Number(detalle.subtotal),
        })),
      };
    });

    const resumen = compras.reduce(
      (acumulado, compra) => {
        acumulado.cantidadCompras += 1;

        if (compra.estado !== 'Cancelada') {
          acumulado.montoComprado += compra.total;
        }

        if (compra.estado === 'Recibida') {
          acumulado.montoRecibido += compra.total;
        }

        if (compra.estado === 'Pendiente') {
          acumulado.montoPendiente += compra.total;
        }

        return acumulado;
      },
      {
        cantidadCompras: 0,
        montoComprado: 0,
        montoRecibido: 0,
        montoPendiente: 0,
      },
    );

    res.json({ resumen, compras });
  } catch (error) {
    console.error('Error al consultar compras:', error);

    res.status(500).json({
      message: 'No se pudieron consultar las compras',
    });
  }
});

app.post('/api/compras', async (req, res) => {
  try {
    const {
      idProveedor,
      estado,
      metodoPago,
      observaciones,
      detalles,
    } = req.body ?? {};

    const proveedorId = Number(idProveedor);
    const estadoNormalizado =
      estado === 'Recibida' ? 'Recibida' : 'Pendiente';

    if (!Number.isInteger(proveedorId) || proveedorId <= 0) {
      return res.status(400).json({
        message: 'Selecciona un proveedor válido',
      });
    }

    if (!Array.isArray(detalles) || detalles.length === 0) {
      return res.status(400).json({
        message: 'Agrega al menos un producto a la compra',
      });
    }

    if (
      estadoNormalizado === 'Recibida' &&
      !metodosPagoCompraPermitidos.includes(String(metodoPago))
    ) {
      return res.status(400).json({
        message: 'Selecciona un método de pago válido',
      });
    }

    const productosUsados = new Set<number>();
    const detallesNormalizados: Array<{
      idProducto: number;
      cantidad: number;
      costoUnitario: number;
    }> = [];

    for (const detalle of detalles) {
      const idProducto = Number(detalle.idProducto);
      const cantidad = Number(detalle.cantidad);
      const costoUnitario = Number(detalle.costoUnitario);

      if (
        !Number.isInteger(idProducto) ||
        idProducto <= 0 ||
        !Number.isInteger(cantidad) ||
        cantidad <= 0 ||
        !Number.isFinite(costoUnitario) ||
        costoUnitario <= 0
      ) {
        return res.status(400).json({
          message: 'Hay productos, cantidades o costos inválidos',
        });
      }

      if (productosUsados.has(idProducto)) {
        return res.status(400).json({
          message: 'No agregues el mismo producto más de una vez',
        });
      }

      productosUsados.add(idProducto);
      detallesNormalizados.push({
        idProducto,
        cantidad,
        costoUnitario,
      });
    }

    const resultado = await prisma.$transaction(async (tx) => {
      const proveedor = await tx.proveedores.findFirst({
        where: {
          id_proveedor: proveedorId,
          estado: 'Activo',
        },
      });

      if (!proveedor) {
        throw new Error('El proveedor no existe o está inactivo');
      }

      const idsProductos = detallesNormalizados.map(
        (detalle) => detalle.idProducto,
      );

      const productos = await tx.productos.findMany({
        where: {
          id_producto: { in: idsProductos },
          estado: 'Activo',
        },
      });

      if (productos.length !== idsProductos.length) {
        throw new Error('Uno o más productos no existen o están inactivos');
      }

      const lineas = detallesNormalizados.map((detalle) => {
        const producto = productos.find(
          (item) => item.id_producto === detalle.idProducto,
        );

        if (!producto) {
          throw new Error('No se encontró uno de los productos');
        }

        return {
          idProducto: producto.id_producto,
          nombre: producto.nombre,
          categoria: producto.categoria,
          cantidad: detalle.cantidad,
          costoUnitario: detalle.costoUnitario,
          subtotal: detalle.cantidad * detalle.costoUnitario,
        };
      });

      const total = lineas.reduce(
        (suma, linea) => suma + linea.subtotal,
        0,
      );

      const fechaCompra = new Date();
      const recibida = estadoNormalizado === 'Recibida';

      const compra = await tx.compras.create({
        data: {
          id_proveedor: proveedorId,
          fecha_compra: fechaCompra,
          fecha_recepcion: recibida ? fechaCompra : null,
          total,
          estado: estadoNormalizado,
          observaciones: observaciones
            ? String(observaciones).trim().slice(0, 255)
            : null,
        },
      });

      await tx.detalle_compras.createMany({
        data: lineas.map((linea) => ({
          id_compra: compra.id_compra,
          id_producto: linea.idProducto,
          cantidad: linea.cantidad,
          costo_unitario: linea.costoUnitario,
          subtotal: linea.subtotal,
        })),
      });

      if (recibida) {
        for (const linea of lineas) {
          await tx.inventario.upsert({
            where: {
              id_producto: linea.idProducto,
            },
            update: {
              stock_actual: {
                increment: linea.cantidad,
              },
              ultima_actualizacion: fechaCompra,
            },
            create: {
              id_producto: linea.idProducto,
              stock_actual: linea.cantidad,
              ubicacion: ubicacionPorCategoria(linea.categoria),
              ultima_actualizacion: fechaCompra,
            },
          });

          await tx.productos.update({
            where: {
              id_producto: linea.idProducto,
            },
            data: {
              costo_unitario: linea.costoUnitario,
            },
          });

          await tx.movimientos_inventario.create({
            data: {
              id_producto: linea.idProducto,
              tipo_movimiento: 'Entrada',
              cantidad: linea.cantidad,
              fecha_movimiento: fechaCompra,
              motivo: `Recepción de compra #${compra.id_compra}`,
              referencia_tipo: 'Compra',
              referencia_id: compra.id_compra,
            },
          });
        }

        await tx.movimientos_caja.create({
          data: {
            tipo: 'Egreso',
            concepto: `Pago de compra #${compra.id_compra}`,
            monto: total,
            metodo_pago: String(metodoPago),
            fecha_movimiento: fechaCompra,
            referencia_tipo: 'Pago compra',
            referencia_id: compra.id_compra,
            estado: 'Confirmado',
          },
        });
      }

      return {
        idCompra: compra.id_compra,
        total,
        estado: compra.estado,
      };
    });

    res.status(201).json({
      message: 'Compra registrada correctamente',
      compra: resultado,
    });
  } catch (error) {
    console.error('Error al registrar compra:', error);

    res.status(400).json({
      message:
        error instanceof Error
          ? error.message
          : 'No se pudo registrar la compra',
    });
  }
});

app.put('/api/compras/:id/recibir', async (req, res) => {
  try {
    const idCompra = Number(req.params.id);
    const metodoPago = String(req.body?.metodoPago ?? '');

    if (!Number.isInteger(idCompra) || idCompra <= 0) {
      return res.status(400).json({
        message: 'La compra no es válida',
      });
    }

    if (!metodosPagoCompraPermitidos.includes(metodoPago)) {
      return res.status(400).json({
        message: 'Selecciona un método de pago válido',
      });
    }

    const resultado = await prisma.$transaction(async (tx) => {
      const compra = await tx.compras.findUnique({
        where: { id_compra: idCompra },
        include: {
          detalle_compras: {
            include: {
              productos: true,
            },
          },
        },
      });

      if (!compra) {
        throw new Error('La compra no existe');
      }

      if (compra.estado !== 'Pendiente') {
        throw new Error('La compra ya fue recibida o cancelada');
      }

      if (compra.detalle_compras.length === 0) {
        throw new Error('La compra no tiene productos');
      }

      const fechaRecepcion = new Date();

      const actualizacion = await tx.compras.updateMany({
        where: {
          id_compra: idCompra,
          estado: 'Pendiente',
        },
        data: {
          estado: 'Recibida',
          fecha_recepcion: fechaRecepcion,
        },
      });

      if (actualizacion.count !== 1) {
        throw new Error('La compra cambió de estado. Actualiza la pantalla');
      }

      for (const detalle of compra.detalle_compras) {
        await tx.inventario.upsert({
          where: {
            id_producto: detalle.id_producto,
          },
          update: {
            stock_actual: {
              increment: detalle.cantidad,
            },
            ultima_actualizacion: fechaRecepcion,
          },
          create: {
            id_producto: detalle.id_producto,
            stock_actual: detalle.cantidad,
            ubicacion: ubicacionPorCategoria(
              detalle.productos.categoria,
            ),
            ultima_actualizacion: fechaRecepcion,
          },
        });

        await tx.productos.update({
          where: {
            id_producto: detalle.id_producto,
          },
          data: {
            costo_unitario: detalle.costo_unitario,
          },
        });

        await tx.movimientos_inventario.create({
          data: {
            id_producto: detalle.id_producto,
            tipo_movimiento: 'Entrada',
            cantidad: detalle.cantidad,
            fecha_movimiento: fechaRecepcion,
            motivo: `Recepción de compra #${idCompra}`,
            referencia_tipo: 'Compra',
            referencia_id: idCompra,
          },
        });
      }

      await tx.movimientos_caja.create({
        data: {
          tipo: 'Egreso',
          concepto: `Pago de compra #${idCompra}`,
          monto: compra.total,
          metodo_pago: metodoPago,
          fecha_movimiento: fechaRecepcion,
          referencia_tipo: 'Pago compra',
          referencia_id: idCompra,
          estado: 'Confirmado',
        },
      });

      return {
        idCompra,
        estado: 'Recibida',
        total: Number(compra.total),
      };
    });

    res.json({
      message: 'Compra recibida e inventario actualizado',
      compra: resultado,
    });
  } catch (error) {
    console.error('Error al recibir compra:', error);

    res.status(400).json({
      message:
        error instanceof Error
          ? error.message
          : 'No se pudo recibir la compra',
    });
  }
});





/***inventario****************** */


const estadoStockInventario = (
  stockActual: number,
  stockMinimo: number,
): 'Disponible' | 'Stock bajo' | 'Agotado' => {
  if (stockActual <= 0) {
    return 'Agotado';
  }

  if (stockActual <= stockMinimo) {
    return 'Stock bajo';
  }

  return 'Disponible';
};

const ubicacionSugeridaInventario = (categoria: string): string => {
  const categoriaNormalizada = categoria.toLowerCase();

  if (categoriaNormalizada.includes('componente')) {
    return 'Almacén de componentes';
  }

  if (categoriaNormalizada.includes('producto')) {
    return 'Almacén de producto terminado';
  }

  if (categoriaNormalizada.includes('accesorio')) {
    return 'Almacén de accesorios';
  }

  if (categoriaNormalizada.includes('kit')) {
    return 'Almacén de kits';
  }

  return 'Almacén general';
};

app.get('/api/inventario/catalogos', async (_req, res) => {
  try {
    const productos = await prisma.productos.findMany({
      where: {
        estado: 'Activo',
      },
      include: {
        inventario: true,
      },
      orderBy: [
        { categoria: 'asc' },
        { nombre: 'asc' },
      ],
    });

    const categorias = Array.from(
      new Set(productos.map((producto) => producto.categoria)),
    ).sort((a, b) => a.localeCompare(b, 'es'));

    res.json({
      categorias,
      productos: productos.map((producto) => ({
        idProducto: producto.id_producto,
        sku: producto.sku,
        nombre: producto.nombre,
        categoria: producto.categoria,
        stockActual: Number(producto.inventario?.stock_actual ?? 0),
        stockMinimo: Number(producto.stock_minimo),
        ubicacion: producto.inventario?.ubicacion ?? null,
      })),
    });
  } catch (error) {
    console.error('Error al cargar catálogos de inventario:', error);

    res.status(500).json({
      message: 'No se pudieron cargar los catálogos de inventario',
    });
  }
});

app.get('/api/inventario', async (req, res) => {
  try {
    const buscar = String(req.query.buscar ?? '').trim().toLowerCase();
    const categoria = String(req.query.categoria ?? '').trim();
    const estadoStock = String(req.query.estadoStock ?? '').trim();

    const productos = await prisma.productos.findMany({
      where: {
        estado: 'Activo',
      },
      include: {
        inventario: true,
      },
      orderBy: [
        { categoria: 'asc' },
        { nombre: 'asc' },
      ],
    });

    const todosLosRegistros = productos.map((producto) => {
      const stockActual = Number(producto.inventario?.stock_actual ?? 0);
      const stockMinimo = Number(producto.stock_minimo);
      const costoUnitario = Number(producto.costo_unitario);

      return {
        idInventario: producto.inventario?.id_inventario ?? null,
        idProducto: producto.id_producto,
        sku: producto.sku,
        nombre: producto.nombre,
        categoria: producto.categoria,
        stockActual,
        stockMinimo,
        ubicacion:
          producto.inventario?.ubicacion ??
          ubicacionSugeridaInventario(producto.categoria),
        costoUnitario,
        valorInventario: stockActual * costoUnitario,
        estadoStock: estadoStockInventario(stockActual, stockMinimo),
        ultimaActualizacion:
          producto.inventario?.ultima_actualizacion ?? null,
      };
    });

    const inventario = todosLosRegistros.filter((registro) => {
      const coincideBusqueda =
        !buscar ||
        registro.nombre.toLowerCase().includes(buscar) ||
        registro.sku.toLowerCase().includes(buscar) ||
        registro.ubicacion.toLowerCase().includes(buscar);

      const coincideCategoria =
        !categoria || registro.categoria === categoria;

      const coincideEstado =
        !estadoStock || registro.estadoStock === estadoStock;

      return coincideBusqueda && coincideCategoria && coincideEstado;
    });

    const resumen = todosLosRegistros.reduce(
      (acumulado, registro) => {
        acumulado.productosControlados += 1;
        acumulado.unidadesTotales += registro.stockActual;
        acumulado.valorInventario += registro.valorInventario;

        if (registro.estadoStock === 'Stock bajo') {
          acumulado.productosStockBajo += 1;
        }

        if (registro.estadoStock === 'Agotado') {
          acumulado.productosAgotados += 1;
        }

        return acumulado;
      },
      {
        productosControlados: 0,
        unidadesTotales: 0,
        valorInventario: 0,
        productosStockBajo: 0,
        productosAgotados: 0,
      },
    );

    res.json({
      resumen,
      inventario,
    });
  } catch (error) {
    console.error('Error al consultar inventario:', error);

    res.status(500).json({
      message: 'No se pudo consultar el inventario',
    });
  }
});

app.get('/api/inventario/movimientos', async (req, res) => {
  try {
    const buscar = String(req.query.buscar ?? '').trim();
    const tipo = String(req.query.tipo ?? '').trim();
    const limiteSolicitado = Number(req.query.limite ?? 100);
    const limite = Number.isInteger(limiteSolicitado)
      ? Math.min(Math.max(limiteSolicitado, 1), 300)
      : 100;

    const where: any = {};

    if (tipo === 'Entrada' || tipo === 'Salida') {
      where.tipo_movimiento = tipo;
    }

    if (buscar) {
      const idBuscado = Number(buscar);

      where.OR = [
        ...(Number.isInteger(idBuscado) && idBuscado > 0
          ? [{ id_movimiento: idBuscado }]
          : []),
        {
          motivo: {
            contains: buscar,
          },
        },
        {
          productos: {
            is: {
              OR: [
                {
                  nombre: {
                    contains: buscar,
                  },
                },
                {
                  sku: {
                    contains: buscar,
                  },
                },
              ],
            },
          },
        },
      ];
    }

    const movimientos = await prisma.movimientos_inventario.findMany({
      where,
      include: {
        productos: {
          select: {
            id_producto: true,
            sku: true,
            nombre: true,
            categoria: true,
          },
        },
      },
      orderBy: {
        fecha_movimiento: 'desc',
      },
      take: limite,
    });

    res.json({
      cantidad: movimientos.length,
      movimientos: movimientos.map((movimiento) => ({
        idMovimiento: movimiento.id_movimiento,
        fechaMovimiento: movimiento.fecha_movimiento,
        tipoMovimiento: movimiento.tipo_movimiento,
        cantidad: movimiento.cantidad,
        motivo: movimiento.motivo,
        referenciaTipo: movimiento.referencia_tipo,
        referenciaId: movimiento.referencia_id,
        producto: {
          idProducto: movimiento.productos.id_producto,
          sku: movimiento.productos.sku,
          nombre: movimiento.productos.nombre,
          categoria: movimiento.productos.categoria,
        },
      })),
    });
  } catch (error) {
    console.error('Error al consultar movimientos de inventario:', error);

    res.status(500).json({
      message: 'No se pudieron consultar los movimientos de inventario',
    });
  }
});

app.post('/api/inventario/ajustes', async (req, res) => {
  try {
    const {
      idProducto,
      tipoMovimiento,
      cantidad,
      motivo,
      ubicacion,
    } = req.body ?? {};

    const productoId = Number(idProducto);
    const cantidadNormalizada = Number(cantidad);
    const tipoNormalizado = String(tipoMovimiento ?? '');
    const motivoNormalizado = String(motivo ?? '').trim();
    const ubicacionNormalizada = String(ubicacion ?? '').trim();

    if (!Number.isInteger(productoId) || productoId <= 0) {
      return res.status(400).json({
        message: 'Selecciona un producto válido',
      });
    }

    if (
      tipoNormalizado !== 'Entrada' &&
      tipoNormalizado !== 'Salida'
    ) {
      return res.status(400).json({
        message: 'Selecciona un tipo de movimiento válido',
      });
    }

    if (
      !Number.isInteger(cantidadNormalizada) ||
      cantidadNormalizada <= 0
    ) {
      return res.status(400).json({
        message: 'La cantidad debe ser un número entero mayor a cero',
      });
    }

    if (motivoNormalizado.length < 3) {
      return res.status(400).json({
        message: 'Escribe un motivo para el ajuste',
      });
    }

    const resultado = await prisma.$transaction(async (tx) => {
      const producto = await tx.productos.findFirst({
        where: {
          id_producto: productoId,
          estado: 'Activo',
        },
        include: {
          inventario: true,
        },
      });

      if (!producto) {
        throw new Error('El producto no existe o está inactivo');
      }

      const fechaMovimiento = new Date();
      const stockAnterior = Number(
        producto.inventario?.stock_actual ?? 0,
      );

      if (
        tipoNormalizado === 'Salida' &&
        stockAnterior < cantidadNormalizada
      ) {
        throw new Error(
          `Stock insuficiente. Disponible: ${stockAnterior}`,
        );
      }

      const ubicacionFinal =
        ubicacionNormalizada ||
        producto.inventario?.ubicacion ||
        ubicacionSugeridaInventario(producto.categoria);

      if (tipoNormalizado === 'Entrada') {
        await tx.inventario.upsert({
          where: {
            id_producto: productoId,
          },
          update: {
            stock_actual: {
              increment: cantidadNormalizada,
            },
            ubicacion: ubicacionFinal.slice(0, 100),
            ultima_actualizacion: fechaMovimiento,
          },
          create: {
            id_producto: productoId,
            stock_actual: cantidadNormalizada,
            ubicacion: ubicacionFinal.slice(0, 100),
            ultima_actualizacion: fechaMovimiento,
          },
        });
      } else {
        const actualizacion = await tx.inventario.updateMany({
          where: {
            id_producto: productoId,
            stock_actual: {
              gte: cantidadNormalizada,
            },
          },
          data: {
            stock_actual: {
              decrement: cantidadNormalizada,
            },
            ubicacion: ubicacionFinal.slice(0, 100),
            ultima_actualizacion: fechaMovimiento,
          },
        });

        if (actualizacion.count !== 1) {
          throw new Error(
            'El inventario cambió. Actualiza la pantalla e inténtalo nuevamente',
          );
        }
      }

      const movimiento = await tx.movimientos_inventario.create({
        data: {
          id_producto: productoId,
          tipo_movimiento: tipoNormalizado,
          cantidad: cantidadNormalizada,
          fecha_movimiento: fechaMovimiento,
          motivo: `Ajuste manual: ${motivoNormalizado}`.slice(0, 180),
          referencia_tipo: 'Ajuste',
          referencia_id: null,
        },
      });

      const inventarioActualizado = await tx.inventario.findUnique({
        where: {
          id_producto: productoId,
        },
      });

      return {
        idMovimiento: movimiento.id_movimiento,
        idProducto: productoId,
        producto: producto.nombre,
        tipoMovimiento: tipoNormalizado,
        cantidad: cantidadNormalizada,
        stockAnterior,
        stockActual: Number(inventarioActualizado?.stock_actual ?? 0),
        ubicacion: inventarioActualizado?.ubicacion ?? ubicacionFinal,
      };
    });

    res.status(201).json({
      message: 'Ajuste de inventario registrado correctamente',
      ajuste: resultado,
    });
  } catch (error) {
    console.error('Error al registrar ajuste de inventario:', error);

    res.status(400).json({
      message:
        error instanceof Error
          ? error.message
          : 'No se pudo registrar el ajuste de inventario',
    });
  }
});



/*************PRODUCTOS************* */




const categoriasProductosSafeStep = [
  'Producto terminado',
  'Componente',
  'Accesorio',
  'Kit',
] as const;

const estadosProductosSafeStep = [
  'Activo',
  'Inactivo',
] as const;

const calcularEstadoStockProducto = (
  stockActual: number,
  stockMinimo: number,
): 'Disponible' | 'Stock bajo' | 'Agotado' => {
  if (stockActual <= 0) {
    return 'Agotado';
  }

  if (stockActual <= stockMinimo) {
    return 'Stock bajo';
  }

  return 'Disponible';
};

const ubicacionSugeridaProducto = (categoria: string): string => {
  switch (categoria) {
    case 'Componente':
      return 'Almacén de componentes';
    case 'Producto terminado':
      return 'Almacén de producto terminado';
    case 'Accesorio':
      return 'Almacén de accesorios';
    case 'Kit':
      return 'Almacén de kits';
    default:
      return 'Almacén general';
  }
};

const normalizarSkuProducto = (valor: unknown): string =>
  String(valor ?? '')
    .trim()
    .toUpperCase();

const esErrorSkuDuplicadoProducto = (error: unknown): boolean =>
  typeof error === 'object' &&
  error !== null &&
  'code' in error &&
  (error as { code?: string }).code === 'P2002';

const mensajeErrorProducto = (error: unknown): string =>
  error instanceof Error
    ? error.message
    : 'Ocurrió un error inesperado';

const mapearProductoSafeStep = (producto: any) => {
  const stockActual = Number(producto.inventario?.stock_actual ?? 0);
  const stockMinimo = Number(producto.stock_minimo);
  const costoUnitario = Number(producto.costo_unitario);
  const precioVenta = Number(producto.precio_venta);
  const margenUnitario = precioVenta - costoUnitario;

  return {
    idProducto: producto.id_producto,
    sku: producto.sku,
    nombre: producto.nombre,
    descripcion: producto.descripcion,
    categoria: producto.categoria,
    precioVenta,
    costoUnitario,
    margenUnitario,
    porcentajeMargen:
      precioVenta > 0
        ? Number(((margenUnitario / precioVenta) * 100).toFixed(2))
        : 0,
    stockMinimo,
    stockActual,
    ubicacion:
      producto.inventario?.ubicacion ??
      ubicacionSugeridaProducto(producto.categoria),
    estadoStock: calcularEstadoStockProducto(
      stockActual,
      stockMinimo,
    ),
    estado: producto.estado,
    usos: {
      compras: Number(producto._count?.detalle_compras ?? 0),
      ventas: Number(producto._count?.detalle_ventas ?? 0),
      incidencias: Number(
        producto._count?.incidencias_soporte ?? 0,
      ),
    },
  };
};

app.get('/api/productos', async (req, res) => {
  try {
    const buscar = String(req.query.buscar ?? '')
      .trim()
      .toLowerCase();
    const categoria = String(req.query.categoria ?? '').trim();
    const estado = String(req.query.estado ?? '').trim();

    const registros = await prisma.productos.findMany({
      include: {
        inventario: true,
        _count: {
          select: {
            detalle_compras: true,
            detalle_ventas: true,
            incidencias_soporte: true,
          },
        },
      },
      orderBy: [
        { estado: 'asc' },
        { categoria: 'asc' },
        { nombre: 'asc' },
      ],
    });

    const todosLosProductos = registros.map(
      mapearProductoSafeStep,
    );

    const productos = todosLosProductos.filter((producto) => {
      const coincideBusqueda =
        !buscar ||
        producto.nombre.toLowerCase().includes(buscar) ||
        producto.sku.toLowerCase().includes(buscar) ||
        (producto.descripcion ?? '')
          .toLowerCase()
          .includes(buscar);

      const coincideCategoria =
        !categoria || producto.categoria === categoria;

      const coincideEstado =
        !estado || producto.estado === estado;

      return (
        coincideBusqueda &&
        coincideCategoria &&
        coincideEstado
      );
    });

    const resumen = todosLosProductos.reduce(
      (acumulado, producto) => {
        acumulado.totalProductos += 1;

        if (producto.estado === 'Activo') {
          acumulado.productosActivos += 1;
        } else {
          acumulado.productosInactivos += 1;
        }

        if (producto.categoria === 'Componente') {
          acumulado.componentes += 1;
        } else {
          acumulado.productosVenta += 1;
        }

        return acumulado;
      },
      {
        totalProductos: 0,
        productosActivos: 0,
        productosInactivos: 0,
        productosVenta: 0,
        componentes: 0,
      },
    );

    res.json({
      categorias: [...categoriasProductosSafeStep],
      resumen,
      productos,
    });
  } catch (error) {
    console.error('Error al consultar productos:', error);

    res.status(500).json({
      message: 'No se pudieron consultar los productos',
    });
  }
});

app.post('/api/productos', async (req, res) => {
  try {
    const {
      sku,
      nombre,
      descripcion,
      categoria,
      precioVenta,
      costoUnitario,
      stockMinimo,
      ubicacion,
      estado,
    } = req.body ?? {};

    const skuNormalizado = normalizarSkuProducto(sku);
    const nombreNormalizado = String(nombre ?? '').trim();
    const descripcionNormalizada = String(
      descripcion ?? '',
    ).trim();
    const categoriaNormalizada = String(categoria ?? '').trim();
    const estadoNormalizado = String(
      estado ?? 'Activo',
    ).trim();
    const precioVentaNormalizado = Number(precioVenta);
    const costoUnitarioNormalizado = Number(costoUnitario);
    const stockMinimoNormalizado = Number(stockMinimo);
    const ubicacionNormalizada =
      String(ubicacion ?? '').trim() ||
      ubicacionSugeridaProducto(categoriaNormalizada);

    if (!/^[A-Z0-9-]{3,30}$/.test(skuNormalizado)) {
      return res.status(400).json({
        message:
          'El SKU debe tener entre 3 y 30 caracteres: letras, números o guiones',
      });
    }

    if (nombreNormalizado.length < 3) {
      return res.status(400).json({
        message: 'Escribe un nombre válido para el producto',
      });
    }

    if (
      !categoriasProductosSafeStep.includes(
        categoriaNormalizada as (typeof categoriasProductosSafeStep)[number],
      )
    ) {
      return res.status(400).json({
        message: 'Selecciona una categoría válida',
      });
    }

    if (
      !estadosProductosSafeStep.includes(
        estadoNormalizado as (typeof estadosProductosSafeStep)[number],
      )
    ) {
      return res.status(400).json({
        message: 'Selecciona un estado válido',
      });
    }

    if (
      !Number.isFinite(precioVentaNormalizado) ||
      precioVentaNormalizado < 0
    ) {
      return res.status(400).json({
        message: 'El precio de venta no puede ser negativo',
      });
    }

    if (
      !Number.isFinite(costoUnitarioNormalizado) ||
      costoUnitarioNormalizado < 0
    ) {
      return res.status(400).json({
        message: 'El costo unitario no puede ser negativo',
      });
    }

    if (
      !Number.isInteger(stockMinimoNormalizado) ||
      stockMinimoNormalizado < 0
    ) {
      return res.status(400).json({
        message:
          'El stock mínimo debe ser un número entero igual o mayor a cero',
      });
    }

    const productoCreado = await prisma.$transaction(async (tx) => {
      const producto = await tx.productos.create({
        data: {
          sku: skuNormalizado,
          nombre: nombreNormalizado,
          descripcion: descripcionNormalizada || null,
          categoria: categoriaNormalizada,
          precio_venta: precioVentaNormalizado,
          costo_unitario: costoUnitarioNormalizado,
          stock_minimo: stockMinimoNormalizado,
          estado: estadoNormalizado,
        },
      });

      await tx.inventario.create({
        data: {
          id_producto: producto.id_producto,
          stock_actual: 0,
          ubicacion: ubicacionNormalizada,
          ultima_actualizacion: new Date(),
        },
      });

      return producto;
    });

    res.status(201).json({
      message: 'Producto registrado correctamente',
      producto: {
        idProducto: productoCreado.id_producto,
        sku: productoCreado.sku,
        nombre: productoCreado.nombre,
        stockInicial: 0,
      },
    });
  } catch (error) {
    console.error('Error al registrar producto:', error);

    if (esErrorSkuDuplicadoProducto(error)) {
      return res.status(409).json({
        message: 'Ya existe un producto con ese SKU',
      });
    }

    res.status(500).json({
      message: 'No se pudo registrar el producto',
    });
  }
});

app.put('/api/productos/:id', async (req, res) => {
  try {
    const idProducto = Number(req.params.id);

    if (!Number.isInteger(idProducto) || idProducto <= 0) {
      return res.status(400).json({
        message: 'El identificador del producto no es válido',
      });
    }

    const {
      sku,
      nombre,
      descripcion,
      categoria,
      precioVenta,
      costoUnitario,
      stockMinimo,
      ubicacion,
      estado,
    } = req.body ?? {};

    const skuNormalizado = normalizarSkuProducto(sku);
    const nombreNormalizado = String(nombre ?? '').trim();
    const descripcionNormalizada = String(
      descripcion ?? '',
    ).trim();
    const categoriaNormalizada = String(categoria ?? '').trim();
    const estadoNormalizado = String(estado ?? '').trim();
    const precioVentaNormalizado = Number(precioVenta);
    const costoUnitarioNormalizado = Number(costoUnitario);
    const stockMinimoNormalizado = Number(stockMinimo);
    const ubicacionNormalizada =
      String(ubicacion ?? '').trim() ||
      ubicacionSugeridaProducto(categoriaNormalizada);

    if (!/^[A-Z0-9-]{3,30}$/.test(skuNormalizado)) {
      return res.status(400).json({
        message:
          'El SKU debe tener entre 3 y 30 caracteres: letras, números o guiones',
      });
    }

    if (nombreNormalizado.length < 3) {
      return res.status(400).json({
        message: 'Escribe un nombre válido para el producto',
      });
    }

    if (
      !categoriasProductosSafeStep.includes(
        categoriaNormalizada as (typeof categoriasProductosSafeStep)[number],
      )
    ) {
      return res.status(400).json({
        message: 'Selecciona una categoría válida',
      });
    }

    if (
      !estadosProductosSafeStep.includes(
        estadoNormalizado as (typeof estadosProductosSafeStep)[number],
      )
    ) {
      return res.status(400).json({
        message: 'Selecciona un estado válido',
      });
    }

    if (
      !Number.isFinite(precioVentaNormalizado) ||
      precioVentaNormalizado < 0 ||
      !Number.isFinite(costoUnitarioNormalizado) ||
      costoUnitarioNormalizado < 0
    ) {
      return res.status(400).json({
        message: 'Revisa el precio de venta y el costo unitario',
      });
    }

    if (
      !Number.isInteger(stockMinimoNormalizado) ||
      stockMinimoNormalizado < 0
    ) {
      return res.status(400).json({
        message:
          'El stock mínimo debe ser un número entero igual o mayor a cero',
      });
    }

    const productoExistente = await prisma.productos.findUnique({
      where: {
        id_producto: idProducto,
      },
    });

    if (!productoExistente) {
      return res.status(404).json({
        message: 'El producto no existe',
      });
    }

    await prisma.$transaction(async (tx) => {
      await tx.productos.update({
        where: {
          id_producto: idProducto,
        },
        data: {
          sku: skuNormalizado,
          nombre: nombreNormalizado,
          descripcion: descripcionNormalizada || null,
          categoria: categoriaNormalizada,
          precio_venta: precioVentaNormalizado,
          costo_unitario: costoUnitarioNormalizado,
          stock_minimo: stockMinimoNormalizado,
          estado: estadoNormalizado,
        },
      });

      await tx.inventario.upsert({
        where: {
          id_producto: idProducto,
        },
        update: {
          ubicacion: ubicacionNormalizada,
          ultima_actualizacion: new Date(),
        },
        create: {
          id_producto: idProducto,
          stock_actual: 0,
          ubicacion: ubicacionNormalizada,
          ultima_actualizacion: new Date(),
        },
      });
    });

    res.json({
      message: 'Producto actualizado correctamente',
    });
  } catch (error) {
    console.error('Error al actualizar producto:', error);

    if (esErrorSkuDuplicadoProducto(error)) {
      return res.status(409).json({
        message: 'Ya existe otro producto con ese SKU',
      });
    }

    res.status(500).json({
      message: 'No se pudo actualizar el producto',
    });
  }
});

app.patch('/api/productos/:id/estado', async (req, res) => {
  try {
    const idProducto = Number(req.params.id);
    const estado = String(req.body?.estado ?? '').trim();

    if (!Number.isInteger(idProducto) || idProducto <= 0) {
      return res.status(400).json({
        message: 'El identificador del producto no es válido',
      });
    }

    if (
      !estadosProductosSafeStep.includes(
        estado as (typeof estadosProductosSafeStep)[number],
      )
    ) {
      return res.status(400).json({
        message: 'Selecciona un estado válido',
      });
    }

    const producto = await prisma.productos.findUnique({
      where: {
        id_producto: idProducto,
      },
      include: {
        inventario: true,
      },
    });

    if (!producto) {
      return res.status(404).json({
        message: 'El producto no existe',
      });
    }

    await prisma.productos.update({
      where: {
        id_producto: idProducto,
      },
      data: {
        estado,
      },
    });

    res.json({
      message:
        estado === 'Activo'
          ? 'Producto activado correctamente'
          : 'Producto desactivado correctamente',
      producto: {
        idProducto,
        nombre: producto.nombre,
        estado,
        stockActual: Number(
          producto.inventario?.stock_actual ?? 0,
        ),
      },
    });
  } catch (error) {
    console.error('Error al cambiar estado del producto:', error);

    res.status(500).json({
      message:
        mensajeErrorProducto(error) ||
        'No se pudo cambiar el estado del producto',
    });
  }
});





/***********CLIENTES*************** */



const tiposClienteSafeStep = [
  'Familiar',
  'Institución',
] as const;

const estadosClienteSafeStep = [
  'Activo',
  'Inactivo',
] as const;

const correoClienteValido = (correo: string): boolean =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo);

const telefonoClienteValido = (telefono: string): boolean =>
  /^[0-9+()\-\s]{7,20}$/.test(telefono);

const esErrorCorreoClienteDuplicado = (error: unknown): boolean =>
  typeof error === 'object' &&
  error !== null &&
  'code' in error &&
  (error as { code?: string }).code === 'P2002';

const mapearClienteSafeStep = (cliente: any) => {
  const ventasConfirmadas = (cliente.ventas ?? []).filter(
    (venta: any) => venta.estado_venta === 'Confirmada',
  );

  const totalComprado = ventasConfirmadas.reduce(
    (total: number, venta: any) => total + Number(venta.total ?? 0),
    0,
  );

  return {
    idCliente: cliente.id_cliente,
    nombre: cliente.nombre,
    telefono: cliente.telefono,
    correo: cliente.correo,
    direccion: cliente.direccion,
    ciudad: cliente.ciudad,
    tipoCliente: cliente.tipo_cliente,
    fechaRegistro: cliente.fecha_registro,
    estado: cliente.estado,
    ventasRealizadas: ventasConfirmadas.length,
    totalComprado,
    incidencias: Number(
      cliente._count?.incidencias_soporte ?? 0,
    ),
  };
};

app.get('/api/clientes', async (req, res) => {
  try {
    const buscar = String(req.query.buscar ?? '')
      .trim()
      .toLowerCase();
    const tipo = String(req.query.tipo ?? '').trim();
    const estado = String(req.query.estado ?? '').trim();

    const registros = await prisma.clientes.findMany({
      include: {
        ventas: {
          select: {
            total: true,
            estado_venta: true,
          },
        },
        _count: {
          select: {
            incidencias_soporte: true,
          },
        },
      },
      orderBy: [
        { estado: 'asc' },
        { nombre: 'asc' },
      ],
    });

    const todosLosClientes = registros.map(
      mapearClienteSafeStep,
    );

    const clientes = todosLosClientes.filter((cliente) => {
      const coincideBusqueda =
        !buscar ||
        cliente.nombre.toLowerCase().includes(buscar) ||
        (cliente.correo ?? '').toLowerCase().includes(buscar) ||
        (cliente.telefono ?? '').toLowerCase().includes(buscar) ||
        (cliente.ciudad ?? '').toLowerCase().includes(buscar);

      const coincideTipo =
        !tipo || cliente.tipoCliente === tipo;

      const coincideEstado =
        !estado || cliente.estado === estado;

      return (
        coincideBusqueda &&
        coincideTipo &&
        coincideEstado
      );
    });

    const resumen = todosLosClientes.reduce(
      (acumulado, cliente) => {
        acumulado.totalClientes += 1;

        if (cliente.estado === 'Activo') {
          acumulado.clientesActivos += 1;
        } else {
          acumulado.clientesInactivos += 1;
        }

        if (cliente.tipoCliente === 'Institución') {
          acumulado.instituciones += 1;
        } else {
          acumulado.familiares += 1;
        }

        return acumulado;
      },
      {
        totalClientes: 0,
        clientesActivos: 0,
        clientesInactivos: 0,
        familiares: 0,
        instituciones: 0,
      },
    );

    res.json({
      tiposCliente: [...tiposClienteSafeStep],
      resumen,
      clientes,
    });
  } catch (error) {
    console.error('Error al consultar clientes:', error);

    res.status(500).json({
      message: 'No se pudieron consultar los clientes',
    });
  }
});

app.post('/api/clientes', async (req, res) => {
  try {
    const {
      nombre,
      telefono,
      correo,
      direccion,
      ciudad,
      tipoCliente,
      estado,
    } = req.body ?? {};

    const nombreNormalizado = String(nombre ?? '').trim();
    const telefonoNormalizado = String(telefono ?? '').trim();
    const correoNormalizado = String(correo ?? '')
      .trim()
      .toLowerCase();
    const direccionNormalizada = String(direccion ?? '').trim();
    const ciudadNormalizada = String(ciudad ?? '').trim();
    const tipoNormalizado = String(
      tipoCliente ?? 'Familiar',
    ).trim();
    const estadoNormalizado = String(
      estado ?? 'Activo',
    ).trim();

    if (nombreNormalizado.length < 3) {
      return res.status(400).json({
        message: 'Escribe un nombre válido para el cliente',
      });
    }

    if (
      telefonoNormalizado &&
      !telefonoClienteValido(telefonoNormalizado)
    ) {
      return res.status(400).json({
        message: 'Escribe un teléfono válido',
      });
    }

    if (
      correoNormalizado &&
      !correoClienteValido(correoNormalizado)
    ) {
      return res.status(400).json({
        message: 'Escribe un correo válido',
      });
    }

    if (
      !tiposClienteSafeStep.includes(
        tipoNormalizado as (typeof tiposClienteSafeStep)[number],
      )
    ) {
      return res.status(400).json({
        message: 'Selecciona un tipo de cliente válido',
      });
    }

    if (
      !estadosClienteSafeStep.includes(
        estadoNormalizado as (typeof estadosClienteSafeStep)[number],
      )
    ) {
      return res.status(400).json({
        message: 'Selecciona un estado válido',
      });
    }

    const cliente = await prisma.clientes.create({
      data: {
        nombre: nombreNormalizado,
        telefono: telefonoNormalizado || null,
        correo: correoNormalizado || null,
        direccion: direccionNormalizada || null,
        ciudad: ciudadNormalizada || null,
        tipo_cliente: tipoNormalizado,
        estado: estadoNormalizado,
      },
    });

    res.status(201).json({
      message: 'Cliente registrado correctamente',
      cliente: {
        idCliente: cliente.id_cliente,
        nombre: cliente.nombre,
      },
    });
  } catch (error) {
    console.error('Error al registrar cliente:', error);

    if (esErrorCorreoClienteDuplicado(error)) {
      return res.status(409).json({
        message: 'Ya existe un cliente con ese correo',
      });
    }

    res.status(500).json({
      message: 'No se pudo registrar el cliente',
    });
  }
});

app.put('/api/clientes/:id', async (req, res) => {
  try {
    const idCliente = Number(req.params.id);

    if (!Number.isInteger(idCliente) || idCliente <= 0) {
      return res.status(400).json({
        message: 'El identificador del cliente no es válido',
      });
    }

    const clienteExistente = await prisma.clientes.findUnique({
      where: { id_cliente: idCliente },
    });

    if (!clienteExistente) {
      return res.status(404).json({
        message: 'El cliente no existe',
      });
    }

    const {
      nombre,
      telefono,
      correo,
      direccion,
      ciudad,
      tipoCliente,
      estado,
    } = req.body ?? {};

    const nombreNormalizado = String(nombre ?? '').trim();
    const telefonoNormalizado = String(telefono ?? '').trim();
    const correoNormalizado = String(correo ?? '')
      .trim()
      .toLowerCase();
    const direccionNormalizada = String(direccion ?? '').trim();
    const ciudadNormalizada = String(ciudad ?? '').trim();
    const tipoNormalizado = String(tipoCliente ?? '').trim();
    const estadoNormalizado = String(estado ?? '').trim();

    if (nombreNormalizado.length < 3) {
      return res.status(400).json({
        message: 'Escribe un nombre válido para el cliente',
      });
    }

    if (
      telefonoNormalizado &&
      !telefonoClienteValido(telefonoNormalizado)
    ) {
      return res.status(400).json({
        message: 'Escribe un teléfono válido',
      });
    }

    if (
      correoNormalizado &&
      !correoClienteValido(correoNormalizado)
    ) {
      return res.status(400).json({
        message: 'Escribe un correo válido',
      });
    }

    if (
      !tiposClienteSafeStep.includes(
        tipoNormalizado as (typeof tiposClienteSafeStep)[number],
      )
    ) {
      return res.status(400).json({
        message: 'Selecciona un tipo de cliente válido',
      });
    }

    if (
      !estadosClienteSafeStep.includes(
        estadoNormalizado as (typeof estadosClienteSafeStep)[number],
      )
    ) {
      return res.status(400).json({
        message: 'Selecciona un estado válido',
      });
    }

    const cliente = await prisma.clientes.update({
      where: { id_cliente: idCliente },
      data: {
        nombre: nombreNormalizado,
        telefono: telefonoNormalizado || null,
        correo: correoNormalizado || null,
        direccion: direccionNormalizada || null,
        ciudad: ciudadNormalizada || null,
        tipo_cliente: tipoNormalizado,
        estado: estadoNormalizado,
      },
    });

    res.json({
      message: 'Cliente actualizado correctamente',
      cliente: {
        idCliente: cliente.id_cliente,
        nombre: cliente.nombre,
      },
    });
  } catch (error) {
    console.error('Error al actualizar cliente:', error);

    if (esErrorCorreoClienteDuplicado(error)) {
      return res.status(409).json({
        message: 'Ya existe otro cliente con ese correo',
      });
    }

    res.status(500).json({
      message: 'No se pudo actualizar el cliente',
    });
  }
});

app.patch('/api/clientes/:id/estado', async (req, res) => {
  try {
    const idCliente = Number(req.params.id);
    const estado = String(req.body?.estado ?? '').trim();

    if (!Number.isInteger(idCliente) || idCliente <= 0) {
      return res.status(400).json({
        message: 'El identificador del cliente no es válido',
      });
    }

    if (
      !estadosClienteSafeStep.includes(
        estado as (typeof estadosClienteSafeStep)[number],
      )
    ) {
      return res.status(400).json({
        message: 'Selecciona un estado válido',
      });
    }

    const clienteExistente = await prisma.clientes.findUnique({
      where: { id_cliente: idCliente },
    });

    if (!clienteExistente) {
      return res.status(404).json({
        message: 'El cliente no existe',
      });
    }

    const cliente = await prisma.clientes.update({
      where: { id_cliente: idCliente },
      data: { estado },
    });

    res.json({
      message: `Cliente ${estado.toLowerCase()} correctamente`,
      cliente: {
        idCliente: cliente.id_cliente,
        nombre: cliente.nombre,
        estado: cliente.estado,
      },
    });
  } catch (error) {
    console.error('Error al cambiar estado del cliente:', error);

    res.status(500).json({
      message: 'No se pudo cambiar el estado del cliente',
    });
  }
});



/***********PROVEEDORES********** */



const estadosProveedorSafeStep = [
  'Activo',
  'Inactivo',
] as const;

const correoProveedorValido = (correo: string): boolean =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo);

const telefonoProveedorValido = (telefono: string): boolean =>
  /^[0-9+()\-\s]{7,20}$/.test(telefono);

const esErrorProveedorDuplicado = (error: unknown): boolean =>
  typeof error === 'object' &&
  error !== null &&
  'code' in error &&
  (error as { code?: string }).code === 'P2002';

const mapearProveedorSafeStep = (proveedor: any) => {
  const comprasValidas = (proveedor.compras ?? []).filter(
    (compra: any) => compra.estado !== 'Cancelada',
  );

  const totalComprado = comprasValidas.reduce(
    (total: number, compra: any) => total + Number(compra.total ?? 0),
    0,
  );

  return {
    idProveedor: proveedor.id_proveedor,
    nombre: proveedor.nombre,
    telefono: proveedor.telefono,
    correo: proveedor.correo,
    direccion: proveedor.direccion,
    ciudad: proveedor.ciudad,
    productoSuministrado: proveedor.producto_suministrado,
    estado: proveedor.estado,
    comprasRealizadas: comprasValidas.length,
    totalComprado,
  };
};

app.get('/api/proveedores', async (req, res) => {
  try {
    const buscar = String(req.query.buscar ?? '')
      .trim()
      .toLowerCase();
    const estado = String(req.query.estado ?? '').trim();

    const registros = await prisma.proveedores.findMany({
      include: {
        compras: {
          select: {
            total: true,
            estado: true,
          },
        },
      },
      orderBy: [
        { estado: 'asc' },
        { nombre: 'asc' },
      ],
    });

    const todosLosProveedores = registros.map(
      mapearProveedorSafeStep,
    );

    const proveedores = todosLosProveedores.filter((proveedor) => {
      const coincideBusqueda =
        !buscar ||
        proveedor.nombre.toLowerCase().includes(buscar) ||
        (proveedor.correo ?? '').toLowerCase().includes(buscar) ||
        (proveedor.telefono ?? '').toLowerCase().includes(buscar) ||
        (proveedor.ciudad ?? '').toLowerCase().includes(buscar) ||
        (proveedor.productoSuministrado ?? '')
          .toLowerCase()
          .includes(buscar);

      const coincideEstado =
        !estado || proveedor.estado === estado;

      return coincideBusqueda && coincideEstado;
    });

    const resumen = todosLosProveedores.reduce(
      (acumulado, proveedor) => {
        acumulado.totalProveedores += 1;
        acumulado.montoComprado += proveedor.totalComprado;

        if (proveedor.estado === 'Activo') {
          acumulado.proveedoresActivos += 1;
        } else {
          acumulado.proveedoresInactivos += 1;
        }

        if (proveedor.comprasRealizadas > 0) {
          acumulado.proveedoresConCompras += 1;
        }

        return acumulado;
      },
      {
        totalProveedores: 0,
        proveedoresActivos: 0,
        proveedoresInactivos: 0,
        proveedoresConCompras: 0,
        montoComprado: 0,
      },
    );

    res.json({
      resumen,
      proveedores,
    });
  } catch (error) {
    console.error('Error al consultar proveedores:', error);

    res.status(500).json({
      message: 'No se pudieron consultar los proveedores',
    });
  }
});

app.post('/api/proveedores', async (req, res) => {
  try {
    const {
      nombre,
      telefono,
      correo,
      direccion,
      ciudad,
      productoSuministrado,
      estado,
    } = req.body ?? {};

    const nombreNormalizado = String(nombre ?? '').trim();
    const telefonoNormalizado = String(telefono ?? '').trim();
    const correoNormalizado = String(correo ?? '')
      .trim()
      .toLowerCase();
    const direccionNormalizada = String(direccion ?? '').trim();
    const ciudadNormalizada = String(ciudad ?? '').trim();
    const productoNormalizado = String(
      productoSuministrado ?? '',
    ).trim();
    const estadoNormalizado = String(
      estado ?? 'Activo',
    ).trim();

    if (nombreNormalizado.length < 3) {
      return res.status(400).json({
        message: 'Escribe un nombre válido para el proveedor',
      });
    }

    if (
      telefonoNormalizado &&
      !telefonoProveedorValido(telefonoNormalizado)
    ) {
      return res.status(400).json({
        message: 'Escribe un teléfono válido',
      });
    }

    if (
      correoNormalizado &&
      !correoProveedorValido(correoNormalizado)
    ) {
      return res.status(400).json({
        message: 'Escribe un correo válido',
      });
    }

    if (
      !estadosProveedorSafeStep.includes(
        estadoNormalizado as (typeof estadosProveedorSafeStep)[number],
      )
    ) {
      return res.status(400).json({
        message: 'Selecciona un estado válido',
      });
    }

    const proveedor = await prisma.proveedores.create({
      data: {
        nombre: nombreNormalizado,
        telefono: telefonoNormalizado || null,
        correo: correoNormalizado || null,
        direccion: direccionNormalizada || null,
        ciudad: ciudadNormalizada || null,
        producto_suministrado: productoNormalizado || null,
        estado: estadoNormalizado,
      },
    });

    res.status(201).json({
      message: 'Proveedor registrado correctamente',
      proveedor: {
        idProveedor: proveedor.id_proveedor,
        nombre: proveedor.nombre,
      },
    });
  } catch (error) {
    console.error('Error al registrar proveedor:', error);

    if (esErrorProveedorDuplicado(error)) {
      return res.status(409).json({
        message: 'Ya existe un proveedor con ese correo',
      });
    }

    res.status(500).json({
      message: 'No se pudo registrar el proveedor',
    });
  }
});

app.put('/api/proveedores/:id', async (req, res) => {
  try {
    const idProveedor = Number(req.params.id);

    if (!Number.isInteger(idProveedor) || idProveedor <= 0) {
      return res.status(400).json({
        message: 'El identificador del proveedor no es válido',
      });
    }

    const proveedorExistente = await prisma.proveedores.findUnique({
      where: { id_proveedor: idProveedor },
    });

    if (!proveedorExistente) {
      return res.status(404).json({
        message: 'El proveedor no existe',
      });
    }

    const {
      nombre,
      telefono,
      correo,
      direccion,
      ciudad,
      productoSuministrado,
      estado,
    } = req.body ?? {};

    const nombreNormalizado = String(nombre ?? '').trim();
    const telefonoNormalizado = String(telefono ?? '').trim();
    const correoNormalizado = String(correo ?? '')
      .trim()
      .toLowerCase();
    const direccionNormalizada = String(direccion ?? '').trim();
    const ciudadNormalizada = String(ciudad ?? '').trim();
    const productoNormalizado = String(
      productoSuministrado ?? '',
    ).trim();
    const estadoNormalizado = String(estado ?? '').trim();

    if (nombreNormalizado.length < 3) {
      return res.status(400).json({
        message: 'Escribe un nombre válido para el proveedor',
      });
    }

    if (
      telefonoNormalizado &&
      !telefonoProveedorValido(telefonoNormalizado)
    ) {
      return res.status(400).json({
        message: 'Escribe un teléfono válido',
      });
    }

    if (
      correoNormalizado &&
      !correoProveedorValido(correoNormalizado)
    ) {
      return res.status(400).json({
        message: 'Escribe un correo válido',
      });
    }

    if (
      !estadosProveedorSafeStep.includes(
        estadoNormalizado as (typeof estadosProveedorSafeStep)[number],
      )
    ) {
      return res.status(400).json({
        message: 'Selecciona un estado válido',
      });
    }

    const proveedor = await prisma.proveedores.update({
      where: { id_proveedor: idProveedor },
      data: {
        nombre: nombreNormalizado,
        telefono: telefonoNormalizado || null,
        correo: correoNormalizado || null,
        direccion: direccionNormalizada || null,
        ciudad: ciudadNormalizada || null,
        producto_suministrado: productoNormalizado || null,
        estado: estadoNormalizado,
      },
    });

    res.json({
      message: 'Proveedor actualizado correctamente',
      proveedor: {
        idProveedor: proveedor.id_proveedor,
        nombre: proveedor.nombre,
      },
    });
  } catch (error) {
    console.error('Error al actualizar proveedor:', error);

    if (esErrorProveedorDuplicado(error)) {
      return res.status(409).json({
        message: 'Ya existe un proveedor con ese correo',
      });
    }

    res.status(500).json({
      message: 'No se pudo actualizar el proveedor',
    });
  }
});

app.patch('/api/proveedores/:id/estado', async (req, res) => {
  try {
    const idProveedor = Number(req.params.id);
    const estado = String(req.body?.estado ?? '').trim();

    if (!Number.isInteger(idProveedor) || idProveedor <= 0) {
      return res.status(400).json({
        message: 'El identificador del proveedor no es válido',
      });
    }

    if (
      !estadosProveedorSafeStep.includes(
        estado as (typeof estadosProveedorSafeStep)[number],
      )
    ) {
      return res.status(400).json({
        message: 'El estado indicado no es válido',
      });
    }

    const proveedor = await prisma.proveedores.update({
      where: { id_proveedor: idProveedor },
      data: { estado },
    });

    res.json({
      message: `Proveedor ${estado.toLowerCase()} correctamente`,
      proveedor: {
        idProveedor: proveedor.id_proveedor,
        nombre: proveedor.nombre,
        estado: proveedor.estado,
      },
    });
  } catch (error) {
    console.error('Error al cambiar estado del proveedor:', error);

    res.status(500).json({
      message: 'No se pudo cambiar el estado del proveedor',
    });
  }
});




/**********PAGOS Y CAJAS*********** */


	
const metodosPagoSafeStep = [
  'Efectivo',
  'Tarjeta',
  'Transferencia',
  'Otro',
] as const;

const tiposMovimientoCajaSafeStep = [
  'Ingreso',
  'Egreso',
] as const;

const fechaFinanzasSafeStep = (
  valor: unknown,
): Date | null => {
  const ahora = new Date();
  const texto = String(valor ?? '').trim();

  if (!texto) {
    return ahora;
  }

  // El formulario envía YYYY-MM-DDTHH:mm.
  // Si por compatibilidad llega únicamente YYYY-MM-DD,
  // se conserva esa fecha y se agrega la hora actual.
  const horaActual = [
    String(ahora.getHours()).padStart(2, '0'),
    String(ahora.getMinutes()).padStart(2, '0'),
    String(ahora.getSeconds()).padStart(2, '0'),
  ].join(':');

  const valorFecha = texto.includes('T')
    ? texto
    : `${texto}T${horaActual}`;

  const fecha = new Date(valorFecha);

  return Number.isNaN(fecha.getTime()) ? null : fecha;
};

app.get('/api/pagos-caja', async (req, res) => {
  try {
    const buscar = String(req.query.buscar ?? '')
      .trim()
      .toLowerCase();
    const tipoMovimiento = String(
      req.query.tipoMovimiento ?? '',
    ).trim();
    const metodoPago = String(
      req.query.metodoPago ?? '',
    ).trim();

    const [ventasRegistros, pagosRegistros, cajaRegistros] =
      await Promise.all([
        prisma.ventas.findMany({
          where: {
            estado_venta: 'Confirmada',
            estado_pago: {
              in: ['Pendiente', 'Parcial'],
            },
          },
          include: {
            clientes: {
              select: {
                id_cliente: true,
                nombre: true,
              },
            },
            pagos: {
              where: {
                estado: 'Confirmado',
              },
              select: {
                monto: true,
              },
            },
          },
          orderBy: {
            fecha_venta: 'desc',
          },
        }),

        prisma.pagos.findMany({
          include: {
            ventas: {
              include: {
                clientes: {
                  select: {
                    id_cliente: true,
                    nombre: true,
                  },
                },
              },
            },
          },
          // El ID representa el orden real de registro en el ERP.
          // Así, el último pago creado aparece siempre primero, incluso
          // cuando varios pagos tienen la misma fecha.
          orderBy: {
            id_pago: 'desc',
          },
          take: 200,
        }),

        prisma.movimientos_caja.findMany({
          // Igual que en pagos, se muestra primero el movimiento
          // que fue registrado más recientemente en el sistema.
          orderBy: {
            id_movimiento_caja: 'desc',
          },
          take: 300,
        }),
      ]);

    const todasLasVentasPendientes = ventasRegistros
      .map((venta) => {
        const total = Number(venta.total ?? 0);
        const totalPagado = venta.pagos.reduce(
          (suma, pago) => suma + Number(pago.monto ?? 0),
          0,
        );

        return {
          idVenta: venta.id_venta,
          fechaVenta: venta.fecha_venta,
          cliente: {
            idCliente: venta.clientes.id_cliente,
            nombre: venta.clientes.nombre,
          },
          total,
          totalPagado,
          saldoPendiente: Math.max(total - totalPagado, 0),
          estadoPago: venta.estado_pago,
          fechaVencimiento: venta.fecha_vencimiento,
        };
      })
      .filter((venta) => venta.saldoPendiente > 0);

    const todosLosPagos = pagosRegistros.map((pago) => ({
      idPago: pago.id_pago,
      idVenta: pago.id_venta,
      fechaPago: pago.fecha_pago,
      cliente: pago.ventas.clientes.nombre,
      monto: Number(pago.monto ?? 0),
      metodoPago: pago.metodo_pago,
      referencia: pago.referencia,
      estado: pago.estado,
    }));

    const todosLosMovimientos = cajaRegistros.map(
      (movimiento) => ({
        idMovimientoCaja: movimiento.id_movimiento_caja,
        tipo: movimiento.tipo,
        concepto: movimiento.concepto,
        monto: Number(movimiento.monto ?? 0),
        metodoPago: movimiento.metodo_pago,
        fechaMovimiento: movimiento.fecha_movimiento,
        referenciaTipo: movimiento.referencia_tipo,
        referenciaId: movimiento.referencia_id,
        estado: movimiento.estado,
      }),
    );

    const ventasPendientes = todasLasVentasPendientes.filter(
      (venta) =>
        !buscar ||
        String(venta.idVenta).includes(buscar) ||
        venta.cliente.nombre.toLowerCase().includes(buscar),
    );

    const pagos = todosLosPagos.filter((pago) => {
      const coincideBusqueda =
        !buscar ||
        String(pago.idVenta).includes(buscar) ||
        pago.cliente.toLowerCase().includes(buscar) ||
        (pago.referencia ?? '').toLowerCase().includes(buscar);

      const coincideMetodo =
        !metodoPago || pago.metodoPago === metodoPago;

      return coincideBusqueda && coincideMetodo;
    });

    const movimientosCaja = todosLosMovimientos.filter(
      (movimiento) => {
        const coincideBusqueda =
          !buscar ||
          movimiento.concepto.toLowerCase().includes(buscar) ||
          (movimiento.referenciaTipo ?? '')
            .toLowerCase()
            .includes(buscar) ||
          String(movimiento.referenciaId ?? '').includes(buscar);

        const coincideTipo =
          !tipoMovimiento || movimiento.tipo === tipoMovimiento;

        const coincideMetodo =
          !metodoPago || movimiento.metodoPago === metodoPago;

        return (
          coincideBusqueda &&
          coincideTipo &&
          coincideMetodo
        );
      },
    );

    const movimientosConfirmados = todosLosMovimientos.filter(
      (movimiento) => movimiento.estado === 'Confirmado',
    );

    const ingresos = movimientosConfirmados
      .filter((movimiento) => movimiento.tipo === 'Ingreso')
      .reduce((suma, movimiento) => suma + movimiento.monto, 0);

    const egresos = movimientosConfirmados
      .filter((movimiento) => movimiento.tipo === 'Egreso')
      .reduce((suma, movimiento) => suma + movimiento.monto, 0);

    const saldoPorCobrar = todasLasVentasPendientes.reduce(
      (suma, venta) => suma + venta.saldoPendiente,
      0,
    );

    const cobradoVentas = todosLosPagos
      .filter((pago) => pago.estado === 'Confirmado')
      .reduce((suma, pago) => suma + pago.monto, 0);

    res.json({
      metodosPago: [...metodosPagoSafeStep],
      resumen: {
        ingresos,
        egresos,
        saldoDisponible: ingresos - egresos,
        saldoPorCobrar,
        cobradoVentas,
        ventasPendientes: todasLasVentasPendientes.length,
      },
      ventasPendientes,
      pagos,
      movimientosCaja,
    });
  } catch (error) {
    console.error('Error al consultar pagos y caja:', error);

    res.status(500).json({
      message: 'No se pudo consultar el módulo de pagos y caja',
    });
  }
});

app.post('/api/pagos-caja/pagos', async (req, res) => {
  try {
    const {
      idVenta,
      monto,
      metodoPago,
      fechaPago,
      referencia,
    } = req.body ?? {};

    const ventaId = Number(idVenta);
    const montoPago = Number(monto);
    const metodoNormalizado = String(metodoPago ?? '').trim();
    const fecha = fechaFinanzasSafeStep(fechaPago);
    const referenciaNormalizada = String(referencia ?? '')
      .trim()
      .slice(0, 100);

    if (!Number.isInteger(ventaId) || ventaId <= 0) {
      return res.status(400).json({
        message: 'Selecciona una venta válida',
      });
    }

    if (!Number.isFinite(montoPago) || montoPago <= 0) {
      return res.status(400).json({
        message: 'El monto debe ser mayor que cero',
      });
    }

    if (
      !metodosPagoSafeStep.includes(
        metodoNormalizado as (typeof metodosPagoSafeStep)[number],
      )
    ) {
      return res.status(400).json({
        message: 'Selecciona un método de pago válido',
      });
    }

    if (!fecha) {
      return res.status(400).json({
        message: 'Selecciona una fecha válida',
      });
    }

    const resultado = await prisma.$transaction(async (tx) => {
      const venta = await tx.ventas.findUnique({
        where: {
          id_venta: ventaId,
        },
        include: {
          clientes: {
            select: {
              nombre: true,
            },
          },
          pagos: {
            where: {
              estado: 'Confirmado',
            },
            select: {
              monto: true,
            },
          },
        },
      });

      if (!venta || venta.estado_venta !== 'Confirmada') {
        throw new Error('VENTA_NO_DISPONIBLE');
      }

      const totalVenta = Number(venta.total ?? 0);
      const pagadoAnterior = venta.pagos.reduce(
        (suma, pago) => suma + Number(pago.monto ?? 0),
        0,
      );
      const saldoAnterior = Math.max(
        totalVenta - pagadoAnterior,
        0,
      );

      if (saldoAnterior <= 0) {
        throw new Error('VENTA_PAGADA');
      }

      if (montoPago > saldoAnterior + 0.001) {
        throw new Error('MONTO_MAYOR_SALDO');
      }

      const pago = await tx.pagos.create({
        data: {
          id_venta: ventaId,
          fecha_pago: fecha,
          monto: montoPago,
          metodo_pago: metodoNormalizado,
          referencia:
            referenciaNormalizada || `Abono venta #${ventaId}`,
          estado: 'Confirmado',
        },
      });

      await tx.movimientos_caja.create({
        data: {
          tipo: 'Ingreso',
          concepto: `Cobro de venta #${ventaId} - ${venta.clientes.nombre}`,
          monto: montoPago,
          metodo_pago: metodoNormalizado,
          fecha_movimiento: fecha,
          referencia_tipo: 'Pago venta',
          referencia_id: ventaId,
          estado: 'Confirmado',
        },
      });

      const pagadoNuevo = pagadoAnterior + montoPago;
      const saldoNuevo = Math.max(totalVenta - pagadoNuevo, 0);
      const estadoPagoNuevo =
        saldoNuevo <= 0.001 ? 'Pagada' : 'Parcial';

      await tx.ventas.update({
        where: {
          id_venta: ventaId,
        },
        data: {
          estado_pago: estadoPagoNuevo,
        },
      });

      return {
        idPago: pago.id_pago,
        idVenta: ventaId,
        estadoPago: estadoPagoNuevo,
        saldoPendiente: saldoNuevo,
      };
    });

    res.status(201).json({
      message: 'Pago registrado correctamente',
      pago: resultado,
    });
  } catch (error) {
    console.error('Error al registrar pago:', error);

    if (error instanceof Error) {
      if (error.message === 'VENTA_NO_DISPONIBLE') {
        return res.status(404).json({
          message: 'La venta no existe o no está confirmada',
        });
      }

      if (error.message === 'VENTA_PAGADA') {
        return res.status(409).json({
          message: 'La venta ya está pagada',
        });
      }

      if (error.message === 'MONTO_MAYOR_SALDO') {
        return res.status(400).json({
          message: 'El pago no puede superar el saldo pendiente',
        });
      }
    }

    res.status(500).json({
      message: 'No se pudo registrar el pago',
    });
  }
});

app.post('/api/pagos-caja/movimientos', async (req, res) => {
  try {
    const {
      tipo,
      concepto,
      monto,
      metodoPago,
      fechaMovimiento,
    } = req.body ?? {};

    const tipoNormalizado = String(tipo ?? '').trim();
    const conceptoNormalizado = String(concepto ?? '')
      .trim()
      .slice(0, 180);
    const montoNormalizado = Number(monto);
    const metodoNormalizado = String(metodoPago ?? '').trim();
    const fecha = fechaFinanzasSafeStep(fechaMovimiento);

    if (
      !tiposMovimientoCajaSafeStep.includes(
        tipoNormalizado as (typeof tiposMovimientoCajaSafeStep)[number],
      )
    ) {
      return res.status(400).json({
        message: 'Selecciona un tipo de movimiento válido',
      });
    }

    if (conceptoNormalizado.length < 3) {
      return res.status(400).json({
        message: 'Escribe un concepto válido',
      });
    }

    if (
      !Number.isFinite(montoNormalizado) ||
      montoNormalizado <= 0
    ) {
      return res.status(400).json({
        message: 'El monto debe ser mayor que cero',
      });
    }

    if (
      !metodosPagoSafeStep.includes(
        metodoNormalizado as (typeof metodosPagoSafeStep)[number],
      )
    ) {
      return res.status(400).json({
        message: 'Selecciona un método de pago válido',
      });
    }

    if (!fecha) {
      return res.status(400).json({
        message: 'Selecciona una fecha válida',
      });
    }

    const movimiento = await prisma.movimientos_caja.create({
      data: {
        tipo: tipoNormalizado,
        concepto: conceptoNormalizado,
        monto: montoNormalizado,
        metodo_pago: metodoNormalizado,
        fecha_movimiento: fecha,
        referencia_tipo:
          tipoNormalizado === 'Egreso' ? 'Gasto' : 'Ajuste',
        referencia_id: null,
        estado: 'Confirmado',
      },
    });

    res.status(201).json({
      message: 'Movimiento registrado correctamente',
      movimiento: {
        idMovimientoCaja: movimiento.id_movimiento_caja,
        tipo: movimiento.tipo,
        monto: Number(movimiento.monto),
      },
    });
  } catch (error) {
    console.error('Error al registrar movimiento de caja:', error);

    res.status(500).json({
      message: 'No se pudo registrar el movimiento de caja',
    });
  }
});




/*******EMPLEADOS****** */


const estadosEmpleadoSafeStep = [
  'Activo',
  'Inactivo',
] as const;

const correoEmpleadoValido = (correo: string): boolean =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo);

const telefonoEmpleadoValido = (telefono: string): boolean =>
  /^[0-9+()\-\s]{7,20}$/.test(telefono);

const fechaEmpleadoValida = (valor: unknown): Date | null => {
  const texto = String(valor ?? '').trim();

  if (!/^\d{4}-\d{2}-\d{2}$/.test(texto)) {
    return null;
  }

  const fecha = new Date(`${texto}T12:00:00`);
  return Number.isNaN(fecha.getTime()) ? null : fecha;
};

const esErrorCorreoEmpleadoDuplicado = (
  error: unknown,
): boolean =>
  typeof error === 'object' &&
  error !== null &&
  'code' in error &&
  (error as { code?: string }).code === 'P2002';

const mapearEmpleadoSafeStep = (empleado: any) => ({
  idEmpleado: empleado.id_empleado,
  nombre: empleado.nombre,
  puesto: empleado.puesto,
  departamento: empleado.departamento,
  telefono: empleado.telefono,
  correo: empleado.correo,
  salario: Number(empleado.salario ?? 0),
  fechaIngreso: empleado.fecha_ingreso,
  estado: empleado.estado,
});

app.get('/api/empleados', async (req, res) => {
  try {
    const buscar = String(req.query.buscar ?? '')
      .trim()
      .toLowerCase();
    const departamento = String(
      req.query.departamento ?? '',
    ).trim();
    const estado = String(req.query.estado ?? '').trim();

    const registros = await prisma.empleados.findMany({
      orderBy: [
        { estado: 'asc' },
        { nombre: 'asc' },
      ],
    });

    const todosLosEmpleados = registros.map(
      mapearEmpleadoSafeStep,
    );

    const departamentos = Array.from(
      new Set(
        todosLosEmpleados.map(
          (empleado) => empleado.departamento,
        ),
      ),
    ).sort((a, b) => a.localeCompare(b));

    const empleados = todosLosEmpleados.filter((empleado) => {
      const coincideBusqueda =
        !buscar ||
        empleado.nombre.toLowerCase().includes(buscar) ||
        empleado.puesto.toLowerCase().includes(buscar) ||
        empleado.departamento.toLowerCase().includes(buscar) ||
        (empleado.correo ?? '').toLowerCase().includes(buscar) ||
        (empleado.telefono ?? '').toLowerCase().includes(buscar);

      const coincideDepartamento =
        !departamento || empleado.departamento === departamento;

      const coincideEstado =
        !estado || empleado.estado === estado;

      return (
        coincideBusqueda &&
        coincideDepartamento &&
        coincideEstado
      );
    });

    const resumen = todosLosEmpleados.reduce(
      (acumulado, empleado) => {
        acumulado.totalEmpleados += 1;

        if (empleado.estado === 'Activo') {
          acumulado.empleadosActivos += 1;
          acumulado.nominaMensual += empleado.salario;
        } else {
          acumulado.empleadosInactivos += 1;
        }

        return acumulado;
      },
      {
        totalEmpleados: 0,
        empleadosActivos: 0,
        empleadosInactivos: 0,
        departamentos: departamentos.length,
        nominaMensual: 0,
      },
    );

    res.json({
      departamentos,
      resumen,
      empleados,
    });
  } catch (error) {
    console.error('Error al consultar empleados:', error);

    res.status(500).json({
      message: 'No se pudieron consultar los empleados',
    });
  }
});

app.post('/api/empleados', async (req, res) => {
  try {
    const {
      nombre,
      puesto,
      departamento,
      telefono,
      correo,
      salario,
      fechaIngreso,
      estado,
    } = req.body ?? {};

    const nombreNormalizado = String(nombre ?? '').trim();
    const puestoNormalizado = String(puesto ?? '').trim();
    const departamentoNormalizado = String(
      departamento ?? '',
    ).trim();
    const telefonoNormalizado = String(telefono ?? '').trim();
    const correoNormalizado = String(correo ?? '')
      .trim()
      .toLowerCase();
    const salarioNumero = Number(salario);
    const fecha = fechaEmpleadoValida(fechaIngreso);
    const estadoNormalizado = String(
      estado ?? 'Activo',
    ).trim();

    if (nombreNormalizado.length < 3) {
      return res.status(400).json({
        message: 'Escribe un nombre válido',
      });
    }

    if (puestoNormalizado.length < 2) {
      return res.status(400).json({
        message: 'Escribe un puesto válido',
      });
    }

    if (departamentoNormalizado.length < 2) {
      return res.status(400).json({
        message: 'Escribe un departamento válido',
      });
    }

    if (
      telefonoNormalizado &&
      !telefonoEmpleadoValido(telefonoNormalizado)
    ) {
      return res.status(400).json({
        message: 'Escribe un teléfono válido',
      });
    }

    if (
      correoNormalizado &&
      !correoEmpleadoValido(correoNormalizado)
    ) {
      return res.status(400).json({
        message: 'Escribe un correo válido',
      });
    }

    if (!Number.isFinite(salarioNumero) || salarioNumero < 0) {
      return res.status(400).json({
        message: 'Escribe un salario válido',
      });
    }

    if (!fecha) {
      return res.status(400).json({
        message: 'Selecciona una fecha de ingreso válida',
      });
    }

    if (
      !estadosEmpleadoSafeStep.includes(
        estadoNormalizado as (typeof estadosEmpleadoSafeStep)[number],
      )
    ) {
      return res.status(400).json({
        message: 'Selecciona un estado válido',
      });
    }

    const empleado = await prisma.empleados.create({
      data: {
        nombre: nombreNormalizado,
        puesto: puestoNormalizado,
        departamento: departamentoNormalizado,
        telefono: telefonoNormalizado || null,
        correo: correoNormalizado || null,
        salario: salarioNumero,
        fecha_ingreso: fecha,
        estado: estadoNormalizado,
      },
    });

    res.status(201).json({
      message: 'Empleado registrado correctamente',
      empleado: {
        idEmpleado: empleado.id_empleado,
        nombre: empleado.nombre,
      },
    });
  } catch (error) {
    console.error('Error al registrar empleado:', error);

    if (esErrorCorreoEmpleadoDuplicado(error)) {
      return res.status(409).json({
        message: 'Ya existe un empleado con ese correo',
      });
    }

    res.status(500).json({
      message: 'No se pudo registrar el empleado',
    });
  }
});

app.put('/api/empleados/:id', async (req, res) => {
  try {
    const idEmpleado = Number(req.params.id);

    if (!Number.isInteger(idEmpleado) || idEmpleado <= 0) {
      return res.status(400).json({
        message: 'El identificador del empleado no es válido',
      });
    }

    const empleadoExistente = await prisma.empleados.findUnique({
      where: { id_empleado: idEmpleado },
    });

    if (!empleadoExistente) {
      return res.status(404).json({
        message: 'El empleado no existe',
      });
    }

    const {
      nombre,
      puesto,
      departamento,
      telefono,
      correo,
      salario,
      fechaIngreso,
      estado,
    } = req.body ?? {};

    const nombreNormalizado = String(nombre ?? '').trim();
    const puestoNormalizado = String(puesto ?? '').trim();
    const departamentoNormalizado = String(
      departamento ?? '',
    ).trim();
    const telefonoNormalizado = String(telefono ?? '').trim();
    const correoNormalizado = String(correo ?? '')
      .trim()
      .toLowerCase();
    const salarioNumero = Number(salario);
    const fecha = fechaEmpleadoValida(fechaIngreso);
    const estadoNormalizado = String(estado ?? '').trim();

    if (nombreNormalizado.length < 3) {
      return res.status(400).json({
        message: 'Escribe un nombre válido',
      });
    }

    if (puestoNormalizado.length < 2) {
      return res.status(400).json({
        message: 'Escribe un puesto válido',
      });
    }

    if (departamentoNormalizado.length < 2) {
      return res.status(400).json({
        message: 'Escribe un departamento válido',
      });
    }

    if (
      telefonoNormalizado &&
      !telefonoEmpleadoValido(telefonoNormalizado)
    ) {
      return res.status(400).json({
        message: 'Escribe un teléfono válido',
      });
    }

    if (
      correoNormalizado &&
      !correoEmpleadoValido(correoNormalizado)
    ) {
      return res.status(400).json({
        message: 'Escribe un correo válido',
      });
    }

    if (!Number.isFinite(salarioNumero) || salarioNumero < 0) {
      return res.status(400).json({
        message: 'Escribe un salario válido',
      });
    }

    if (!fecha) {
      return res.status(400).json({
        message: 'Selecciona una fecha de ingreso válida',
      });
    }

    if (
      !estadosEmpleadoSafeStep.includes(
        estadoNormalizado as (typeof estadosEmpleadoSafeStep)[number],
      )
    ) {
      return res.status(400).json({
        message: 'Selecciona un estado válido',
      });
    }

    const empleado = await prisma.empleados.update({
      where: { id_empleado: idEmpleado },
      data: {
        nombre: nombreNormalizado,
        puesto: puestoNormalizado,
        departamento: departamentoNormalizado,
        telefono: telefonoNormalizado || null,
        correo: correoNormalizado || null,
        salario: salarioNumero,
        fecha_ingreso: fecha,
        estado: estadoNormalizado,
      },
    });

    res.json({
      message: 'Empleado actualizado correctamente',
      empleado: {
        idEmpleado: empleado.id_empleado,
        nombre: empleado.nombre,
      },
    });
  } catch (error) {
    console.error('Error al actualizar empleado:', error);

    if (esErrorCorreoEmpleadoDuplicado(error)) {
      return res.status(409).json({
        message: 'Ya existe un empleado con ese correo',
      });
    }

    res.status(500).json({
      message: 'No se pudo actualizar el empleado',
    });
  }
});

app.patch('/api/empleados/:id/estado', async (req, res) => {
  try {
    const idEmpleado = Number(req.params.id);
    const estado = String(req.body?.estado ?? '').trim();

    if (!Number.isInteger(idEmpleado) || idEmpleado <= 0) {
      return res.status(400).json({
        message: 'El identificador del empleado no es válido',
      });
    }

    if (
      !estadosEmpleadoSafeStep.includes(
        estado as (typeof estadosEmpleadoSafeStep)[number],
      )
    ) {
      return res.status(400).json({
        message: 'Selecciona un estado válido',
      });
    }

    const empleadoExistente = await prisma.empleados.findUnique({
      where: { id_empleado: idEmpleado },
    });

    if (!empleadoExistente) {
      return res.status(404).json({
        message: 'El empleado no existe',
      });
    }

    const empleado = await prisma.empleados.update({
      where: { id_empleado: idEmpleado },
      data: { estado },
    });

    res.json({
      message: 'Estado actualizado correctamente',
      empleado: {
        idEmpleado: empleado.id_empleado,
        nombre: empleado.nombre,
        estado: empleado.estado,
      },
    });
  } catch (error) {
    console.error('Error al cambiar estado del empleado:', error);

    res.status(500).json({
      message: 'No se pudo cambiar el estado del empleado',
    });
  }
});









app.listen(port, () => {
  console.log(`SafeStep API ejecutándose en http://localhost:${port}`);
});