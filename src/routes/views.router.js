import { Router } from "express";
import ProductManager from "../managers/ProductManager.js";
import CartManager from "../managers/CartManager.js";

const router = Router();

const productManager = new ProductManager();
const cartManager = new CartManager();

router.get("/", async (req, res) => {
  const result = await productManager.getProducts({});
  res.render("home", { products: result.payload });
});

router.get("/realtimeproducts", async (req, res) => {
  const result = await productManager.getProducts({});
  res.render("realTimeProducts", { products: result.payload });
});

// listado con paginacion
router.get("/products", async (req, res) => {
  const result = await productManager.getProducts(req.query);

  res.render("products", {
    products: result.payload,
    page: result.page,
    totalPages: result.totalPages,
    hasPrevPage: result.hasPrevPage,
    hasNextPage: result.hasNextPage,
    prevLink: result.prevLink,
    nextLink: result.nextLink,
  });
});

// detalle de producto
router.get("/products/:pid", async (req, res) => {
  const product = await productManager.getProductById(req.params.pid);

  res.render("productDetail", { product });
});

// ver carrito
router.get("/carts/:cid", async (req, res) => {
  const cart = await cartManager.getCartById(req.params.cid);

  res.render("cart", { cart });
});

export default router;
