import { Destino } from './destino';
import { Turista } from './turista';

export interface Reserva {
  reservaId: number;
  destinoId: number;
  turistaId: number;
  fechaReserva: string;
  cantidadPersonas: number;
  montoTotal: number;
  destino?: Destino;
  turista?: Turista;
}

export interface ReservaCreateDto {
  destinoId: number;
  turistaId: number;
  fechaReserva?: string;
  cantidadPersonas: number;
}
