# Actividad 3 Gestion de tareas

## Descripcion del Proyecto
Este proyecto consiste en el desarrollo de una **API RESTful** diseñada bajo el entorno de ejecucion **Node.js**, utilizando el framework **Express.js**. La aplicacion permite la gestion integral de tareas (CRUD) mediante un sistema de persistencia en archivos JSON. 

El enfoque principal de esta actividad es la implementacion de un flujo de seguridad profesional, integrando el cifrado de datos sensibles y la proteccion de rutas mediante tokens de identidad.

---

## Arquitectura

### 1. Nucleo del Servidor
* **Node.js & Express**: Se selecciono Express por su eficiencia en el manejo de peticiones HTTP y su sistema de middlewares.
* **FS Promises**: Para garantizar la escalabilidad, se utilizo el módulo `fs.promises`. Esto permite realizar operaciones de I/O (Lectura/Escritura) de forma no bloqueante, manteniendo la fluidez del servidor.

### 2. Autenticacion y Autorizacion
* **Cifrado con Bcryptjs**: Las contraseñas se procesan mediante un algoritmo de hashing con un "salt" de 10 rondas. Esto asegura que, incluso si los archivos `.json` son comprometidos, las credenciales originales sean irrecuperables.
* **JSON Web Tokens (JWT)**: Se implemento un estandar RFC 7519 para la transmision segura de informacion entre el cliente y el servidor. Los tokens tienen un tiempo de expiracion definido para mitigar riesgos de seguridad.



---

## Estructura de la Solucion

El codigo en `server.js` se divide en modulos logicos:

1.  **Middleware de Parseo**: `app.use(express.json())` para la interpretacion de objetos JSON.
2.  **Helpers de Persistencia**: Funciones `leerArchivo()` y `escribirArchivo()` que encapsulan la logica de acceso al disco.
3.  **Middleware de Seguridad (`autenticarToken`)**: Filtro de interceptacion que valida la firma del JWT antes de permitir el acceso a las rutas privadas.
4.  **Gestor de Errores**: Un middleware final con cuatro parametros `(err, req, res, next)` para centralizar y estandarizar las respuestas ante fallas del servidor.

---

## Documentación de Endpoints y Pruebas

### Autenticacion
| Metodo | Endpoint | Descripcion | Requisito |
| :--- | :--- | :--- | :--- |
| `POST` | `/register` | Crea un nuevo usuario y cifra su password. | Body JSON |
| `POST` | `/login` | Valida credenciales y entrega un Token JWT. | Body JSON |

### Gestion de Tareas (Rutas Protegidas)
| Metodo | Endpoint | Descripcion | Autorizacion |
| :--- | :--- | :--- | :--- |
| `GET` | `/tareas` | Obtiene el listado completo de tareas. | Bearer Token |
| `POST` | `/tareas` | Crea una nueva tarea vinculada al usuario. | Bearer Token |
| `PUT` | `/tareas/:id` | Modifica una tarea existente por su ID. | Bearer Token |
| `DELETE`| `/tareas/:id` | Elimina permanentemente una tarea. | Bearer Token |

---

## Evidencias de Funcionamiento (Pruebas con Thunder Client)

### Paso 1: Registro de Seguridad
Se envia una petición al endpoint `/register`. El servidor procesa el password "123" y lo transforma en un hash irreversible.

![Registro Exitoso](./images/RegistrarUsuario.png)




### Paso 2: Verificación de Base de Datos Local
Demostración del archivo `usuarios.json` tras el registro. Se observa el campo `id` generado por `Date.now()` y el password cifrado.

![Verificacion](./images/GenerarID.png)
![Verificacion](./images/GenerarToken.png)



### Paso 3: Login y Handshake de Seguridad
El usuario inicia sesion. El servidor genera un token firmado con la `SECRET_KEY`.

![Seguridad](./images/Encriptada.png)

### Paso 4: Prueba de Ruta Protegida (Falla Forzada)
Intento de acceso a `GET /tareas` sin enviar el token. Se valida que el middleware responde con un error **401 Unauthorized**.

![Error](./images/Error401.png)


### Paso 5: Ciclo CRUD Completo
Creacion, leer, editar, eliminar de una tarea enviando el Token en la pestaña **Auth > Bearer**. La tarea se almacena con exito.

![Crud](./images/Editar.png)

![Crud](./images/Eliminar.png)

![Crud](./images/Leer.png)

![Crud](./images/RegistrarUsuario.png)

---

## Instalacion y Ejecucion
1. Instalar dependencias: `npm install`
2. Iniciar servidor: `node server.js`
3. El servidor estará disponible en: `http://localhost:3000`

---
**Desarrollado por:** Valeria Jimenez  
**Materia:** Desarrollo Fullstack 
**Fecha:** Febrero 2026