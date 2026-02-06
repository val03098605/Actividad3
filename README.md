# API de Gestión de Tareas

API REST desarrollada con Node.js y Express para la gestión de tareas con autenticación JWT.

## Características

- **Autenticación JWT**: Seguridad mediante tokens JSON Web Token
- **Registro de usuarios**: Creación de cuentas con contraseña encriptada (bcrypt)
- **Login**: Autenticación de usuarios y generación de tokens
- **CRUD de tareas**: Crear, leer, actualizar y eliminar tareas
- **Almacenamiento JSON**: Datos persistentes en archivos JSON

## Tecnologías

- **Node.js**: Entorno de ejecución JavaScript
- **Express.js**: Framework web minimalista
- **bcryptjs**: Encriptación de contraseñas
- **jsonwebtoken**: Generación y verificación de tokens JWT
- **body-parser**: Parseo de cuerpos JSON

## Instalación

```bash
# Clonar o acceder al directorio del proyecto
cd api-act3

# Instalar dependencias
npm install

# Iniciar el servidor
npm start
```

## Configuración

El servidor corre en el puerto **3000** por defecto:
```
http://localhost:3000
```

## Endpoints

### Autenticación

| Método | Endpoint | Descripción | Cuerpo |
|--------|----------|-------------|--------|
| POST | `/register` | Registrar nuevo usuario | `{ "username": "nombre", "password": "contraseña" }` |
| POST | `/login` | Iniciar sesión | `{ "username": "nombre", "password": "contraseña" }` |

### Tareas (Protegidas - Requieren Token JWT)

| Método | Endpoint | Descripción | Cuerpo |
|--------|----------|-------------|--------|
| GET | `/tareas` | Obtener todas las tareas | N/A |
| POST | `/tareas` | Crear nueva tarea | `{ "titulo": "título", "descripcion": "descripción" }` |
| PUT | `/tareas/:id` | Actualizar tarea | `{ "titulo": "título", "descripcion": "descripción" }` |
| DELETE | `/tareas/:id` | Eliminar tarea | N/A |

## Uso de la API

### 1. Registrar un usuario
```bash
curl -X POST http://localhost:3000/register \
  -H "Content-Type: application/json" \
  -d '{"username": "valeria", "password": "micontraseña"}'
```

### 2. Iniciar sesión
```bash
curl -X POST http://localhost:3000/login \
  -H "Content-Type: application/json" \
  -d '{"username": "valeria", "password": "micontraseña"}'
```

**Respuesta:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### 3. Obtener tareas (con token)
```bash
curl -X GET http://localhost:3000/tareas \
  -H "Authorization: Bearer TU_TOKEN_AQUI"
```

### 4. Crear tarea (con token)
```bash
curl -X POST http://localhost:3000/tareas \
  -H "Authorization: Bearer TU_TOKEN_AQUI" \
  -H "Content-Type: application/json" \
  -d '{"titulo": "Mi tarea", "descripcion": "Descripción de la tarea"}'
```

## Estructura del Proyecto

```
api-act3/
├── .gitignore
├── package.json
├── package-lock.json
├── server.js          # Servidor principal
├── tareas.json        # Almacén de tareas
└── usuarios.json      # Almacén de usuarios
```

## Middleware de Autenticación

Todas las rutas de tareas están protegidas. Para acceder, debes incluir el token en el header:
```
Authorization: Bearer <tu_token_jwt>
```

## Seguridad

- Contraseñas encriptadas con bcrypt (10 rounds)
- Tokens JWT con expiración de 1 hora
- Clave secreta configurable en `server.js`

## Licencia

ISC

## Autor

Proyecto desarrollado como práctica de API REST con Node.js y Express.
