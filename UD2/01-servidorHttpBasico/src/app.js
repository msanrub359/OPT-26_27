"use strict"
//importar el módulo Http
import http from "http";
//crear una constante con el puerto
const PORT=3000;

//crear el servidor
const server= http.createServer((req,res)=>{
    //verificar la ruta de la solicitud
    if (req.url === "/"){
        res.statusCode=200;
        res.setHeader('Content-Type', 'text/plain;charset=utf-8');
        res.end('¡Hola, Bienvenid@ al servidor Http de Node.js')
    }else if(req.url === "/about"){
        res.statusCode=200;
        res.setHeader('Content-Type', 'text/html;charset=utf-8');
        res.end('<h1>Está en la página about</h1>')
    }else{
         res.statusCode=404;
        res.setHeader('Content-Type', 'text/plain;charset=utf-8');
        res.end('Error! La página  no encontrada')
    }
})

//inciar el servidor y escuchar en el puerto definido
server.listen(PORT, ()=>{
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
})