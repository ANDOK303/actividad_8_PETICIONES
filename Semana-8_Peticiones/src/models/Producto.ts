import { Estado } from "../enum/Estado";

export interface Producto {
    id: number;
    nombre: string;
    precio: number;
    stock: number;
    categoria: string;
    estado: Estado;
}
