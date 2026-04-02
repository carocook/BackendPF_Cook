import { Router } from "express";
import Product from "../models/Product.js";
import { getIO } from "../config/socket.js";

const router = Router();

// GET con paginación, filtros y ordenamiento
router.get("/", async (req, res, next) => {
  try {
    let { limit = 10, page = 1, sort, query } = req.query;

    limit = parseInt(limit);
    page = parseInt(page);

    let filter = {};

    // Filtros
    if (query) {
      if (query === "true" || query === "false") {
        filter.stock = query === "true" ? { $gt: 0 } : 0;
      } else {
        filter.category = query;
      }
    }

    // Ordenamiento
    let sortOption = {};
    if (sort === "asc") sortOption.price = 1;
    if (sort === "desc") sortOption.price = -1;

    const result = await Product.paginate(filter, {
      limit,
      page,
      sort: sortOption,
      lean: true,
    });

    const baseUrl = `${req.protocol}://${req.get("host")}${req.baseUrl}`;

    res.json({
      status: "success",
      payload: result.docs,
      totalPages: result.totalPages,
      prevPage: result.prevPage,
      nextPage: result.nextPage,
      page: result.page,
      hasPrevPage: result.hasPrevPage,
      hasNextPage: result.hasNextPage,
      prevLink: result.hasPrevPage
        ? `${baseUrl}?page=${result.prevPage}`
        : null,
      nextLink: result.hasNextPage
        ? `${baseUrl}?page=${result.nextPage}`
        : null,
    });
  } catch (error) {
    next(error);
  }
});

// GET
router.get("/:pid", async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.pid).lean();

    if (!product) {
      return res.status(404).json({ error: "Producto no encontrado" });
    }

    res.json(product);
  } catch (error) {
    next(error);
  }
});

// POST
router.post("/", async (req, res, next) => {
  try {
    const product = await Product.create(req.body);

    const io = getIO();
    const result = await Product.paginate({}, { lean: true });
    io.emit("updateProducts", result.docs);

    res.status(201).json(product);
  } catch (error) {
    next(error);
  }
});

// PUT
router.put("/:pid", async (req, res, next) => {
  try {
    const updated = await Product.findByIdAndUpdate(req.params.pid, req.body, {
      new: true,
    });

    const io = getIO();
    const result = await Product.paginate({}, { lean: true });
    io.emit("updateProducts", result.docs);

    res.json(updated);
  } catch (error) {
    next(error);
  }
});

// DELETE
router.delete("/:pid", async (req, res, next) => {
  try {
    await Product.findByIdAndDelete(req.params.pid);

    const io = getIO();
    const result = await Product.paginate({}, { lean: true });
    io.emit("updateProducts", result.docs);

    res.json({ message: "Producto eliminado" });
  } catch (error) {
    next(error);
  }
});

export default router;
