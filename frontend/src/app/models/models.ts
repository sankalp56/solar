export type Role = 'ADMIN' | 'MANAGER' | 'TECHNICIAN' | 'PLANT_OWNER';
export type PanelStatus = 'NORMAL' | 'WARNING' | 'FAULT';
export type TicketStatus = 'PENDING' | 'IN_PROGRESS' | 'COMPLETED';
export type TicketType =
  | 'ELECTRICAL_FAULT'
  | 'HARDWARE_DAMAGE'
  | 'CLEANING_REQUIRED'
  | 'CRITICAL_EMERGENCY';

export interface User { userId: number; name: string; email: string; role: Role; state: string; }
export interface Plant { plantId: number; name: string; location: string; state: string; ownerId: number; expectedPower: number; }
export interface Panel {
  panelId: number; plantId: number; voltage: number; current: number; power: number;
  expectedPower: number; efficiency: number; baselineEfficiency: number; temperature: number;
  status: PanelStatus; faultType?: TicketType; lastMaintenance?: string; lastCleaning?: string;
  totalEnergy: number; currentState: number; rowPosition: number; columnPosition: number;
}
export interface Ticket {
  ticketId: number; plantId: number; panelId: number; type: TicketType;
  status: TicketStatus; assignedTechnicianId?: number; createdDate: string;
  resolvedDate?: string; description: string;
}
