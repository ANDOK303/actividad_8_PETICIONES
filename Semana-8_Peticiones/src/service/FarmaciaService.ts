import { FarmaciaRepository } from "../repository/FarmaciaRepository";
import { Farmacia } from "../models/Farmacia";

export class FarmaciaService {
    private repository = new FarmaciaRepository();

    // Método para listar
    async listar(): Promise<Farmacia[]> {
        return await this.repository.obtenerFarmacias();
    }

    // Métdodo para agregar
    async agregar(farmacia: Farmacia): Promise<void> {
        const farmacias = await this.repository.obtenerFarmacias();

        const existe = farmacias.some(f => f.id === farmacia.id);

        if (existe) {
            throw new Error("Ya existe una farmacia con ese ID.");
        }

        farmacias.push(farmacia);

        await this.repository.guardarFarmacias(farmacias);
    }

    // Método para actualizar
    async actualizar(farmacia: Farmacia): Promise<void> {
        try {
            const farmacias = await this.repository.obtenerFarmacias();

            const indice = farmacias.findIndex(f => f.id === farmacia.id);

            if (indice === -1) {
                console.log("La farmacia no existe.");
                return;
            }

            farmacias[indice] = farmacia;

            await this.repository.guardarFarmacias(farmacias);

            console.log("Farmacia Actualizada.");
        } catch (error) {
            console.log("Error al actualizar la farmacia.");
        }
    }

    // Método para eliminar
    async eliminar(id: number): Promise<void> {
        try {
            const farmacias = await this.repository.obtenerFarmacias();

            const nuevos = farmacias.filter(f => f.id !== id);

            if (nuevos.length === farmacias.length) {
                false;
            }

            await this.repository.guardarFarmacias(nuevos);

            console.log("Farmacia eliminada.");
        } catch (error) {
            console.log("Error al eliminar.");
        }
    }
}
