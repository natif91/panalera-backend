const express = require('express');

const router = express.Router();

const reportesController = require('../controllers/reporteController');

const verificarToken = require('../middlewares/auth');
const verificarRol = require('../middlewares/roles');

const accesoReportes = [
  verificarToken,
  verificarRol(['dueno']),
];

// =====================================================
// REPORTE GENERAL
// =====================================================

router.get(
  '/',
  ...accesoReportes,
  reportesController.obtenerReporte
);

// =====================================================
// VENTAS
// =====================================================

router.get(
  '/ventas',
  ...accesoReportes,
  reportesController.ventas
);

router.get(
  '/ventas-por-categoria',
  ...accesoReportes,
  reportesController.ventasPorCategoria
);

// =====================================================
// RENTABILIDAD
// =====================================================

router.get(
  '/rentabilidad',
  ...accesoReportes,
  reportesController.rentabilidad
);

// =====================================================
// FACTURACIÓN
// =====================================================

router.get(
  '/facturas',
  ...accesoReportes,
  reportesController.facturas
);

router.get(
  '/facturas-anuladas',
  ...accesoReportes,
  reportesController.facturasAnuladas
);

// =====================================================
// NOTAS DE CRÉDITO
// =====================================================

router.get(
  '/notas-credito-por-estado',
  ...accesoReportes,
  reportesController.notasCreditoPorEstado
);

router.get(
  '/notas-credito-detalle',
  ...accesoReportes,
  reportesController.notasCreditoDetalle
);

// =====================================================
// COMPRAS
// =====================================================

router.get(
  '/compras',
  ...accesoReportes,
  reportesController.compras
);

// =====================================================
// COMPRAS SUGERIDAS
// =====================================================

router.get(
  '/compras-sugeridas',
  ...accesoReportes,
  reportesController.comprasSugeridas
);

router.get(
  '/compras-sugeridas-pendientes',
  ...accesoReportes,
  reportesController.comprasSugeridasPendientes
);

// =====================================================
// GASTOS
// =====================================================

router.get(
  '/gastos',
  ...accesoReportes,
  reportesController.gastos
);

// =====================================================
// CAJA
// =====================================================

router.get(
  '/caja',
  ...accesoReportes,
  reportesController.caja
);

// =====================================================
// CLIENTES
// =====================================================

router.get(
  '/clientes',
  ...accesoReportes,
  reportesController.clientes
);

// =====================================================
// CUENTA CORRIENTE
// =====================================================

router.get(
  '/cuenta-corriente',
  ...accesoReportes,
  reportesController.cuentaCorriente
);

// =====================================================
// STOCK
// =====================================================

router.get(
  '/stock',
  ...accesoReportes,
  reportesController.stock
);

// =====================================================
// AJUSTES DE INVENTARIO
// =====================================================

router.get(
  '/ajustes-inventario',
  ...accesoReportes,
  reportesController.ajustesInventario
);

// =====================================================
// PRODUCTOS
// =====================================================

router.get(
  '/productos',
  ...accesoReportes,
  reportesController.productos
);

router.get(
  '/productos-por-categoria',
  ...accesoReportes,
  reportesController.productosPorCategoria
);

router.get(
  '/productos-sin-stock',
  ...accesoReportes,
  reportesController.productosSinStock
);

router.get(
  '/productos-sin-ventas',
  ...accesoReportes,
  reportesController.productosSinVentas
);

// =====================================================
// HISTORIAL DE PRECIOS Y COSTOS
// =====================================================

router.get(
  '/historial-precios',
  ...accesoReportes,
  reportesController.historialPrecios
);

router.get(
  '/historial-costos',
  ...accesoReportes,
  reportesController.historialCostos
);

// =====================================================
// PROVEEDORES
// =====================================================

router.get(
  '/proveedores',
  ...accesoReportes,
  reportesController.proveedores
);

router.get(
  '/productos-por-proveedor',
  ...accesoReportes,
  reportesController.productosPorProveedor
);

router.get(
  '/evolucion-costo-proveedor',
  ...accesoReportes,
  reportesController.evolucionCostoProveedor
);

module.exports = router;