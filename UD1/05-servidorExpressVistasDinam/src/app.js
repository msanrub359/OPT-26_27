"use strict"
//importar el módulo Http
import express from "express";
import {config} from "dotenv";

//cargar las variables|constantes del entorno
config();
const PORT=process.env.PORT || 4000

//crear el servidor
const app = express();
//configurar las vistas dinámicas
app.set("view engine", "ejs");
app.set ("views","./src/views");

//crear un objeto
const estudiantes =[
    "Ana Martín Pérez",
    "Pablo García Castellanos",
    "Lucía Martos Cano"
]

//definir rutas
app.get("/", (req, res)=>{
    res.send("¡Hola, mundo! Servidor de Express.js funcionando...");
});
app.get("/about", (req, res)=>{
    res.send("¡Estamos en la página about");
});
app.get("/saludo/:nombre", (req, res)=>{
    console.log(req.params);
    const nombre=req.params.nombre
    res.status(200).send(`Bienvenid@ a Express: ${nombre}`);
});
app.get("/personas", (req,res)=>{
    res.render("inicio",{
       titulo: "Página de personas",
       nombre: "Mariluz Sánchez Rubio",
       curso: "2DAW",
       estudiantes: estudiantes
    })
})
//app.use registra middleware. Se ejecuta cuando ninguna de las rutas
//anteriores haya respondido.
app.use((req,res)=>{
    res.status(404).send("Página no encontrada")
})



//inciar el servidor y escuchar en el puerto definido
app.listen(PORT, ()=>{
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
})