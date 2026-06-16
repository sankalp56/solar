import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  template: `
    <div class="app">
      <aside class="sidebar">
        <h3>☀ Solar</h3>
        <a routerLink="/dashboard" routerLinkActive="active">Dashboard</a>
        <a routerLink="/twin"      routerLinkActive="active">Digital Twin</a>
        <a routerLink="/panels"    routerLinkActive="active">Panels</a>
        <a routerLink="/tickets"   routerLinkActive="active">Tickets</a>
        @if (role() === 'ADMIN' || role() === 'PLANT_OWNER') {
          <a routerLink="/plants"  routerLinkActive="active">Plants</a>
        }
        @if (role() === 'ADMIN') {
          <a routerLink="/users"   routerLinkActive="active">Users</a>
        }
      </aside>
      <div class="main">
        <div class="topbar">
          <div>{{ auth.user()?.name }} · <small>{{ role() }}</small></div>
          <button class="secondary" (click)="logout()">Logout</button>
        </div>
        <div class="container"><router-outlet /></div>
      </div>
    </div>
  `
})
export class LayoutComponent {
  constructor(public auth: AuthService, private router: Router) {}
  role() { return this.auth.user()?.role; }
  logout() { this.auth.logout(); this.router.navigate(['/login']); }
}
