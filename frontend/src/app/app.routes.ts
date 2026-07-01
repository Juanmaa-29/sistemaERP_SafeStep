import { Routes } from '@angular/router';
import { MainLayout } from './layout/main-layout/main-layout';
import { DashboardPage } from './features/dashboard/pages/dashboard-page/dashboard-page';
import { VentasPage } from './features/ventas/pages/ventas-page/ventas-page';
import { ComprasPage } from './features/compras/pages/compras-page/compras-page';
import { InventarioPage } from './features/inventario/pages/inventario-page/inventario-page';
import { ProductosPage } from './features/productos/pages/productos-page/productos-page';
import { ClientesPage } from './features/clientes/pages/clientes-page/clientes-page';
import { ProveedoresPage } from './features/proveedores/pages/proveedores-page/proveedores-page';
import { PagosCajaPage } from './features/pagos-caja/pages/pagos-caja-page/pagos-caja-page';
import { EmpleadosPage } from './features/empleados/pages/empleados-page/empleados-page';

export const routes: Routes = [
  {
    path: '',
    component: MainLayout,
    children: [
      {
        path: '',
        pathMatch: 'full',
        redirectTo: 'dashboard',
      },
      {
        path: 'dashboard',
        component: DashboardPage,
        title: 'Dashboard | SafeStep ERP',
      },
      {
        path: 'ventas',
        component: VentasPage,
        title: 'Ventas | SafeStep ERP',
      },
      {
        path: 'compras',
        component: ComprasPage,
        title: 'Compras | SafeStep ERP',
      },
      {
        path: 'inventario',
        component: InventarioPage,
        title: 'Inventario | SafeStep ERP',
      },
      {
        path: 'productos',
        component: ProductosPage,
        title: 'Productos | SafeStep ERP',
      },
      {
        path: 'clientes',
        component: ClientesPage,
        title: 'Clientes | SafeStep ERP',
      },
      {
        path: 'proveedores',
        component: ProveedoresPage,
        title: 'Proveedores | SafeStep ERP',
      },
      {
        path: 'pagos',
        component: PagosCajaPage,
        title: 'Pagos y caja | SafeStep ERP',
      },
      {
        path: 'empleados',
        component: EmpleadosPage,
        title: 'Empleados | SafeStep ERP',
      },
    ],
  },
  {
    path: '**',
    redirectTo: 'dashboard',
  },
];
