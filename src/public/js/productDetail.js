document.addEventListener("DOMContentLoaded", () => {
  const addBtn = document.getElementById("addBtn");
  const cartBtn = document.getElementById("cartBtn");

  async function getCartId() {
    let cid = localStorage.getItem("cartId");

    if (!cid) {
      const res = await fetch("/api/carts", { method: "POST" });
      const data = await res.json();
      cid = data._id;
      localStorage.setItem("cartId", cid);
    }

    return cid;
  }

  addBtn.addEventListener("click", async () => {
    try {
      const pid = addBtn.dataset.id;
      const cid = await getCartId();

      console.log("CID:", cid);
      console.log("PID:", pid);

      const res = await fetch(`/api/carts/${cid}/products/${pid}`, {
        method: "POST",
      });

      console.log("STATUS:", res.status);

      const data = await res.json();
      console.log("RESPONSE:", data);

      if (!res.ok) throw new Error("Error al agregar");

      alert("✅ Producto agregado al carrito");
    } catch (error) {
      console.error(error);
      alert("❌ Error al agregar producto");
    }
  });

  cartBtn.addEventListener("click", async () => {
    try {
      const cid = await getCartId();
      window.location.href = `/carts/${cid}`;
    } catch (error) {
      console.error(error);
      alert("❌ Error al acceder al carrito");
    }
  });
});
