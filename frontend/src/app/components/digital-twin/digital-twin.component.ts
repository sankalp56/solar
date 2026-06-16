import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';
import { Panel, Plant } from '../../models/models';

@Component({
  selector: 'app-digital-twin',
  standalone: true,
  template: `
    <h2>Digital Twin</h2>
    <div class="card">
      <label>Plant: </label>
      <select (change)="select($any($event.target).value)" style="width:auto;">
        @for (p of plants; track p.plantId) {
          <option [value]="p.plantId">{{ p.name }}</option>
        }
      </select>
    </div>
    @if (panels.length) {
      <div class="card">
        <div class="grid" [style.gridTemplateColumns]="'repeat(' + cols + ', 1fr)'">
          @for (panel of panels; track panel.panelId) {
            <div class="panel-cell" [class]="'status-' + panel.status" [title]="tooltip(panel)">
              {{ panel.rowPosition }},{{ panel.columnPosition }}
            </div>
          }
        </div>
        <div style="display:flex;gap:16px;margin-top:12px;font-size:14px;">
          <div><span class="panel-cell status-NORMAL" style="display:inline-block;width:12px;height:12px;border-radius:3px;"></span> Normal</div>
          <div><span class="panel-cell status-WARNING" style="display:inline-block;width:12px;height:12px;border-radius:3px;"></span> Warning</div>
          <div><span class="panel-cell status-FAULT" style="display:inline-block;width:12px;height:12px;border-radius:3px;"></span> Fault</div>
        </div>
      </div>
    }
  `
})
export class DigitalTwinComponent implements OnInit {
  plants: Plant[] = [];
  panels: Panel[] = [];
  cols = 4;

  constructor(private api: ApiService) {}
  ngOnInit() {
    this.api.plants().subscribe(ps => {
      this.plants = ps;
      if (ps.length) this.select(ps[0].plantId);
    });
  }
  select(plantId: number | string) {
    this.api.panelsByPlant(Number(plantId)).subscribe(ps => {
      this.panels = ps.sort((a, b) => a.rowPosition - b.rowPosition || a.columnPosition - b.columnPosition);
      this.cols = Math.max(1, ...ps.map(p => p.columnPosition + 1));
    });
  }
  tooltip(p: Panel) {
    return `Panel ${p.panelId} · ${p.power}W · ${p.temperature}°C` + (p.faultType ? ` · ${p.faultType}` : '');
  }
}
