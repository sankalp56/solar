import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Panel, Plant, Ticket, TicketStatus, User } from '../models/models';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private base = environment.apiUrl;
  constructor(private http: HttpClient) {}

  // dashboard
  overview()                 { return this.http.get<any>(`${this.base}/dashboard/overview`); }
  series(filter: string)     { return this.http.get<any>(`${this.base}/dashboard/series?filter=${filter}`); }

  // plants
  plants()                   { return this.http.get<Plant[]>(`${this.base}/plants`); }
  plantsByOwner(ownerId: number) { return this.http.get<Plant[]>(`${this.base}/plants/owner/${ownerId}`); }
  plantsByState(state: string)   { return this.http.get<Plant[]>(`${this.base}/plants/state/${state}`); }
  createPlant(p: Partial<Plant>) { return this.http.post<Plant>(`${this.base}/plants`, p); }
  updatePlant(id: number, p: Plant) { return this.http.put<Plant>(`${this.base}/plants/${id}`, p); }
  deletePlant(id: number)    { return this.http.delete<void>(`${this.base}/plants/${id}`); }

  // panels
  panels()                   { return this.http.get<Panel[]>(`${this.base}/panels`); }
  panelsByPlant(plantId: number) { return this.http.get<Panel[]>(`${this.base}/panels/plant/${plantId}`); }
  createPanel(p: Partial<Panel>) { return this.http.post<Panel>(`${this.base}/panels`, p); }
  updatePanel(id: number, p: Panel) { return this.http.put<Panel>(`${this.base}/panels/${id}`, p); }
  deletePanel(id: number)    { return this.http.delete<void>(`${this.base}/panels/${id}`); }

  // tickets
  tickets()                  { return this.http.get<Ticket[]>(`${this.base}/tickets`); }
  ticketsByPlant(plantId: number) { return this.http.get<Ticket[]>(`${this.base}/tickets/plant/${plantId}`); }
  ticketsByTech(techId: number) { return this.http.get<Ticket[]>(`${this.base}/tickets/technician/${techId}`); }
  assignTicket(id: number, techId: number) { return this.http.put<Ticket>(`${this.base}/tickets/${id}/assign/${techId}`, {}); }
  updateTicketStatus(id: number, status: TicketStatus) {
    return this.http.put<Ticket>(`${this.base}/tickets/${id}/status`, { status });
  }

  // users
  users()                    { return this.http.get<User[]>(`${this.base}/users`); }
  usersByRole(role: string)  { return this.http.get<User[]>(`${this.base}/users/role/${role}`); }
  createUser(u: Partial<User> & { password: string }) { return this.http.post<User>(`${this.base}/users`, u); }
  deleteUser(id: number)     { return this.http.delete<void>(`${this.base}/users/${id}`); }
}
