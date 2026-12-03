"use strict"
import { Router} from "express";

//crear el objeto de rutas
const router = Router();

router.get("/alumnos", (req,res)=>{
    res.send("Mostrando todos los alumnos")
})
router.post("/alumnos", (req,res)=>{
    res.send("Creando un alumno")
})

router.put("/alumnos", (req,res)=>{
    res.send("Actualizar un alumno")
})

router.patch("/alumnos", (req,res)=>{
    res.send("Actualiza parcialmente un alumno")
})

router.delete("/alumnos", (req,res)=>{
    res.send("Elimina un alumno")
})

export {router as routerAlumnos} //exportamos las rutas de alumnos