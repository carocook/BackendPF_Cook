import Product from "../models/Product.js";

export default class ProductManager {
  async getProducts(params = {}) {
    const { limit = 10, page = 1, sort, query } = params;

    const filter = {};

    if (query) {
      if (query === "true" || query === "false") {
        filter.status = query === "true";
      } else {
        filter.category = query;
      }
    }

    const options = {
      limit: Number(limit),
      page: Number(page),
      sort: sort ? { price: sort === "asc" ? 1 : -1 } : {},
    };

    const result = await Product.paginate(filter, options);

    return {
      status: "success",
      payload: result.docs,
      totalPages: result.totalPages,
      prevPage: result.prevPage,
      nextPage: result.nextPage,
      page: result.page,
      hasPrevPage: result.hasPrevPage,
      hasNextPage: result.hasNextPage,
      prevLink: result.hasPrevPage ? `?page=${result.prevPage}` : null,
      nextLink: result.hasNextPage ? `?page=${result.nextPage}` : null,
    };
  }

  async getProductById(id) {
    const product = await Product.findById(id);

    if (!product) {
      throw new Error("Producto no encontrado");
    }

    return product;
  }

  async addProduct(product) {
    const { title, description, code, price, stock, category, thumbnails } =
      product;

    // validaciones
    if (
      !title ||
      !description ||
      !code ||
      price === undefined ||
      stock === undefined ||
      !category
    ) {
      throw new Error("Faltan campos obligatorios");
    }

    // validacion de tipos
    if (typeof price !== "number" || price <= 0) {
      throw new Error("El price debe ser un número mayor a 0");
    }

    if (typeof stock !== "number" || stock < 0) {
      throw new Error("El stock debe ser un número mayor o igual a 0");
    }

    if (thumbnails && !Array.isArray(thumbnails)) {
      throw new Error("thumbnails debe ser un arreglo");
    }

    // validacion de codigo unico (adaptada a Mongo)
    const exists = await Product.findOne({ code });

    if (exists) {
      throw new Error("El código ya existe");
    }

    const newProduct = {
      title,
      description,
      code,
      price,
      status: product.status ?? true,
      stock,
      category,
      thumbnails: thumbnails ?? [],
    };

    return await Product.create(newProduct);
  }

  async updateProduct(id, updates) {
    const product = await Product.findById(id);

    if (!product) {
      throw new Error("Producto no encontrado");
    }

    delete updates.id;
    delete updates._id;

    return await Product.findByIdAndUpdate(id, updates, { new: true });
  }

  async deleteProduct(id) {
    const product = await Product.findById(id);

    if (!product) {
      throw new Error("Producto no encontrado");
    }

    await Product.findByIdAndDelete(id);
  }
}
