export type TicketStatus =
  | "recibido"
  | "diagnostico"
  | "reparacion"
  | "listo";

export interface Ticket {
  id: string;
  title: string;
  description: string;
  status: TicketStatus;
  createdAt: string;
}