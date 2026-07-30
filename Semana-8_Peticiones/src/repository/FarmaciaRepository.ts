import { readFile, writeFile } from "fs/promises";
import { Farmacia } from "../models/Farmacia";

export class FarmaciaRepository {
    // Dar la ruta de donde se almacenara mi archivo JSON
    private ruta = "./src/data/farmacias.json";

    // Método para obtener farmacias | mostar datos
    async obtenerFarmacias(): Promise<Farmacia[]> {
        try {
            const datos = await readFile(this.ruta, "utf-8");

            return JSON.parse(datos);
        } catch (error) {
            console.log(error);
            return [];
        }
    }

    // Método para guardar farmacias | escribir datos
    async guardarFarmacias(farmacia: Farmacia[]): Promise<void> {
        try {
            await writeFile(
                this.ruta,
                JSON.stringify(farmacia, null, 4)
            );

        } catch (error) {
            console.log(error);
        }
    }
}
