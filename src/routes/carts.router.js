import { Router } from "express";
import CartManager from "../managers/CartManager.js";

const router = Router();
const cartManager = new CartManager();

// Crear carrito
router.post("/", async (req, res, next) => {
  try {
    const cart = await cartManager.createCart();
    res.status(201).json(cart);
  } catch (error) {
    next(error);
  }
});

// Obtener carrito con populate
router.get("/:cid", async (req, res, next) => {
  try {
    const cart = await cartManager.getCartById(req.params.cid);
    res.json(cart);
  } catch (error) {
    if (error.message === "Carrito no encontrado") {
      return res.status(404).json({ error: error.message });
    }
    next(error);
  }
});

// Agregar producto al carrito
router.post("/:cid/products/:pid", async (req, res, next) => {
  try {
    const { cid, pid } = req.params;
    const cart = await cartManager.addProductToCart(cid, pid);
    res.json(cart);
  } catch (error) {
    if (
      [
        "Carrito no encontrado",
        "Producto no encontrado",
        "Sin stock disponible",
      ].includes(error.message)
    ) {
      return res.status(400).json({ error: error.message });
    }
    next(error);
  }
});

// Eliminar producto del carrito
router.delete("/:cid/products/:pid", async (req, res, next) => {
  try {
    const { cid, pid } = req.params;
    const cart = await cartManager.deleteProductFromCart(cid, pid);
    res.json(cart);
  } catch (error) {
    if (
      [
        "Carrito no encontrado",
        "El producto no está en el carrito",
        "Producto no encontrado",
      ].includes(error.message)
    ) {
      return res.status(404).json({ error: error.message });
    }
    next(error);
  }
});

// Reemplazar TODO el carrito
router.put("/:cid", async (req, res, next) => {
  try {
    const { cid } = req.params;
    const { products } = req.body;
    const cart = await cartManager.updateCart(cid, products);
    res.json(cart);
  } catch (error) {
    if (error.message === "Carrito no encontrado") {
      return res.status(404).json({ error: error.message });
    }
    next(error);
  }
});

// Actualizar SOLO cantidad
router.put("/:cid/products/:pid", async (req, res, next) => {
  try {
    const { cid, pid } = req.params;
    const { quantity } = req.body;
    const cart = await cartManager.updateProductQuantity(cid, pid, quantity);
    res.json(cart);
  } catch (error) {
    if (
      [
        "Carrito no encontrado",
        "Producto no encontrado",
        "Producto no encontrado en el carrito",
        "La cantidad debe ser mayor a 0",
        "Stock insuficiente",
      ].includes(error.message)
    ) {
      return res.status(400).json({ error: error.message });
    }
    next(error);
  }
});

// Vaciar carrito
router.delete("/:cid", async (req, res, next) => {
  try {
    const cart = await cartManager.clearCart(req.params.cid);
    res.json(cart);
  } catch (error) {
    if (error.message === "Carrito no encontrado") {
      return res.status(404).json({ error: error.message });
    }
    next(error);
  }
});

export default router;
