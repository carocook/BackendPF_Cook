import { Router } from "express";
import CartManager from "../managers/CartManager.js";

const router = Router();
const manager = new CartManager();

// crear carrito
router.post("/", async (req, res, next) => {
  try {
    const cart = await manager.createCart();
    res.status(201).json(cart);
  } catch (error) {
    next(error);
  }
});

// obtener carrito con populate
router.get("/:cid", async (req, res, next) => {
  try {
    const cart = await manager.getCartById(req.params.cid);
    res.json(cart);
  } catch (error) {
    next(error);
  }
});

// agregar producto
router.post("/:cid/product/:pid", async (req, res, next) => {
  try {
    const updatedCart = await manager.addProductToCart(
      req.params.cid,
      req.params.pid,
    );
    res.json(updatedCart);
  } catch (error) {
    next(error);
  }
});

// eliminar producto
router.delete("/:cid/products/:pid", async (req, res, next) => {
  try {
    const cart = await manager.deleteProductFromCart(
      req.params.cid,
      req.params.pid,
    );
    res.json(cart);
  } catch (error) {
    next(error);
  }
});

// reemplazar todo el carrito
router.put("/:cid", async (req, res, next) => {
  try {
    const cart = await manager.updateCart(req.params.cid, req.body.products);
    res.json(cart);
  } catch (error) {
    next(error);
  }
});

// actualizar cantidad de un producto
router.put("/:cid/products/:pid", async (req, res, next) => {
  try {
    const { quantity } = req.body;

    const cart = await manager.updateProductQuantity(
      req.params.cid,
      req.params.pid,
      quantity,
    );

    res.json(cart);
  } catch (error) {
    next(error);
  }
});

// vaciar carrito
router.delete("/:cid", async (req, res, next) => {
  try {
    const cart = await manager.clearCart(req.params.cid);
    res.json(cart);
  } catch (error) {
    next(error);
  }
});

export default router;
