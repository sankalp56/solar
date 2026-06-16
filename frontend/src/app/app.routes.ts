import { Routes } from '@angular/router';
import { authGuard, roleGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
  { path: 'login', loadComponent: () => import('./components/login/login.component').then(m => m.LoginComponent) },
  {
    path: '',
    canActivate: [authGuard],
    loadComponent: () => import('./components/layout/layout.component').then(m => m.LayoutComponent),
    children: [
      { path: 'dashboard',    loadComponent: () => import('./components/dashboard/dashboard.component').then(m => m.DashboardComponent) },
      { path: 'twin',         loadComponent: () => import('./components/digital-twin/digital-twin.component').then(m => m.DigitalTwinComponent) },
      { path: 'panels',       loadComponent: () => import('./components/panels/panels.component').then(m => m.PanelsComponent) },
      { path: 'tickets',      loadComponent: () => import('./components/tickets/tickets.component').then(m => m.TicketsComponent) },
      { path: 'plants',       canActivate: [roleGuard(['ADMIN', 'PLANT_OWNER'])],
                              loadComponent: () => import('./components/plants/plants.component').then(m => m.PlantsComponent) },
      { path: 'users',        canActivate: [roleGuard(['ADMIN'])],
                              loadComponent: () => import('./components/users/users.component').then(m => m.UsersComponent) },
    ]
  },
  { path: '**', redirectTo: 'dashboard' }
];
