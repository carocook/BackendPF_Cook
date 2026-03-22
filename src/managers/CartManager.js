import Cart from "../models/Cart.js";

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

    const productIndex = cart.products.findIndex(
      (p) => p.product.toString() === pid,
    );

    if (productIndex === -1) {
      cart.products.push({
        product: pid,
        quantity: 1,
      });
    } else {
      cart.products[productIndex].quantity += 1;
    }

    await cart.save();

    return cart;
  }

  // eliminar producto del carrito
  async deleteProductFromCart(cid, pid) {
    const cart = await Cart.findById(cid);

    if (!cart) {
      throw new Error("Carrito no encontrado");
    }

    cart.products = cart.products.filter((p) => p.product.toString() !== pid);

    await cart.save();

    return cart;
  }

  // reemplazar todo el carrito
  async updateCart(cid, products) {
    const cart = await Cart.findById(cid);

    if (!cart) {
      throw new Error("Carrito no encontrado");
    }

    cart.products = products;

    await cart.save();

    return cart;
  }

  // actualizar cantidad
  async updateProductQuantity(cid, pid, quantity) {
    const cart = await Cart.findById(cid);

    if (!cart) {
      throw new Error("Carrito no encontrado");
    }

    const product = cart.products.find((p) => p.product.toString() === pid);

    if (!product) {
      throw new Error("Producto no encontrado en el carrito");
    }

    product.quantity = quantity;

    await cart.save();

    return cart;
  }

  // vaciar carrito
  async clearCart(cid) {
    const cart = await Cart.findById(cid);

    if (!cart) {
      throw new Error("Carrito no encontrado");
    }

    cart.products = [];

    await cart.save();

    return cart;
  }
}
