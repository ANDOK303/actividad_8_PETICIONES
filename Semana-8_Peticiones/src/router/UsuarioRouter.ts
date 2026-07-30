import { IncomingMessage, ServerResponse } from "http";
import { UsuarioService } from "../service/UsuarioService";

const service = new UsuarioService();

export async function routes(req: IncomingMessage, res: ServerResponse) {

    res.setHeader("Content-Type", "application/json");

    const url = req.url ?? "";
    const metodo = req.method ?? "";

    try {

        // GET | Listar Usuarios
        if (metodo === "GET" && url === "/usuarios") {

            const usuarios = await service.listar();

            res.writeHead(200);

            res.end(JSON.stringify(usuarios));

            return;
        }

        // POST | Agregar Usuarios
        if (metodo === "POST" && url === "/usuarios/crear") {
            let body = "";

            req.on("data", chunk => {
                body += chunk;
            });

            req.on("end", async () => {
                try {
                    
                    const usuario = JSON.parse(body);

                    await service.agregar(usuario);

                    res.writeHead(201);

                    res.end(JSON.stringify({
                        mensaje: "Usuario agregado correctamete."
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

        // PUT | Actualizar usuarios
       if (metodo === "PUT" && url === "/usuarios/actualizar") {
            let body = "";

            req.on("data", chunk => {
                body += chunk;
            });

            req.on("end", async () => {
                try {

                    const usuario = JSON.parse(body);

                    await service.actualizar(usuario);

                    res.writeHead(200);

                    res.end(JSON.stringify({
                        mensaje: "Usuario actualizado correctamente."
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


        // DELETE | Eliminar usuarios
         if (metodo === "DELETE" && url.startsWith("/usuarios/eliminar/")) {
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
                    mensaje: "Usuario eliminado correctamente."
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