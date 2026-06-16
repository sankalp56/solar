import { Component, OnInit } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [DecimalPipe],
  template: `
    <h2>Dashboard</h2>
    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:16px;">
      <div class="card"><div>Plants</div><h2>{{ overview?.plants ?? '—' }}</h2></div>
      <div class="card"><div>Panels</div><h2>{{ overview?.panels ?? '—' }}</h2></div>
      <div class="card"><div>Open Tickets</div><h2>{{ overview?.openTickets ?? '—' }}</h2></div>
      <div class="card"><div>Current Power (W)</div><h2>{{ overview?.currentPowerW | number:'1.0-0' }}</h2></div>
    </div>
    <div class="card">
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <h3>Energy</h3>
        <select [value]="filter" (change)="setFilter($any($event.target).value)">
          <option value="daily">Daily</option>
          <option value="weekly">Weekly</option>
          <option value="monthly">Monthly</option>
        </select>
      </div>
      <div style="display:flex;gap:2px;height:140px;align-items:end;margin-top:12px;">
        @for (v of series; track $index) {
          <div style="flex:1;background:#2563eb;border-radius:2px;" [style.height.%]="v / max * 100"></div>
        }
      </div>
      <small>Total energy: {{ overview?.totalEnergyKWh | number:'1.0-1' }} kWh</small>
    </div>
  `
})
export class DashboardComponent implements OnInit {
  overview: any;
  series: number[] = [];
  filter = 'daily';
  get max() { return Math.max(1, ...this.series); }

  constructor(private api: ApiService) {}
  ngOnInit() { this.load(); }

  setFilter(f: string) { this.filter = f; this.load(); }

  load() {
    this.api.overview().subscribe(d => this.overview = d);
    this.api.series(this.filter).subscribe(d => this.series = d.data ?? []);
  }
}
