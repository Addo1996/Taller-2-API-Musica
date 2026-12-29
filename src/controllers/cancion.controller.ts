
import { type Request, type Response } from "express";
import prisma from "../database/prisma";

// Obtener todas las canciones
export const obtenerCanciones = async (req: Request, res: Response) => {
  try {
    const canciones = await prisma.cancion.findMany({
      include: {
        album: true,
      },
    });

    res.json(canciones);
  } catch (error) {
    res.status(500).json({
      mensaje: "Error al obtener las canciones",
    });
  }
};

// Registrar una nueva canción
export const crearCancion = async (req: Request, res: Response) => {
  try {
    const { titulo, duracion, albumId } = req.body;

    const nuevaCancion = await prisma.cancion.create({
      data: {
        titulo,
        duracion,
        albumId,
      },
    });

    res.status(201).json(nuevaCancion);
  } catch (error) {
    res.status(500).json({
      mensaje: "Error al crear la canción",
    });
  }
};

// Eliminar una canción por su ID
export const eliminarCancion = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);

    await prisma.cancion.delete({
      where: { id },
    });

    res.json({
      mensaje: "Canción eliminada correctamente",
    });
  } catch (error) {
    res.status(500).json({
      mensaje: "Error al eliminar la canción",
    });
  }
};
