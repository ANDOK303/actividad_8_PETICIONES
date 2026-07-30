import { readFile, writeFile } from "fs/promises";
import { Producto } from "../models/Producto";

export class ProductoRepository {
    // Dar la ruta de donde se almacenara mi archivo JSON
    private ruta = "./src/data/productos.json";

    // Método para obtener productos | mostar datos
    async obtenerProductos(): Promise<Producto[]> {
        try {
            const datos = await readFile(this.ruta, "utf-8");

            return JSON.parse(datos);
        } catch (error) {
            console.log(error);
            return [];
        }
    }

    // Método para guardar productos | escribir datos
    async guardarProductos(producto: Producto[]): Promise<void> {
        try {
            await writeFile(
                this.ruta,
                JSON.stringify(producto, null, 4)
            );

        } catch (error) {
            console.log(error);
        }
    }
}
