import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

interface MenuItem {
  label: string;
  icon: string;
  route: string;
}

@Component({
  selector: 'app-sidebar',
  imports: [
    RouterLink,
    RouterLinkActive,
  ],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss',
})
export class Sidebar {
  readonly menuItems: MenuItem[] = [
    {
      label: 'Dashboard',
      icon: '▦',
      route: '/dashboard',
    },
    {
      label: 'Ventas',
      icon: '◉',
      route: '/ventas',
    },
    {
      label: 'Compras',
      icon: '▣',
      route: '/compras',
    },
    {
      label: 'Inventario',
      icon: '□',
      route: '/inventario',
    },
    {
      label: 'Productos',
      icon: '◇',
      route: '/productos',
    },
    {
      label: 'Clientes',
      icon: '♙',
      route: '/clientes',
    },
    {
      label: 'Proveedores',
      icon: '♜',
      route: '/proveedores',
    },
    {
      label: 'Pagos y caja',
      icon: '$',
      route: '/pagos',
    },
    /**
     * {
      label: 'Soporte',
      icon: '!',
      route: '/soporte',
    },
     */

    {
      label: 'Empleados',
      icon: '♟',
      route: '/empleados',
    },
  ];
}
