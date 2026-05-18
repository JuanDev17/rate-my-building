import { Routes } from '@angular/router';
import { Home } from '../pages/home/home';


export const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('../pages/home/home').then((m) => m.Home),
    },
    {
        path: 'admin',
        loadComponent: () => import('../pages/admin/admin').then((m) => m.Admin),
    },
    {
        path: 'logout',
        loadComponent: () => import('../pages/Logout/logout').then((m) => m.Logout),
    },
    {
        path: 'dashboard',
        loadComponent: () => import('../pages/dashboard/dashboard').then((m) => m.Dashboard),
    },
      {
        path: 'buildings',
        loadComponent: () => import('../pages/buildings/buildings').then((m) => m.Buildings) },
];