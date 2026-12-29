
import { Router } from "express";
import {
  obtenerCanciones,
  crearCancion,
  eliminarCancion,
} from "../controllers/cancion.controller";

const router = Router();

// Consultar todas las canciones
router.get("/", obtenerCanciones);

// Registrar una canción
router.post("/", crearCancion);

// Eliminar una canción por ID
router.delete("/:id", eliminarCancion);

export default router;
