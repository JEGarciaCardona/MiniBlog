# MiniBlog API

MiniBlog es una API REST para gestionar autores, publicaciones y comentarios. Está desarrollada con Node.js, Express y PostgreSQL.

## Tecnologías
- Node.js y Express
- PostgreSQL
- Jest y Supertest
- Swagger

## Instalación

1. Entrar a la carpeta `Desarrollo`.
2. Ejecutar `npm install`.
3. Crear la base de datos `miniblog`.
4. Configurar el archivo `.env` usando `.env.example`.
5. Ejecutar `database/schema.sql` y luego `database/seed.sql`.

## Ejecutar el proyecto

Para iniciar en desarrollo:

```bash
npm run dev
```

Para ejecutar las pruebas:

```bash
npm test
```

La API funciona en `http://localhost:3000`.

La documentación de los endpoints está disponible en:

`http://localhost:3000/api-docs`

## Rutas principales

- `/authors`: gestión de autores.
- `/posts`: gestión de publicaciones.
- `/comments`: creación y consulta de comentarios.

El proyecto utiliza PostgreSQL para guardar la información.

## Enlaces

API: https://miniblog-production-9e757d6a.up.railway.app

Documentación: https://miniblog-production-9e757d6a.up.railway.app/api-docs/