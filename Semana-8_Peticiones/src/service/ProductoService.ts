import { ProductoRepository } from "../repository/ProductoRepository";
import { Producto } from "../models/Producto";

export class ProductoService {
    private repository = new ProductoRepository();

    // Método para listar
    async listar(): Promise<Producto[]> {
        return await this.repository.obtenerProductos();
    }

    // Métdodo para agregar
    async agregar(producto: Producto): Promise<void> {
        const productos = await this.repository.obtenerProductos();

        const existe = productos.some(p => p.id === producto.id);

        if (existe) {
            throw new Error("Ya existe un producto con ese ID.");
        }

        productos.push(producto);

        await this.repository.guardarProductos(productos);
    }

    // Método para actualizar
    async actualizar(producto: Producto): Promise<void> {
        try {
            const productos = await this.repository.obtenerProductos();

            const indice = productos.findIndex(p => p.id === producto.id);

            if (indice === -1) {
                console.log("El producto no existe.");
                return;
            }

            productos[indice] = producto;

            await this.repository.guardarProductos(productos);

            console.log("Producto Actualizado.");
        } catch (error) {
            console.log("Error al actualizar el producto.");
        }
    }

    // Método para eliminar
    async eliminar(id: number): Promise<void> {
        try {
            const productos = await this.repository.obtenerProductos();

            const nuevos = productos.filter(p => p.id !== id);

            if (nuevos.length === productos.length) {
                false;
            }

            await this.repository.guardarProductos(nuevos);

            console.log("Producto eliminado.");
        } catch (error) {
            console.log("Error al eliminar.");
        }
    }
}
