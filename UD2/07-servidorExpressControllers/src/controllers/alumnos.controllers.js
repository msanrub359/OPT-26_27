import { aAlumnos } from "../data/alumnos.js"

/**
 * Obtiene todos los alumnos
 * @route GET /api/alumnos
 * @param {Request} req -Petición por HTTP
 * @param {Response} res - Respuesta por HTPP
 */
export const getAlumnos= (req,res)=>{
    res.status(200).json({
        data:aAlumnos,
        total:aAlumnos.length
    })
}

/**
 * Obtiene solo el alumno que coincida con el id
 * @route GET /api/alumnos/:id
 * @param {Request} req -Petición por HTTP
 * @param {Response} res - Respuesta por HTPP
 */
export const getAlumnosId= (req,res)=>{
    const {id} =req.params

    const alumno= aAlumnos.find (alumno => alumno.id ===Number(id));
    if (!alumno){
        res.status(404).json({message:"Alumno no existe"})
    }
    res.status(200).json({
        data:alumno
    })
}

/**
 * Insetar un nuevo alumno
 * @route POST /api/alumnos
 * @param {Request} req -Petición por HTTP
 * @param {Response} res - Respuesta por HTPP
 */
export const postAlumnos= (req,res)=>{
    // res.status(200).json({
    //     data:aAlumnos,
    //     tota:aAlumnos.length
    // })
}
/**
 * Reemplazar por completo un alumno ya existente
 * @route PUT /api/alumnos/:id
 * @param {Request} req -Petición por HTTP
 * @param {Response} res - Respuesta por HTPP
 */
export const putAlumnos= (req,res)=>{
    // res.status(200).json({
    //     data:aAlumnos,
    //     tota:aAlumnos.length
    // })
}

/**
 * Reemplazar parcialmete un alumno ya existente
 * @route PATCH /api/alumnos/:id
 * @param {Request} req -Petición por HTTP
 * @param {Response} res - Respuesta por HTPP
 */
export const patchAlumnos= (req,res)=>{
    // res.status(200).json({
    //     data:aAlumnos,
    //     tota:aAlumnos.length
    // })
}

/**
 * Elimina un alumno ya existente
 * @route DELETE /api/alumnos/:id
 * @param {Request} req -Petición por HTTP
 * @param {Response} res - Respuesta por HTPP
 */
export const deleteAlumnos= (req,res)=>{
    const {id} =req.params

    const posAlumno= aAlumnos.findIndex (alumno => alumno.id ===Number(id));
    if (posAlumno==-1){
        res.status(404).json({message:"Alumno no existe"})
    }
    //eliminar el alumnos
    const alumnoDel= aAlumnos.splice(posAlumno,1);
    if (!alumnoDel){
        res.status(400).json({message:`Error!!! El alumno cuyo id es ${id}`})
    }
    res.status(200).json({
        message: `El alumno cuyo id es ${alumnoDel[0].id} ha sido eliminado`,
        data:alumnoDel
    })
}