import { Estado } from "../enum/Estado";

export interface Farmacia {
    id: number;
    nombre: string;
    direccion: string;
    telefono: string;
    horario: string;
    estado: Estado;
}
