const express = require('express');
const fs = require('fs').promises; //usamos promesas para no bloquear el servidor
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const app = express();
const PORT = 3000;
const SECRET_KEY = "mi_clave_secreta_super_segura"; //clave para firmar los tokens

app.use(express.json()); //middleware para entender archivos JSON en las peticiones

//funciones de ayuda (manejo de archivos con fs.promises)

const leerArchivo = async (nombre) => {
    try {
        const data = await fs.readFile(`./${nombre}.json`, 'utf-8');
        return JSON.parse(data);
    } catch (error) {
        return []; //si el archivo no existe o esta vacio, devolvemos un array vacio
    }
};

const escribirArchivo = async (nombre, datos) => {
    await fs.writeFile(`./${nombre}.json`, JSON.stringify(datos, null, 2));
};

//middleware de autenticacion 

//codigo que protege las rutas privadas
const autenticarToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; //el formato es "Bearer TOKEN"

    if (!token) return res.status(401).json({ mensaje: "Acceso denegado. No hay token." });

    jwt.verify(token, SECRET_KEY, (err, usuario) => {
        if (err) return res.status(403).json({ mensaje: "Token invalido o expirado." });
        req.user = usuario;
        next(); //si todo esta bien pasamos a la siguiente funcion
    });
};

//rutas de autenticacion

//registro de usuarios
app.post('/register', async (req, res, next) => {
    try {
        const { username, password } = req.body;
        const usuarios = await leerArchivo('usuarios');

        //encriptamos la contraseña antes de guardarla
        const hashedPassword = await bcrypt.hash(password, 10);
        
        const nuevoUsuario = { id: Date.now(), username, password: hashedPassword };
        usuarios.push(nuevoUsuario);
        
        await escribirArchivo('usuarios', usuarios);
        res.status(201).json({ mensaje: "Usuario registrado con exito" });
    } catch (error) {
        next(error); //pasamos el error al middleware de manejo de errores
    }
});

//login de usuarios
app.post('/login', async (req, res, next) => {
    try {
        const { username, password } = req.body;
        const usuarios = await leerArchivo('usuarios');
        const usuario = usuarios.find(u => u.username === username);

        if (usuario && await bcrypt.compare(password, usuario.password)) {
            //creamos el token JWT
            const token = jwt.sign({ username: usuario.username }, SECRET_KEY, { expiresIn: '1h' });
            res.json({ token });
        } else {
            res.status(401).json({ mensaje: "Credenciales incorrectas" });
        }
    } catch (error) {
        next(error);
    }
});

//crud

//get: obtener todas las tareas (Protegida)
app.get('/tareas', autenticarToken, async (req, res, next) => {
    try {
        const tareas = await leerArchivo('tareas');
        res.json(tareas);
    } catch (error) {
        next(error);
    }
});

//post: agregar nueva tarea (Protegida)
app.post('/tareas', autenticarToken, async (req, res, next) => {
    try {
        const { titulo, descripcion } = req.body;
        const tareas = await leerArchivo('tareas');
        
        const nuevaTarea = { id: Date.now(), titulo, descripcion, usuario: req.user.username };
        tareas.push(nuevaTarea);
        
        await escribirArchivo('tareas', tareas);
        res.status(201).json(nuevaTarea);
    } catch (error) {
        next(error);
    }
});

//put: actualizar tarea (Protegida)
app.put('/tareas/:id', autenticarToken, async (req, res, next) => {
    try {
        const { id } = req.params;
        const { titulo, descripcion } = req.body;
        let tareas = await leerArchivo('tareas');
        
        const index = tareas.findIndex(t => t.id == id);
        if (index === -1) return res.status(404).json({ mensaje: "Tarea no encontrada" });

        tareas[index] = { ...tareas[index], titulo, descripcion };
        await escribirArchivo('tareas', tareas);
        
        res.json({ mensaje: "Tarea actualizada", tarea: tareas[index] });
    } catch (error) {
        next(error);
    }
});

//delete: eliminar tarea (Protegida)
app.delete('/tareas/:id', autenticarToken, async (req, res, next) => {
    try {
        const { id } = req.params;
        let tareas = await leerArchivo('tareas');
        
        const nuevasTareas = tareas.filter(t => t.id != id);
        await escribirArchivo('tareas', nuevasTareas);
        
        res.json({ mensaje: "Tarea eliminada correctamente" });
    } catch (error) {
        next(error);
    }
});

//manejo de errores y debugging 

//middleware personalizado para capturar errores 500
app.use((err, req, res, next) => {
    console.error(err.stack); //para debugging en consola
    res.status(500).json({ mensaje: "Algo salió mal en el servidor", error: err.message });
});

//iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});