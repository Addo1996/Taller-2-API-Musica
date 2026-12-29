
import { Router } from "express";
import {
  obtenerAlbumes,
  crearAlbum,
  actualizarAlbum,
  eliminarAlbum,
} from "../controllers/album.controller";

const router = Router();

// Consultar todos los álbumes
router.get("/", obtenerAlbumes);

// Registrar un álbum
router.post("/", crearAlbum);

// Actualizar un álbum por ID
router.put("/:id", actualizarAlbum);

// Eliminar un álbum por ID
router.delete("/:id", eliminarAlbum);

export default router;
