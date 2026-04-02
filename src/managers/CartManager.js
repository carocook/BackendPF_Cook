import Cart from "../models/Cart.js";
import Product from "../models/Product.js";

export default class CartManager {
  async getCartById(cid) {
    const cart = await Cart.findById(cid).populate("products.product");

    if (!cart) {
      throw new Error("Carrito no encontrado");
    }

    return cart;
  }

  async createCart() {
    const newCart = {
      products: [],
    };

    return await Cart.create(newCart);
  }

  async addProductToCart(cid, pid) {
    const cart = await Cart.findById(cid);
    if (!cart) {
      throw new Error("Carrito no encontrado");
    }

    const product = await Product.findById(pid);
    if (!product) {
      throw new Error("Producto no encontrado");
    }

    if (product.stock <= 0) {
      throw new Error("Sin stock disponible");
    }

    const existing = cart.products.find((p) => p.product.toString() === pid);

    if (existing) {
      existing.quantity += 1;
    } else {
      cart.products.push({ product: pid, quantity: 1 });
    }

    product.stock -= 1;
    await product.save();
    await cart.save();

    return await cart.populate("products.product");
  }

  async deleteProductFromCart(cid, pid) {
    const cart = await Cart.findById(cid);
    if (!cart) {
      throw new Error("Carrito no encontrado");
    }

    const existing = cart.products.find((p) => p.product.toString() === pid);
    if (!existing) {
      throw new Error("El producto no está en el carrito");
    }

    existing.quantity -= 1;
    if (existing.quantity <= 0) {
      cart.products = cart.products.filter((p) => p.product.toString() !== pid);
    }

    const product = await Product.findById(pid);
    if (product) {
      product.stock += 1;
      await product.save();
    }

    await cart.save();

    return await cart.populate("products.product");
  }

  async updateCart(cid, products = []) {
    const cart = await Cart.findById(cid);
    if (!cart) {
      throw new Error("Carrito no encontrado");
    }

    cart.products = products;
    await cart.save();

    return await cart.populate("products.product");
  }

  async updateProductQuantity(cid, pid, quantity) {
    const cart = await Cart.findById(cid);
    if (!cart) {
      throw new Error("Carrito no encontrado");
    }

    const item = cart.products.find((p) => p.product.toString() === pid);
    if (!item) {
      throw new Error("Producto no encontrado en el carrito");
    }

    if (quantity < 1) {
      throw new Error("La cantidad debe ser mayor a 0");
    }

    const product = await Product.findById(pid);
    if (!product) {
      throw new Error("Producto no encontrado");
    }

    const diff = quantity - item.quantity;
    if (diff > 0 && product.stock < diff) {
      throw new Error("Stock insuficiente");
    }

    item.quantity = quantity;
    product.stock -= diff;
    await Promise.all([cart.save(), product.save()]);

    return await cart.populate("products.product");
  }

  async clearCart(cid) {
    const cart = await Cart.findById(cid);
    if (!cart) {
      throw new Error("Carrito no encontrado");
    }

    // Devolver stock de los productos del carrito
    for (const item of cart.products) {
      const product = await Product.findById(item.product);
      if (product) {
        product.stock += item.quantity;
        await product.save();
      }
    }

    cart.products = [];
    await cart.save();

    return cart;
  }
}
