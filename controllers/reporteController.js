const reporteModel = require('../models/reporteModel');

// =====================================================
// VALIDACIÓN DE FECHAS
// =====================================================

const validarFechas = (req, res) => {
  const { desde, hasta } = req.query;

  if (!desde || !hasta) {
    res.status(400).json({
      error: 'Debe indicar fecha desde y fecha hasta.',
    });
    return null;
  }

  if (desde > hasta) {
    res.status(400).json({
      error: 'La fecha desde no puede ser posterior a la fecha hasta.',
    });
    return null;
  }

  return { desde, hasta };
};

// =====================================================
// REPORTE GENERAL
// =====================================================

const obtenerReporte = async (req, res, next) => {
  try {
    const { modulo, inicio, fin } = req.query;

    if (!modulo) {
      return res.status(400).json({
        error: 'Debe indicar un módulo para generar el reporte.',
      });
    }

    const MODULOS_PERMITIDOS = [
      'ventas',
      'rentabilidad',
      'productos',
      'compras',
      'gastos',
      'caja',
      'clientes',
      'cuenta_corriente',
      'stock',
      'facturacion',
      'proveedores',
      'inventario',
    ];

    if (!MODULOS_PERMITIDOS.includes(modulo)) {
      return res.status(400).json({
        error: 'Módulo de reporte inválido.',
      });
    }

    if (!inicio || !fin) {
      return res.status(400).json({
        error: 'Debe indicar fecha de inicio y fecha de fin.',
      });
    }

    if (inicio > fin) {
      return res.status(400).json({
        error: 'La fecha de inicio no puede ser posterior a la fecha de fin.',
      });
    }

    const reporte = await reporteModel.obtenerReporte({
      modulo,
      inicio,
      fin,
    });

    res.json(reporte);
  } catch (error) {
    next(error);
  }
};

// =====================================================
// VENTAS
// =====================================================

const ventas = async (req, res, next) => {
  try {
    const fechas = validarFechas(req, res);
    if (!fechas) return;

    const { desde, hasta } = fechas;

    const [
      resumen,
      porDia,
      productos,
    ] = await Promise.all([
      reporteModel.reporteVentas(desde, hasta),
      reporteModel.reporteVentasPorDia(desde, hasta),
      reporteModel.reporteProductosVendidos(desde, hasta),
    ]);

    res.json({
      periodo: { desde, hasta },
      resumen,
      porDia,
      productos,
    });
  } catch (err) {
    next(err);
  }
};

// =====================================================
// VENTAS POR CATEGORÍA
// =====================================================

const ventasPorCategoria = async (req, res, next) => {
  try {
    const fechas = validarFechas(req, res);
    if (!fechas) return;

    const { desde, hasta } = fechas;

    const reporte = await reporteModel.reporteVentasPorCategoria(
      desde,
      hasta
    );

    res.json({
      periodo: { desde, hasta },
      categorias: reporte,
    });
  } catch (err) {
    next(err);
  }
};

// =====================================================
// RENTABILIDAD
// =====================================================

const rentabilidad = async (req, res, next) => {
  try {
    const fechas = validarFechas(req, res);
    if (!fechas) return;

    const { desde, hasta } = fechas;

    const [
      resumen,
      porProducto,
      porDia,
    ] = await Promise.all([
      reporteModel.reporteRentabilidad(desde, hasta),
      reporteModel.reporteRentabilidadPorProducto(desde, hasta),
      reporteModel.reporteRentabilidadPorDia(desde, hasta),
    ]);

    res.json({
      periodo: { desde, hasta },
      resumen,
      porProducto,
      porDia,
    });
  } catch (err) {
    next(err);
  }
};

// =====================================================
// FACTURAS
// =====================================================

const facturas = async (req, res, next) => {
  try {
    const fechas = validarFechas(req, res);
    if (!fechas) return;

    const { desde, hasta } = fechas;

    const [
      resumen,
      porDia,
      notasCredito,
    ] = await Promise.all([
      reporteModel.reporteFacturas(desde, hasta),
      reporteModel.reporteFacturasPorDia(desde, hasta),
      reporteModel.reporteNotasCredito(desde, hasta),
    ]);

    res.json({
      periodo: { desde, hasta },
      resumen,
      porDia,
      notasCredito,
    });
  } catch (err) {
    next(err);
  }
};

// =====================================================
// FACTURAS ANULADAS
// =====================================================

const facturasAnuladas = async (req, res, next) => {
  try {
    const fechas = validarFechas(req, res);
    if (!fechas) return;

    const { desde, hasta } = fechas;

    const reporte = await reporteModel.reporteFacturasAnuladas(
      desde,
      hasta
    );

    res.json({
      periodo: { desde, hasta },
      facturas: reporte,
    });
  } catch (err) {
    next(err);
  }
};

// =====================================================
// NOTAS DE CRÉDITO POR ESTADO
// =====================================================

const notasCreditoPorEstado = async (req, res, next) => {
  try {
    const fechas = validarFechas(req, res);
    if (!fechas) return;

    const { desde, hasta } = fechas;

    const reporte = await reporteModel.reporteNotasCreditoPorEstado(
      desde,
      hasta
    );

    res.json({
      periodo: { desde, hasta },
      estados: reporte,
    });
  } catch (err) {
    next(err);
  }
};

// =====================================================
// DETALLE DE NOTAS DE CRÉDITO
// =====================================================

const notasCreditoDetalle = async (req, res, next) => {
  try {
    const fechas = validarFechas(req, res);
    if (!fechas) return;

    const { desde, hasta } = fechas;

    const reporte = await reporteModel.reporteNotasCreditoDetalle(
      desde,
      hasta
    );

    res.json({
      periodo: { desde, hasta },
      detalle: reporte,
    });
  } catch (err) {
    next(err);
  }
};

// =====================================================
// COMPRAS
// =====================================================

const compras = async (req, res, next) => {
  try {
    const fechas = validarFechas(req, res);
    if (!fechas) return;

    const { desde, hasta } = fechas;

    const [
      resumen,
      porDia,
      porProveedor,
      productos,
    ] = await Promise.all([
      reporteModel.reporteCompras(desde, hasta),
      reporteModel.reporteComprasPorDia(desde, hasta),
      reporteModel.reporteComprasPorProveedor(desde, hasta),
      reporteModel.reporteProductosComprados(desde, hasta),
    ]);

    res.json({
      periodo: { desde, hasta },
      resumen,
      porDia,
      porProveedor,
      productos,
    });
  } catch (err) {
    next(err);
  }
};

// =====================================================
// COMPRAS SUGERIDAS
// =====================================================

const comprasSugeridas = async (req, res, next) => {
  try {
    const fechas = validarFechas(req, res);
    if (!fechas) return;

    const { desde, hasta } = fechas;

    const reporte = await reporteModel.reporteComprasSugeridas(
      desde,
      hasta
    );

    res.json({
      periodo: { desde, hasta },
      comprasSugeridas: reporte,
    });
  } catch (err) {
    next(err);
  }
};

// =====================================================
// COMPRAS SUGERIDAS PENDIENTES
// =====================================================

const comprasSugeridasPendientes = async (req, res, next) => {
  try {
    const reporte =
      await reporteModel.reporteComprasSugeridasPendientes();

    res.json({
      comprasSugeridas: reporte,
    });
  } catch (err) {
    next(err);
  }
};

// =====================================================
// GASTOS
// =====================================================

const gastos = async (req, res, next) => {
  try {
    const fechas = validarFechas(req, res);
    if (!fechas) return;

    const { desde, hasta } = fechas;

    const [
      resumen,
      porDia,
      porCategoria,
    ] = await Promise.all([
      reporteModel.reporteGastos(desde, hasta),
      reporteModel.reporteGastosPorDia(desde, hasta),
      reporteModel.reporteGastosPorCategoria(desde, hasta),
    ]);

    res.json({
      periodo: { desde, hasta },
      resumen,
      porDia,
      porCategoria,
    });
  } catch (err) {
    next(err);
  }
};

// =====================================================
// CAJA
// =====================================================

const caja = async (req, res, next) => {
  try {
    const fechas = validarFechas(req, res);
    if (!fechas) return;

    const { desde, hasta } = fechas;

    const [
      resumen,
      porDia,
      porFormaPago,
      porOrigen,
      movimientos,
    ] = await Promise.all([
      reporteModel.reporteCaja(desde, hasta),
      reporteModel.reporteCajaPorDia(desde, hasta),
      reporteModel.reporteCajaPorFormaPago(desde, hasta),
      reporteModel.reporteCajaPorOrigen(desde, hasta),
      reporteModel.reporteMovimientosCaja(desde, hasta),
    ]);

    res.json({
      periodo: { desde, hasta },
      resumen,
      porDia,
      porFormaPago,
      porOrigen,
      movimientos,
    });
  } catch (err) {
    next(err);
  }
};

// =====================================================
// CLIENTES
// =====================================================

const clientes = async (req, res, next) => {
  try {
    const fechas = validarFechas(req, res);
    if (!fechas) return;

    const { desde, hasta } = fechas;

    const [
      resumen,
      porDia,
      clientesDetalle,
    ] = await Promise.all([
      reporteModel.reporteClientes(desde, hasta),
      reporteModel.reporteClientesPorDia(desde, hasta),
      reporteModel.reporteClientesDetalle(desde, hasta),
    ]);

    res.json({
      periodo: { desde, hasta },
      resumen,
      porDia,
      clientes: clientesDetalle,
    });
  } catch (err) {
    next(err);
  }
};

// =====================================================
// CUENTA CORRIENTE
// =====================================================

const cuentaCorriente = async (req, res, next) => {
  try {
    const fechas = validarFechas(req, res);
    if (!fechas) return;

    const { desde, hasta } = fechas;

    const [
      resumen,
      porDia,
      porCliente,
      movimientos,
    ] = await Promise.all([
      reporteModel.reporteCuentaCorriente(desde, hasta),
      reporteModel.reporteCuentaCorrientePorDia(desde, hasta),
      reporteModel.reporteCuentaCorrientePorCliente(desde, hasta),
      reporteModel.reporteMovimientosCuentaCorriente(desde, hasta),
    ]);

    res.json({
      periodo: { desde, hasta },
      resumen,
      porDia,
      porCliente,
      movimientos,
    });
  } catch (err) {
    next(err);
  }
};

// =====================================================
// STOCK
// =====================================================

const stock = async (req, res, next) => {
  try {
    const fechas = validarFechas(req, res);
    if (!fechas) return;

    const { desde, hasta } = fechas;

    const [
      resumen,
      stockActual,
      porDia,
      movimientos,
    ] = await Promise.all([
      reporteModel.reporteStock(desde, hasta),
      reporteModel.reporteStockActual(),
      reporteModel.reporteStockPorDia(desde, hasta),
      reporteModel.reporteMovimientosStock(desde, hasta),
    ]);

    res.json({
      periodo: { desde, hasta },
      resumen,
      stockActual,
      porDia,
      movimientos,
    });
  } catch (err) {
    next(err);
  }
};

// =====================================================
// AJUSTES DE INVENTARIO
// =====================================================

const ajustesInventario = async (req, res, next) => {
  try {
    const fechas = validarFechas(req, res);
    if (!fechas) return;

    const { desde, hasta } = fechas;

    const [
      resumen,
      porMotivo,
      detalle,
    ] = await Promise.all([
      reporteModel.reporteAjustesInventario(desde, hasta),
      reporteModel.reporteAjustesInventarioPorMotivo(desde, hasta),
      reporteModel.reporteDetalleAjustesInventario(desde, hasta),
    ]);

    res.json({
      periodo: { desde, hasta },
      resumen,
      porMotivo,
      detalle,
    });
  } catch (err) {
    next(err);
  }
};

// =====================================================
// PRODUCTOS
// =====================================================

const productos = async (req, res, next) => {
  try {
    const reporte = await reporteModel.reporteProductos();

    res.json({
      productos: reporte,
    });
  } catch (err) {
    next(err);
  }
};

// =====================================================
// PRODUCTOS POR CATEGORÍA
// =====================================================

const productosPorCategoria = async (req, res, next) => {
  try {
    const reporte = await reporteModel.reporteProductosPorCategoria();

    res.json({
      categorias: reporte,
    });
  } catch (err) {
    next(err);
  }
};

// =====================================================
// PRODUCTOS SIN STOCK
// =====================================================

const productosSinStock = async (req, res, next) => {
  try {
    const reporte = await reporteModel.reporteProductosSinStock();

    res.json({
      productos: reporte,
    });
  } catch (err) {
    next(err);
  }
};

// =====================================================
// PRODUCTOS SIN VENTAS
// =====================================================

const productosSinVentas = async (req, res, next) => {
  try {
    const fechas = validarFechas(req, res);
    if (!fechas) return;

    const { desde, hasta } = fechas;

    const reporte = await reporteModel.reporteProductosSinVentas(
      desde,
      hasta
    );

    res.json({
      periodo: { desde, hasta },
      productos: reporte,
    });
  } catch (err) {
    next(err);
  }
};

// =====================================================
// HISTORIAL DE PRECIOS
// =====================================================

const historialPrecios = async (req, res, next) => {
  try {
    const fechas = validarFechas(req, res);
    if (!fechas) return;

    const { desde, hasta } = fechas;

    const reporte = await reporteModel.reporteHistorialPrecios(
      desde,
      hasta
    );

    res.json({
      periodo: { desde, hasta },
      historial: reporte,
    });
  } catch (err) {
    next(err);
  }
};

// =====================================================
// HISTORIAL DE COSTOS
// =====================================================

const historialCostos = async (req, res, next) => {
  try {
    const fechas = validarFechas(req, res);
    if (!fechas) return;

    const { desde, hasta } = fechas;

    const reporte = await reporteModel.reporteHistorialCostos(
      desde,
      hasta
    );

    res.json({
      periodo: { desde, hasta },
      historial: reporte,
    });
  } catch (err) {
    next(err);
  }
};

// =====================================================
// PROVEEDORES
// =====================================================

const proveedores = async (req, res, next) => {
  try {
    const reporte = await reporteModel.reporteProveedores();

    res.json({
      proveedores: reporte,
    });
  } catch (err) {
    next(err);
  }
};

// =====================================================
// PRODUCTOS POR PROVEEDOR
// =====================================================

const productosPorProveedor = async (req, res, next) => {
  try {
    const reporte = await reporteModel.reporteProductosPorProveedor();

    res.json({
      productos: reporte,
    });
  } catch (err) {
    next(err);
  }
};

// =====================================================
// EVOLUCIÓN DEL COSTO POR PROVEEDOR
// =====================================================

const evolucionCostoProveedor = async (req, res, next) => {
  try {
    const fechas = validarFechas(req, res);
    if (!fechas) return;

    const { desde, hasta } = fechas;

    const reporte = await reporteModel.reporteEvolucionCostoProveedor(
      desde,
      hasta
    );

    res.json({
      periodo: { desde, hasta },
      evolucion: reporte,
    });
  } catch (err) {
    next(err);
  }
};

// =====================================================
// EXPORTACIÓN
// =====================================================

module.exports = {
  obtenerReporte,

  ventas,
  ventasPorCategoria,

  rentabilidad,

  facturas,
  facturasAnuladas,

  notasCreditoPorEstado,
  notasCreditoDetalle,

  compras,
  comprasSugeridas,
  comprasSugeridasPendientes,

  gastos,

  caja,

  clientes,

  cuentaCorriente,

  stock,

  ajustesInventario,

  productos,
  productosPorCategoria,
  productosSinStock,
  productosSinVentas,

  historialPrecios,
  historialCostos,

  proveedores,
  productosPorProveedor,
  evolucionCostoProveedor,
};