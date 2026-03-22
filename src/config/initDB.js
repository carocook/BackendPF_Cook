import mongoose from "mongoose";
import config from "./config.js";
import Product from "../models/Product.js";
import Cart from "../models/Cart.js";

// inicializa la conexión a MongoDB y crea índices
export async function initDB() {
  try {
    config.validate();

    const mongoURL = config.mongodb.url;
    const mongooseOptions = config.getMongooseOptions();

    await mongoose.connect(mongoURL, mongooseOptions);

    console.log(`✅ MongoDB conectado: ${mongoURL}`);
    console.log(`🌍 Ambiente: ${config.server.env}`);

    // crear índices
    await createIndexes();

    return mongoose.connection;
  } catch (error) {
    console.error("❌ Error al conectar a MongoDB:", error.message || error);
    throw error;
  }
}

// crea índices necesarios en las colecciones

async function createIndexes() {
  try {
    // Índice único para 'code' en productos
    await Product.collection.createIndex({ code: 1 }, { unique: true });

    console.log("📑 Índices creados correctamente");
  } catch (error) {
    console.warn("⚠️  Error al crear índices:", error.message);
  }
}

// Desconecta de MongoDB
export async function disconnectDB() {
  try {
    await mongoose.disconnect();
    console.log("🔌 Desconectado de MongoDB");
  } catch (error) {
    console.error("Error al desconectar:", error.message);
  }
}
