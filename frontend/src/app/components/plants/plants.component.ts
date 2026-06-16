import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { AuthService } from '../../services/auth.service';
import { Plant } from '../../models/models';

@Component({
  selector: 'app-plants',
  standalone: true,
  imports: [FormsModule],
  template: `
    <h2>Plants</h2>
    <div class="card">
      <h3>{{ editing.plantId ? 'Edit' : 'Register' }} Plant</h3>
      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;">
        <input [(ngModel)]="editing.name"          placeholder="Name" />
        <input [(ngModel)]="editing.location"      placeholder="Location" />
        <input [(ngModel)]="editing.state"         placeholder="State" />
        <input [(ngModel)]="editing.expectedPower" type="number" placeholder="Expected Power (W)" />
      </div>
      <div style="margin-top:12px;">
        <button (click)="save()">Save</button>
        @if (editing.plantId) { <button class="secondary" (click)="reset()" style="margin-left:8px;">Cancel</button> }
      </div>
    </div>
    <div class="card">
      <table>
        <thead><tr><th>ID</th><th>Name</th><th>Location</th><th>State</th><th>Owner</th><th></th></tr></thead>
        <tbody>
          @for (p of plants; track p.plantId) {
            <tr>
              <td>{{ p.plantId }}</td><td>{{ p.name }}</td><td>{{ p.location }}</td>
              <td>{{ p.state }}</td><td>{{ p.ownerId }}</td>
              <td>
                <button (click)="edit(p)">Edit</button>
                <button class="secondary" (click)="remove(p.plantId)" style="margin-left:4px;">Delete</button>
              </td>
            </tr>
          }
        </tbody>
      </table>
    </div>
  `
})
export class PlantsComponent implements OnInit {
  plants: Plant[] = [];
  editing: Partial<Plant> = {};
  constructor(private api: ApiService, private auth: AuthService) {}

  ngOnInit() { this.load(); }
  load() {
    const u = this.auth.user();
    if (u?.role === 'PLANT_OWNER') this.api.plantsByOwner(u.userId).subscribe(p => this.plants = p);
    else this.api.plants().subscribe(p => this.plants = p);
  }
  edit(p: Plant) { this.editing = { ...p }; }
  reset() { this.editing = {}; }
  save() {
    const u = this.auth.user();
    if (!this.editing.ownerId && u?.role === 'PLANT_OWNER') this.editing.ownerId = u.userId;
    const id = this.editing.plantId;
    const op = id ? this.api.updatePlant(id, this.editing as Plant) : this.api.createPlant(this.editing);
    op.subscribe(() => { this.reset(); this.load(); });
  }
  remove(id: number) { this.api.deletePlant(id).subscribe(() => this.load()); }
}
