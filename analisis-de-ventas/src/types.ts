export interface SalesData {
  Cliente: string;
  País: string;
  Canal: string;
  "forma de pago": string;
  producto: string;
  vendedor: string;
  fecha: Date;
  ventas: number;
  cantidad: number;
}

export interface FilterState {
  fechaInicio: Date | null;
  fechaFin: Date | null;
  país: string[];
  canal: string[];
  vendedor: string[];
  producto: string[];
  formaPago: string[];
}
