"use strict"
import { Router} from "express";
import { getAlumnos,getAlumnosId,postAlumnos,putAlumnos,patchAlumnos,deleteAlumnos } from "../controllers/alumnos.controllers.js";

//crear el objeto de rutas
const router = Router();

router.get("/alumnos", getAlumnos);
router.get("/alumnos/:id", getAlumnosId);
router.post("/alumnos", postAlumnos)
router.put("/alumnos/:id", putAlumnos)
router.patch("/alumnos/:id", patchAlumnos)
router.delete("/alumnos/:id", deleteAlumnos)

export {router as routerAlumnos} //exportamos las rutas de alumnos