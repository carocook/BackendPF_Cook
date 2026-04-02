import { Router } from "express";
import ProductManager from "../managers/ProductManager.js";
import { getIO } from "../config/socket.js";

const router = Router();
const manager = new ProductManager();

// GET con paginación, filtros y ordenamiento
router.get("/", async (req, res, next) => {
  try {
    const result = await manager.getProducts(req.query);
    res.json(result);
  } catch (error) {
    next(error);
  }
});

// GET por ID
router.get("/:pid", async (req, res, next) => {
  try {
    const product = await manager.getProductById(req.params.pid);
    res.json(product);
  } catch (error) {
    next(error);
  }
});

// POST
router.post("/", async (req, res, next) => {
  try {
    const product = await manager.addProduct(req.body);

    // Actualiza la lista de productos en tiempo real
    const io = getIO();
    const result = await manager.getProducts({});
    io.emit("updateProducts", result.payload);

    res.status(201).json(product);
  } catch (error) {
    next(error);
  }
});

// PUT
router.put("/:pid", async (req, res, next) => {
  try {
    const updated = await manager.updateProduct(req.params.pid, req.body);

    const io = getIO();
    const result = await manager.getProducts({});
    io.emit("updateProducts", result.payload);

    res.json(updated);
  } catch (error) {
    next(error);
  }
});

// DELETE
router.delete("/:pid", async (req, res, next) => {
  try {
    await manager.deleteProduct(req.params.pid);

    const io = getIO();
    const result = await manager.getProducts({});
    io.emit("updateProducts", result.payload);

    res.json({ message: "Producto eliminado" });
  } catch (error) {
    next(error);
  }
});

export default router;
