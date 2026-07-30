import { IncomingMessage, ServerResponse } from "http";
import { ProductoService } from "../service/ProductoService";

const service = new ProductoService();

export async function routes(req: IncomingMessage, res: ServerResponse) {

    res.setHeader("Content-Type", "application/json");

    const url = req.url ?? "";
    const metodo = req.method ?? "";

    try {

        // GET | Listar Productos
        if (metodo === "GET" && url === "/productos") {

            const productos = await service.listar();

            res.writeHead(200);

            res.end(JSON.stringify(productos));

            return;
        }

        // POST | Agregar Productos
        if (metodo === "POST" && url === "/productos/crear") {
            let body = "";

            req.on("data", chunk => {
                body += chunk;
            });

            req.on("end", async () => {
                try {

                    const producto = JSON.parse(body);

                    await service.agregar(producto);

                    res.writeHead(201);

                    res.end(JSON.stringify({
                        mensaje: "Producto agregado correctamente."
                    }));

                } catch (error) {

                    res.writeHead(400);

                    res.end(JSON.stringify({
                        mensaje: (error as Error).message
                    }));
                }
            })

            return;
        }

        // PUT | Actualizar productos
        if (metodo === "PUT" && url === "/productos/actualizar") {
            let body = "";

            req.on("data", chunk => {
                body += chunk;
            });

            req.on("end", async () => {
                try {

                    const producto = JSON.parse(body);

                    await service.actualizar(producto);

                    res.writeHead(200);

                    res.end(JSON.stringify({
                        mensaje: "Producto actualizado correctamente."
                    }));

                } catch (error) {

                    res.writeHead(400);

                    res.end(JSON.stringify({
                        mensaje: (error as Error).message
                    }));
                }
            })

            return;
        }

        // DELETE | Eliminar productos
        if (metodo === "DELETE" && url.startsWith("/productos/eliminar/")) {
            try {

                const partes = url.split("/");
                const id = Number(partes[partes.length - 1]);

                if (isNaN(id)) {
                    res.writeHead(400);
                    res.end(JSON.stringify({
                        mensaje: "El ID proporcionado no es válido."
                    }));
                    return;
                }

                await service.eliminar(id);

                res.writeHead(200);

                res.end(JSON.stringify({
                    mensaje: "Producto eliminado correctamente."
                }));

            } catch (error) {

                res.writeHead(400);

                res.end(JSON.stringify({
                    mensaje: (error as Error).message
                }));
            }

            return;
        }
    } catch (error) {
        res.writeHead(500);

        res.end(JSON.stringify({
            mensaje: (error as Error).message
        }));

    }
}
