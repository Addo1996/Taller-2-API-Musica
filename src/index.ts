
import express from "express";

// Creamos la aplicación de Express
const app = express();
const PORT = 3001;

// Permite recibir información en formato JSON
app.use(express.json());

// Ruta principal para comprobar el servidor
app.get("/", (req, res) => {
  res.json({
    mensaje: "API REST de Catálogo de Música funcionando correctamente",
  });
});

// Encendemos el servidor
app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});
