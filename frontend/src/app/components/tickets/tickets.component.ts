import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DatePipe } from '@angular/common';
import { ApiService } from '../../services/api.service';
import { AuthService } from '../../services/auth.service';
import { Ticket, TicketStatus, User } from '../../models/models';

@Component({
  selector: 'app-tickets',
  standalone: true,
  imports: [FormsModule, DatePipe],
  template: `
    <h2>Tickets</h2>
    <div class="card">
      <table>
        <thead><tr>
          <th>ID</th><th>Plant</th><th>Panel</th><th>Type</th><th>Status</th>
          <th>Assigned</th><th>Created</th><th>Actions</th>
        </tr></thead>
        <tbody>
          @for (t of tickets; track t.ticketId) {
            <tr>
              <td>{{ t.ticketId }}</td><td>{{ t.plantId }}</td><td>{{ t.panelId }}</td>
              <td>{{ t.type }}</td>
              <td><span class="badge" [class]="t.status">{{ t.status }}</span></td>
              <td>{{ t.assignedTechnicianId ?? '—' }}</td>
              <td>{{ t.createdDate | date:'short' }}</td>
              <td>
                @if (role === 'MANAGER' || role === 'ADMIN') {
                  <select (change)="assign(t, $any($event.target).value)">
                    <option value="">Assign…</option>
                    @for (tech of technicians; track tech.userId) {
                      <option [value]="tech.userId">{{ tech.name }}</option>
                    }
                  </select>
                }
                @if (role === 'TECHNICIAN' && t.assignedTechnicianId === me?.userId) {
                  <select (change)="updateStatus(t, $any($event.target).value)">
                    <option value="">Status…</option>
                    <option value="IN_PROGRESS">In Progress</option>
                    <option value="COMPLETED">Resolved</option>
                  </select>
                }
              </td>
            </tr>
          }
        </tbody>
      </table>
    </div>
  `
})
export class TicketsComponent implements OnInit {
  tickets: Ticket[] = [];
  technicians: User[] = [];
  me = this.auth.user();
  role = this.me?.role;

  constructor(private api: ApiService, private auth: AuthService) {}

  ngOnInit() {
    this.load();
    if (this.role === 'MANAGER' || this.role === 'ADMIN') {
      this.api.usersByRole('TECHNICIAN').subscribe(u => this.technicians = u);
    }
  }

  load() {
    if (this.role === 'TECHNICIAN' && this.me) {
      this.api.ticketsByTech(this.me.userId).subscribe(t => this.tickets = t);
    } else {
      this.api.tickets().subscribe(t => this.tickets = t);
    }
  }

  assign(t: Ticket, techId: string) {
    if (!techId) return;
    this.api.assignTicket(t.ticketId, Number(techId)).subscribe(() => this.load());
  }
  updateStatus(t: Ticket, status: string) {
    if (!status) return;
    this.api.updateTicketStatus(t.ticketId, status as TicketStatus).subscribe(() => this.load());
  }
}
