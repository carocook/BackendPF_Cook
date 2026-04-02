async function getCartId() {
  return localStorage.getItem("cartId");
}

// actualizar cantidad
async function updateQuantity(pid, currentQty, change) {
  try {
    const cid = await getCartId();
    const newQty = currentQty + change;

    if (newQty < 1) return;

    const res = await fetch(`/api/carts/${cid}/products/${pid}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ quantity: newQty }),
    });

    if (!res.ok) throw new Error("Error");

    location.reload();
  } catch (error) {
    console.error(error);
    alert("Error al actualizar cantidad");
  }
}

// eliminar producto
async function removeProduct(pid) {
  try {
    const cid = await getCartId();

    const res = await fetch(`/api/carts/${cid}/products/${pid}`, {
      method: "DELETE",
    });

    if (!res.ok) throw new Error("Error");

    location.reload();
  } catch (error) {
    console.error(error);
    alert("Error al eliminar producto");
  }
}

// vaciar carrito
async function clearCart() {
  try {
    const cid = localStorage.getItem("cartId");

    if (!cid) {
      alert("No hay carrito");
      return;
    }

    const confirmDelete = confirm("¿Vaciar todo el carrito?");

    if (!confirmDelete) return;

    const res = await fetch(`/api/carts/${cid}`, {
      method: "DELETE",
    });

    if (!res.ok) throw new Error("Error");

    alert("🗑 Carrito vaciado");

    location.reload();
  } catch (error) {
    console.error(error);
    alert("❌ Error al vaciar carrito");
  }
}
