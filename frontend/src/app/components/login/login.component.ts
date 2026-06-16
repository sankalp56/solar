import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div style="display:flex;align-items:center;justify-content:center;min-height:100vh;">
      <div class="card" style="width:360px;">
        <h2>Solar Monitoring</h2>
        <p style="color:#6b7280;font-size:14px;">Demo: admin&#64;solar.com / admin · manager&#64;solar.com / manager · tech&#64;solar.com / tech · owner&#64;solar.com / owner</p>
        <div style="margin:8px 0;"><input [(ngModel)]="email" placeholder="Email" /></div>
        <div style="margin:8px 0;"><input [(ngModel)]="password" type="password" placeholder="Password" /></div>
        <button (click)="login()">Sign in</button>
        @if (error) { <p style="color:#dc2626;">{{ error }}</p> }
      </div>
    </div>
  `
})
export class LoginComponent {
  email = ''; password = ''; error = '';
  constructor(private auth: AuthService, private router: Router) {}
  login() {
    this.auth.login(this.email, this.password).subscribe({
      next: () => this.router.navigate(['/dashboard']),
      error: () => this.error = 'Invalid credentials'
    });
  }
}
