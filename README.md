# 🛒 Backend Ecommerce

API REST desarrollada con **Node.js y Express** para la gestión de productos y carritos de compra. Incluye renderizado de vistas con Handlebars, actualización de productos en tiempo real con Socket.io, y persistencia de datos en **MongoDB**.

**Nota:** La capa de datos utiliza **MongoDB** con Mongoose como ODM. Las opciones de configuración se manejan mediante variables de entorno.

---

## 🚀 Tecnologías utilizadas

- **Node.js** & **Express** - Servidor backend
- **MongoDB** - Base de datos NoSQL
- **Mongoose** - ODM para MongoDB
- **Express Handlebars** - Motor de plantillas
- **Socket.io** - Comunicación WebSocket en tiempo real
- **dotenv** - Gestión de variables de entorno
- **Mongoose Paginate v2** - Paginación en MongoDB

---

## 📂 Estructura del Proyecto

```bash
BackendPF_Cook/
├── .env                          # Variables de entorno
├── .env.example                  # Plantilla de variables
├── .gitignore                    # Archivos ignorados por git
├── package.json                  # Dependencias del proyecto
├── README.md                     # Este archivo
├── src/
│   ├── app.js                    # Aplicación principal
│   ├── config/
│   │   ├── config.js             # Configuración centralizada
│   │   └── initDB.js             # Inicialización de MongoDB
│   ├── managers/
│   │   ├── ProductManager.js     # Lógica de productos
│   │   └── CartManager.js        # Lógica de carritos
│   ├── models/
│   │   ├── Product.js            # Esquema de producto
│   │   └── Cart.js               # Esquema de carrito
│   ├── routes/
│   │   ├── products.router.js    # Rutas API de productos
│   │   ├── carts.router.js       # Rutas API de carritos
│   │   └── views.router.js       # Rutas de vistas (Handlebars)
│   ├── public/
│   │   └── js/
│   │       └── realtime.js       # Cliente Socket.io
│   └── views/
│       ├── layouts/
│       │   └── main.handlebars   # Layout principal
│       ├── home.handlebars       # Página principal
│       ├── products.handlebars   # Listado de productos
│       ├── productDetail.handlebars  # Detalle de producto
│       ├── cart.handlebars       # Vista de carrito
│       └── realTimeProducts.handlebars # Panel tiempo real
```

---

## ▶️ Cómo ejecutar el proyecto

### Requisitos previos

- **Node.js** 16+ y npm
- **MongoDB** 4.0+

### En macOS (con Homebrew):

```bash
# Instalar MongoDB
brew tap mongodb/brew
brew install mongodb-community

# Iniciar MongoDB como servicio
brew services start mongodb-community
```

### Pasos de instalación

1. **Clonar el repositorio:**

```bash
git clone https://github.com/carocook/BackendPF_Cook.git
cd BackendPF_Cook
```

2. **Instalar dependencias:**

```bash
npm install
```

3. **Configurar variables de entorno:**

```bash
# Copiar plantilla
cp .env.example .env

# Editar .env si es necesario (por defecto apunta a localhost)
```

4. **Verificar que MongoDB está corriendo:**

```bash
# Debería mostrar procesos de mongod
ps aux | grep mongod
```

5. **Ejecutar el servidor:**

```bash
# Limpiar puerto 8080 (si está en uso)
npm run kill-port

# Modo desarrollo (con nodemon)
npm run dev

# O modo producción
npm start
```

6. **Cargar productos de ejemplo (seed)**

```bash
npm run seed
```

7. **Acceder a la aplicación:**

```
HTTP: http://localhost:8080
API:  http://localhost:8080/api/products
```

---

## 🔧 Variables de Entorno (`.env`)

```env
# MongoDB
MONGODB_URL=mongodb://localhost:27017/ecommerce
MONGODB_USER=              # Opcional: usuario de MongoDB
MONGODB_PASSWORD=          # Opcional: contraseña

# Servidor
PORT=8080
NODE_ENV=development       # development, production

# Socket.io
ENABLE_SOCKET=true

# API
API_PREFIX=/api
```

---

## 🖥️ Vistas disponibles

Página principal
http://localhost:8080/

Muestra la lista de productos renderizada con Handlebars.

### Productos en tiempo real

http://localhost:8080/realtimeproducts

Panel interactivo que permite:

📦 visualizar productos

➕ agregar productos

✏️ editar productos

❌ eliminar productos

La lista se actualiza automáticamente utilizando WebSockets con Socket.io.

---

## 👩‍💻 Desarrollado por

**Carolina Cook**
