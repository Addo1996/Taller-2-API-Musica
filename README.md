# Taller 2 - API REST para Catálogo de Música

## Descripción

Desarrollo de una API REST para gestionar un catálogo de música, utilizando Node.js, TypeScript, Express y Prisma ORM con PostgreSQL.

## Objetivo

Desarrollar un backend aplicando una arquitectura en capas, trabajando con dos entidades relacionadas: Álbumes y Canciones.

## Tecnologías

- Node.js
- TypeScript
- Express
- Prisma ORM
- PostgreSQL
- Git y GitHub
- Postman

## Funcionalidades

- Gestión de álbumes.
- Gestión de canciones.
- Relación entre álbumes y canciones.
- Borrado en cascada.
- Registro, consulta, actualización y eliminación de álbumes.
- Registro, consulta y eliminación de canciones.

## Requisitos previos

Para ejecutar el proyecto se necesita tener instalado:

- Node.js y npm.
- PostgreSQL.
- Postman (para probar los endpoints).

## Instalación y configuración

1. Clonar el repositorio:

   ```bash
   git clone https://github.com/Addo1996/Taller-2-API-Musica.git
   ```

2. Ingresar a la carpeta del proyecto:

   ```bash
   cd Taller-2-API-Musica
   ```

3. Instalar las dependencias:

   ```bash
   npm install
   ```

4. Crear una base de datos en PostgreSQL con el nombre `catalogo_musica`.

5. Crear el archivo `.env` en la carpeta principal del proyecto y configurar la conexión:

   ```env
   DATABASE_URL="postgresql://USUARIO:CONTRASENA@localhost:5432/catalogo_musica"
   ```

   Reemplazar `USUARIO` y `CONTRASENA` por las credenciales de PostgreSQL instaladas localmente.

6. Ejecutar las migraciones de Prisma:

   ```bash
   npx prisma migrate dev
   ```

7. Generar Prisma Client:

   ```bash
   npx prisma generate
   ```

## Ejecución del proyecto

Para iniciar el servidor en modo desarrollo:

```bash
npm run dev
```

El servidor se ejecuta en:

```text
http://localhost:3001
```

## Endpoints disponibles

### Álbumes

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/albumes` | Obtener todos los álbumes |
| POST | `/albumes` | Registrar un álbum |
| PUT | `/albumes/:id` | Actualizar un álbum |
| DELETE | `/albumes/:id` | Eliminar un álbum |

### Canciones

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/canciones` | Obtener todas las canciones |
| POST | `/canciones` | Registrar una canción |
| DELETE | `/canciones/:id` | Eliminar una canción por ID |

**Nota:** Para registrar una canción, el campo `albumId` debe corresponder a un álbum existente.

## Ejemplo de registro de álbum

```json
{
  "titulo": "King of Kings",
  "artista": "Don Omar",
  "anio": 2006
}
```

## Ejemplo de registro de canción

```json
{
  "titulo": "Angelito",
  "duracion": 270,
  "albumId": 1
}
```

## Compilación

Para comprobar que el proyecto compile correctamente:

```bash
npm run build
```

## Estructura del proyecto

```text
src/
├── database/
│   └── prisma.ts
├── controllers/
│   ├── album.controller.ts
│   └── cancion.controller.ts
├── routes/
│   ├── albumes.ts
│   └── canciones.ts
└── index.ts

prisma/
├── migrations/
└── schema.prisma
```

## Seguridad

El archivo `.env` contiene las credenciales de conexión a PostgreSQL y no debe subirse al repositorio de GitHub.

Se incluye un archivo `.env.example` como plantilla de configuración, sin contraseñas reales.

## Autor

Addonys Herrera