import express from "express";
import { createServer } from "http";
import { Server } from "socket.io";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer);

// Servir archivos del cliente
app.use(express.static(path.join(__dirname, "../cliente")));

// Servir index.html al abrir /
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../cliente/index.html"));
});

// SOCKET.IO: recibir y enviar mensajes en tiempo real
io.on("connection", (socket) => {
  console.log("Usuario conectado");

  socket.on("mensaje", (msg) => {
    // Reenviar a todos los usuarios conectados
    io.emit("mensaje", msg);
  });

  socket.on("disconnect", () => {
    console.log("Usuario desconectado");
  });
});

httpServer.listen(3000, () => {
  console.log("Servidor corriendo en http://localhost:3000");
});
