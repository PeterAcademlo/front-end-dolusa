// Tipos básicos según la documentación
export interface TipoArea {
  idTipo: number;
  nombre: string;
  descripcion: string;
}

export interface Area {
  idArea: number;
  tipo: TipoArea;
  nombre: string;
  piso: number;
  capacidad: number;
  precioBase: number;
  reservable: boolean;
  estado: 'activa' | 'inactiva';
}

export interface Evento {
  idEvento: number;
  nombre: string;
  fecha: string;
  horaInicio: string;
  horaFin: string;
  descripcion: string;
  estado: 'programado' | 'activo' | 'finalizado' | 'cancelado';
}

export interface Cliente {
  idCliente: number;
  nombre: string;
  apellido: string;
  dni: string;
  celular: string;
  email: string;
  creadoEn: string;
}

export interface Reserva {
  idReserva: number
  cliente: Cliente
  evento: Evento
  area: Area
  usuario: { idUsuario: number; nombre: string }
  cantidadPersonas: number
  observacion: string
  estadoReserva: { idEstado: number; nombre: 'pendiente' | 'confirmada' | 'asistio' | 'cancelada' }
  fechaReserva: string
}

export interface MetodoPago {
  idMetodo: number;
  nombre: string;
}

export interface Pago {
  idPago: number;
  reserva: Reserva;
  metodo: MetodoPago;
  monto: number;
  estadoPago: 'pendiente' | 'completado' | 'anulado';
  comprobante: string;
  fechaPago: string;
}

export interface UsuarioSistema {
  idUsuario: number;
  nombre: string;
  usuario: string;
  rol: 'admin' | 'cajero';
  activo: boolean;
}

export interface RecaudacionPorEvento {
  id_evento: number;
  nombre_evento: string;
  total_recaudado: number;
  total_reservas: number;
  por_metodo: Array<{
    metodo: string;
    cantidad: number;
    total: number;
  }>;
}

export interface ResumenPorEvento {
  por_area: Array<{
    area: string;
    cantidad: number;
    total: number;
  }>;
  por_metodo: Array<{
    metodo: string;
    cantidad: number;
    total: number;
  }>;
}