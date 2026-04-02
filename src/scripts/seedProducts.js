import Product from "../models/Product.js";
import { initDB, disconnectDB } from "../config/initDB.js";

const sampleProducts = [
  {
    title: "Auriculares Bluetooth",
    description:
      "Auriculares inalámbricos con cancelación de ruido y hasta 20 horas de batería.",
    code: "TEC001",
    price: 18500,
    stock: 50,
    category: "tecnologia",
    thumbnails: ["/images/headphones-1.jpg"],
  },
  {
    title: "Mouse Gamer RGB",
    description:
      "Mouse óptico de alta precisión con iluminación RGB y 6 botones programables.",
    code: "TEC002",
    price: 9200,
    stock: 70,
    category: "tecnologia",
    thumbnails: ["/images/mouse-1.jpg"],
  },
  {
    title: "Teclado Mecánico",
    description:
      "Teclado mecánico con switches blue, retroiluminación LED y estructura reforzada.",
    code: "TEC003",
    price: 24500,
    stock: 35,
    category: "tecnologia",
    thumbnails: ["/images/keyboard-1.jpg"],
  },
  {
    title: "Monitor 24 pulgadas Full HD",
    description:
      "Monitor LED de 24” con resolución Full HD, ideal para trabajo y gaming.",
    code: "TEC004",
    price: 78000,
    stock: 20,
    category: "tecnologia",
    thumbnails: ["/images/monitor-1.jpg"],
  },
  {
    title: "Disco SSD 1TB",
    description:
      "Unidad de estado sólido de 1TB con alta velocidad de lectura y escritura.",
    code: "TEC005",
    price: 65000,
    stock: 45,
    category: "tecnologia",
    thumbnails: ["/images/ssd-1.jpg"],
  },
];

const runSeed = async () => {
  try {
    await initDB();

    // reemplaza colección de productos con el conjunto de seed
    const deleted = await Product.deleteMany({});
    console.log(
      `🧹 Eliminados ${deleted.deletedCount} productos existentes (reset total).`,
    );

    const inserted = await Product.insertMany(sampleProducts, {
      ordered: false,
    });
    console.log(
      `✅ Insertados ${inserted.length} productos en la colección products.`,
    );

    const total = await Product.countDocuments();
    console.log(`📦 Total de productos en DB: ${total}`);
  } catch (error) {
    console.error("❌ Error en seedProducts:", error.message || error);
  } finally {
    await disconnectDB();
    process.exit(0);
  }
};

runSeed();
