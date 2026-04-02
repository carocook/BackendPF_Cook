import express from "express";
import { engine } from "express-handlebars";
import { Server } from "socket.io";
import http from "http";
import path from "path";

import productsRouter from "./routes/products.router.js";
import cartsRouter from "./routes/carts.router.js";
import viewsRouter from "./routes/views.router.js";

import ProductManager from "./managers/ProductManager.js";

import config from "./config/config.js";
import { initDB } from "./config/initDB.js";
import { setIO } from "./config/socket.js";

const app = express();
const PORT = config.server.port;

const server = http.createServer(app);
const io = new Server(server);
setIO(io);

const productManager = new ProductManager();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(process.cwd(), "src/public")));

app.engine("handlebars", engine());
app.set("view engine", "handlebars");
app.set("views", "./src/views");

app.use("/api/products", productsRouter);
app.use("/api/carts", cartsRouter);
app.use("/", viewsRouter);

// SOCKETS
io.on("connection", async (socket) => {
  console.log(`Cliente conectado: ${socket.id}`);

  try {
    const result = await productManager.getProducts({});
    socket.emit("updateProducts", result.payload);
  } catch (error) {
    console.error("Error al cargar productos:", error.message);
  }

  // NEW
  socket.on("newProduct", async (product) => {
    try {
      await productManager.addProduct(product);

      const result = await productManager.getProducts({});
      io.emit("updateProducts", result.payload);
    } catch (error) {
      console.error("Error al crear producto:", error.message);
    }
  });

  // UPDATE
  socket.on("updateProduct", async ({ id, updates }) => {
    try {
      await productManager.updateProduct(id, updates);

      const result = await productManager.getProducts({});
      io.emit("updateProducts", result.payload);
    } catch (error) {
      console.error("Error al actualizar producto:", error.message);
    }
  });

  // DELETE
  socket.on("deleteProduct", async (id) => {
    try {
      await productManager.deleteProduct(id);

      const result = await productManager.getProducts({});
      io.emit("updateProducts", result.payload);
    } catch (error) {
      console.error("Error al eliminar producto:", error.message);
    }
  });
});

// 404
app.use((req, res) => {
  res.status(404).json({
    status: "error",
    message: "Ruta no encontrada",
  });
});

// errores
app.use((err, req, res, next) => {
  console.error(err.message);

  res.status(500).json({
    status: "error",
    message: err.message || "Error interno del servidor",
  });
});

// manejo de error en servidor (puerto en uso)
server.on("error", (err) => {
  if (err.code === "EADDRINUSE") {
    console.error(
      `❌ Puerto ${PORT} en uso. Cierre el proceso anterior o cambie PORT en .env.`,
    );
    process.exit(1);
  }
  console.error("Error en server:", err);
  process.exit(1);
});

// Mongo + Server
const startServer = async () => {
  try {
    // inicializar conexión a MongoDB
    await initDB();

    // iniciar servidor HTTP
    server.listen(PORT, () => {
      console.log(`🚀 Servidor iniciado en http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("❌ Error al iniciar el servidor:", error.message || error);
    process.exit(1);
  }
};

startServer();
