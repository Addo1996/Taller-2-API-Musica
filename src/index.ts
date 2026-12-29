
import "dotenv/config";
import express from "express";
import albumesRoutes from "./routes/albumes";
import cancionesRoutes from "./routes/canciones";

const app = express();
const PORT = 3001;

// Permitir recibir datos en formato JSON
app.use(express.json());

// Ruta principal
app.get("/", (req, res) => {
  res.json({
    mensaje: "API REST de Catálogo de Música funcionando correctamente",
  });
});

// Registrar las rutas de álbumes y canciones
app.use("/albumes", albumesRoutes);
app.use("/canciones", cancionesRoutes);

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});
