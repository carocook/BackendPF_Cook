import { Router } from "express";
import Cart from "../models/Cart.js";
import Product from "../models/Product.js";

const router = Router();

// Crear carrito
router.post("/", async (req, res, next) => {
  try {
    const cart = await Cart.create({ products: [] });
    res.status(201).json(cart);
  } catch (error) {
    next(error);
  }
});

// Obtener carrito con populate
router.get("/:cid", async (req, res, next) => {
  try {
    const cart = await Cart.findById(req.params.cid)
      .populate("products.product")
      .lean();

    if (!cart) {
      return res.status(404).json({ error: "Carrito no encontrado" });
    }

    res.json(cart);
  } catch (error) {
    next(error);
  }
});

// Agregar producto al carrito
router.post("/:cid/products/:pid", async (req, res, next) => {
  try {
    const { cid, pid } = req.params;

    const cart = await Cart.findById(cid);
    const product = await Product.findById(pid);

    if (!cart) {
      return res.status(404).json({ error: "Carrito no encontrado" });
    }

    if (!product) {
      return res.status(404).json({ error: "Producto no encontrado" });
    }

    // validar stock
    if (product.stock <= 0) {
      return res.status(400).json({ error: "Sin stock disponible" });
    }

    const existing = cart.products.find((p) => p.product.toString() === pid);

    if (existing) {
      // validar stock
      if (product.stock < 1) {
        return res.status(400).json({ error: "Stock insuficiente" });
      }

      existing.quantity += 1;
    } else {
      cart.products.push({
        product: pid,
        quantity: 1,
      });
    }

    // descontar stock
    await Product.findByIdAndUpdate(pid, {
      $inc: { stock: -1 },
    });

    await cart.save();

    console.log("✅ PRODUCTO AGREGADO Y STOCK ACTUALIZADO:", cart);

    res.json(cart);
  } catch (error) {
    console.error("❌ ERROR:", error);
    next(error);
  }
});

// Eliminar producto del carrito
router.delete("/:cid/products/:pid", async (req, res, next) => {
  try {
    const { cid, pid } = req.params;

    const cart = await Cart.findById(cid);
    const product = await Product.findById(pid);

    if (!cart) {
      return res.status(404).json({ error: "Carrito no encontrado" });
    }

    if (!product) {
      return res.status(404).json({ error: "Producto no encontrado" });
    }

    const existing = cart.products.find((p) => p.product.toString() === pid);

    if (!existing) {
      return res
        .status(404)
        .json({ error: "El producto no está en el carrito" });
    }

    // 🔥 restar cantidad del carrito
    existing.quantity -= 1;

    // 🔥 si llega a 0, lo eliminamos del array
    if (existing.quantity <= 0) {
      cart.products = cart.products.filter((p) => p.product.toString() !== pid);
    }

    // 🔥 devolver stock
    await Product.findByIdAndUpdate(pid, {
      $inc: { stock: 1 },
    });

    await cart.save();

    res.json(cart);
  } catch (error) {
    console.error("❌ ERROR:", error);
    next(error);
  }
});

// Reemplazar TODO el carrito
router.put("/:cid", async (req, res, next) => {
  try {
    const { cid } = req.params;
    const { products } = req.body;

    const cart = await Cart.findByIdAndUpdate(cid, { products }, { new: true });

    res.json(cart);
  } catch (error) {
    next(error);
  }
});

// Actualizar SOLO cantidad
router.put("/:cid/products/:pid", async (req, res, next) => {
  try {
    const { cid, pid } = req.params;
    const { quantity } = req.body;

    const cart = await Cart.findById(cid);

    if (!cart) {
      return res.status(404).json({ error: "Carrito no encontrado" });
    }

    const product = cart.products.find((p) => p.product.toString() === pid);

    if (!product) {
      return res.status(404).json({ error: "Producto no está en el carrito" });
    }

    product.quantity = quantity;

    await cart.save();

    res.json(cart);
  } catch (error) {
    next(error);
  }
});

// Vaciar carrito
router.delete("/:cid", async (req, res, next) => {
  try {
    const cart = await Cart.findByIdAndUpdate(
      req.params.cid,
      { products: [] },
      { new: true },
    );

    res.json(cart);
  } catch (error) {
    next(error);
  }
});

export default router;
