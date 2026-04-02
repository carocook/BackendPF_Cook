import { Router } from "express";
import Product from "../models/Product.js";
import Cart from "../models/Cart.js";

const router = Router();

// formato ARS
const formatARS = (value) =>
  new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
  }).format(value);

// Home
router.get("/", async (req, res) => {
  const result = await Product.paginate({}, { lean: true });

  // formatear precios
  result.docs.forEach((p) => {
    p.priceFormatted = formatARS(p.price);
  });

  res.render("home", { products: result.docs });
});

// Real Time Products
router.get("/realtimeproducts", async (req, res) => {
  const result = await Product.paginate({}, { lean: true });

  result.docs.forEach((p) => {
    p.priceFormatted = formatARS(p.price);
  });

  res.render("realTimeProducts", { products: result.docs });
});

// Listado con paginación
router.get("/products", async (req, res) => {
  let { limit = 10, page = 1, sort, query } = req.query;

  limit = parseInt(limit);
  page = parseInt(page);

  let filter = {};

  if (query) {
    if (query === "true" || query === "false") {
      filter.stock = query === "true" ? { $gt: 0 } : 0;
    } else {
      filter.category = query;
    }
  }

  let sortOption = {};
  if (sort === "asc") sortOption.price = 1;
  if (sort === "desc") sortOption.price = -1;

  const result = await Product.paginate(filter, {
    limit,
    page,
    sort: sortOption,
    lean: true,
  });

  // formatear precios
  result.docs.forEach((p) => {
    p.priceFormatted = formatARS(p.price);
  });

  res.render("products", {
    products: result.docs,
    page: result.page,
    totalPages: result.totalPages,
    hasPrevPage: result.hasPrevPage,
    hasNextPage: result.hasNextPage,
    prevLink: result.hasPrevPage ? `?page=${result.prevPage}` : null,
    nextLink: result.hasNextPage ? `?page=${result.nextPage}` : null,
  });
});

// Detalle de producto
router.get("/products/:pid", async (req, res) => {
  const product = await Product.findById(req.params.pid).lean();

  if (!product) {
    return res.status(404).send("Producto no encontrado");
  }

  // formatear precio
  product.priceFormatted = formatARS(product.price);

  res.render("productDetail", { product });
});

// Ver carrito
router.get("/carts/:cid", async (req, res) => {
  const cart = await Cart.findById(req.params.cid)
    .populate("products.product")
    .lean();

  if (!cart) {
    return res.status(404).send("Carrito no encontrado");
  }

  let total = 0;

  cart.products.forEach((item) => {
    if (item.product) {
      total += item.product.price * item.quantity;

      // formatear precio individual
      item.product.priceFormatted = formatARS(item.product.price);
    }
  });

  const totalFormatted = formatARS(total);

  res.render("cart", { cart, total: totalFormatted });
});

export default router;
