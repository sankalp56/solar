import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { Role, User } from '../../models/models';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [FormsModule],
  template: `
    <h2>Users</h2>
    <div class="card">
      <h3>Create User</h3>
      <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:8px;">
        <input [(ngModel)]="form.name"     placeholder="Name" />
        <input [(ngModel)]="form.email"    placeholder="Email" />
        <input [(ngModel)]="form.password" placeholder="Password" />
        <select [(ngModel)]="form.role">
          <option value="ADMIN">Admin</option>
          <option value="MANAGER">Manager</option>
          <option value="TECHNICIAN">Technician</option>
          <option value="PLANT_OWNER">Plant Owner</option>
        </select>
        <input [(ngModel)]="form.state"    placeholder="State" />
      </div>
      <button (click)="save()" style="margin-top:12px;">Create</button>
    </div>
    <div class="card">
      <table>
        <thead><tr><th>ID</th><th>Name</th><th>Email</th><th>Role</th><th>State</th><th></th></tr></thead>
        <tbody>
          @for (u of users; track u.userId) {
            <tr>
              <td>{{ u.userId }}</td><td>{{ u.name }}</td><td>{{ u.email }}</td>
              <td>{{ u.role }}</td><td>{{ u.state }}</td>
              <td><button class="secondary" (click)="remove(u.userId)">Delete</button></td>
            </tr>
          }
        </tbody>
      </table>
    </div>
  `
})
export class UsersComponent implements OnInit {
  users: User[] = [];
  form: { name: string; email: string; password: string; role: Role; state: string } =
    { name: '', email: '', password: '', role: 'TECHNICIAN', state: '' };

  constructor(private api: ApiService) {}
  ngOnInit() { this.load(); }
  load() { this.api.users().subscribe(u => this.users = u); }
  save() {
    this.api.createUser(this.form).subscribe(() => {
      this.form = { name: '', email: '', password: '', role: 'TECHNICIAN', state: '' };
      this.load();
    });
  }
  remove(id: number) { this.api.deleteUser(id).subscribe(() => this.load()); }
}
