import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { Panel } from '../../models/models';

@Component({
  selector: 'app-panels',
  standalone: true,
  imports: [FormsModule],
  template: `
    <h2>Panels</h2>
    <div class="card">
      <h3>{{ editing.panelId ? 'Edit' : 'Add' }} Panel</h3>
      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;">
        <input [(ngModel)]="editing.plantId"        type="number" placeholder="Plant ID" />
        <input [(ngModel)]="editing.voltage"        type="number" placeholder="Voltage" />
        <input [(ngModel)]="editing.current"        type="number" placeholder="Current" />
        <input [(ngModel)]="editing.power"          type="number" placeholder="Power" />
        <input [(ngModel)]="editing.expectedPower"  type="number" placeholder="Expected Power" />
        <input [(ngModel)]="editing.efficiency"     type="number" placeholder="Efficiency 0..1" />
        <input [(ngModel)]="editing.temperature"    type="number" placeholder="Temp °C" />
        <input [(ngModel)]="editing.rowPosition"    type="number" placeholder="Row" />
        <input [(ngModel)]="editing.columnPosition" type="number" placeholder="Col" />
      </div>
      <div style="margin-top:12px;">
        <button (click)="save()">Save</button>
        @if (editing.panelId) { <button class="secondary" (click)="reset()" style="margin-left:8px;">Cancel</button> }
      </div>
    </div>
    <div class="card">
      <table>
        <thead><tr><th>ID</th><th>Plant</th><th>Pos</th><th>V</th><th>A</th><th>W</th><th>Temp</th><th>Status</th><th></th></tr></thead>
        <tbody>
          @for (p of panels; track p.panelId) {
            <tr>
              <td>{{ p.panelId }}</td><td>{{ p.plantId }}</td>
              <td>{{ p.rowPosition }},{{ p.columnPosition }}</td>
              <td>{{ p.voltage }}</td><td>{{ p.current }}</td><td>{{ p.power }}</td><td>{{ p.temperature }}</td>
              <td>{{ p.status }}</td>
              <td>
                <button (click)="edit(p)">Edit</button>
                <button class="secondary" (click)="remove(p.panelId)" style="margin-left:4px;">Delete</button>
              </td>
            </tr>
          }
        </tbody>
      </table>
    </div>
  `
})
export class PanelsComponent implements OnInit {
  panels: Panel[] = [];
  editing: Partial<Panel> = {};
  constructor(private api: ApiService) {}
  ngOnInit() { this.load(); }
  load() { this.api.panels().subscribe(p => this.panels = p); }
  edit(p: Panel) { this.editing = { ...p }; }
  reset() { this.editing = {}; }
  save() {
    const id = this.editing.panelId;
    const op = id ? this.api.updatePanel(id, this.editing as Panel) : this.api.createPanel(this.editing);
    op.subscribe(() => { this.reset(); this.load(); });
  }
  remove(id: number) { this.api.deletePanel(id).subscribe(() => this.load()); }
}
