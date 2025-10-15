const express = require("express");
const app = express();

const PORT = process.env.PORT || 3000; // Puerto recomendado

app.use(express.json());

app.get("/", (req, res) => {
  res.send("¡API funcionando correctamente en AWS EC2! (ruta /)");
});

app.get("/health", (req, res) => {
  res.status(200).json({ ok: true, status: "healthy" });
});

app.get("/info", (req, res) => {
  res.json({
    name: "mi_api",
    version: "1.0.0",
    message: "API de ejemplo para despliegue en EC2",
    port: PORT
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Servidor escuchando en 0.0.0.0:${PORT}`);
});