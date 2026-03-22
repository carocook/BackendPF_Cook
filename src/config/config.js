import dotenv from "dotenv";

dotenv.config();

export default {
  // MongoDB
  mongodb: {
    url: process.env.MONGODB_URL || "mongodb://localhost:27017/ecommerce",
    user: process.env.MONGODB_USER,
    password: process.env.MONGODB_PASSWORD,
  },

  // Server
  server: {
    port: process.env.PORT || 8080,
    env: process.env.NODE_ENV || "development",
  },

  // Features
  features: {
    enableSocket: process.env.ENABLE_SOCKET !== "false",
  },

  // API
  api: {
    prefix: process.env.API_PREFIX || "/api",
  },

  // Get MongoDB connection options
  getMongooseOptions() {
    const options = {};

    // Agregar credenciales si existen
    if (this.mongodb.user && this.mongodb.password) {
      options.authSource = "admin";
    }

    return options;
  },

  // Validate required vars
  validate() {
    const required = ["MONGODB_URL", "PORT"];
    const missing = required.filter((key) => !process.env[key]);

    if (missing.length > 0) {
      throw new Error(`Variables de entorno faltantes: ${missing.join(", ")}`);
    }
  },
};
