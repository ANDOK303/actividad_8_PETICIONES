import { IncomingMessage, ServerResponse } from "http";
import { FarmaciaService } from "../service/FarmaciaService";

const service = new FarmaciaService();

export async function routes(req: IncomingMessage, res: ServerResponse) {

    res.setHeader("Content-Type", "application/json");

    const url = req.url ?? "";
    const metodo = req.method ?? "";

    try {

        // GET | Listar Farmacias
        if (metodo === "GET" && url === "/farmacia") {

            const farmacias = await service.listar();

            res.writeHead(200);

            res.end(JSON.stringify(farmacias));

            return;
        }

        // POST | Agregar Farmacias
        if (metodo === "POST" && url === "/farmacia/crear") {
            let body = "";

            req.on("data", chunk => {
                body += chunk;
            });

            req.on("end", async () => {
                try {

                    const farmacia = JSON.parse(body);

                    await service.agregar(farmacia);

                    res.writeHead(201);

                    res.end(JSON.stringify({
                        mensaje: "Farmacia agregada correctamente."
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

        // PUT | Actualizar farmacias
        if (metodo === "PUT" && url === "/farmacia/actualizar") {
            let body = "";

            req.on("data", chunk => {
                body += chunk;
            });

            req.on("end", async () => {
                try {

                    const farmacia = JSON.parse(body);

                    await service.actualizar(farmacia);

                    res.writeHead(200);

                    res.end(JSON.stringify({
                        mensaje: "Farmacia actualizada correctamente."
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

        // DELETE | Eliminar farmacias
        if (metodo === "DELETE" && url.startsWith("/farmacia/eliminar/")) {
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
                    mensaje: "Farmacia eliminada correctamente."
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
