"use strict"
//importar el módulo Http
import express from "express";
import {config} from "dotenv";
import { routerAlumnos } from "./routes/alumnos.routes.js";

//cargar las variables|constantes del entorno
config();
const PORT=process.env.PORT || 4000

//crear el servidor
const app = express();

app.use("/api", routerAlumnos);
//definir rutas
app.get("/", (req, res)=>{
    res.send("¡Hola, mundo! Servidor de Express.js con rutas. Funcionando...");
});
//app.use registra middleware. Se ejecuta cuando ninguna de las rutas
//anteriores haya respondido.
app.use((req,res)=>{
    res.status(404).send("Página no encontrada")
})



//inciar el servidor y escuchar en el puerto definido
app.listen(PORT, ()=>{
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
})