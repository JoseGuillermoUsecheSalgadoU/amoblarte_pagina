const express = require("express");
const path = require("path");
const db = require("./db");

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "5mb" }));
app.use(express.static(path.join(__dirname, "public")));

// ---------- API: PRODUCTOS ----------

// Leer todos los productos
app.get("/api/productos", (req, res) => {
    const productos = db.prepare("SELECT * FROM productos").all();
    res.json(productos);
});

// Leer un producto por id
app.get("/api/productos/:id", (req, res) => {
    const producto = db.prepare("SELECT * FROM productos WHERE id = ?").get(req.params.id);
    if (!producto) {
        return res.status(404).json({ error: "Producto no encontrado" });
    }
    res.json(producto);
});

// Crear un producto
app.post("/api/productos", (req, res) => {
    const p = req.body;

    if (!p.id || !p.nombre || !p.categoria || typeof p.precio !== "number") {
        return res.status(400).json({ error: "Faltan datos: id, nombre, categoria y precio son obligatorios" });
    }

    const existe = db.prepare("SELECT id FROM productos WHERE id = ?").get(p.id);
    if (existe) {
        return res.status(409).json({ error: "Ya existe un producto con ese id" });
    }

    db.prepare(`
        INSERT INTO productos
        (id, nombre, categoria, precio, dimensiones, materiales, descripcion, imagen,
         stock, vendidos, fechaPublicacion, autor, proveedor)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
        p.id, p.nombre, p.categoria, p.precio,
        p.dimensiones || "Por definir",
        p.materiales || "Por definir",
        p.descripcion || "Mueble de diseño Amoblarte.",
        p.imagen || "",
        p.stock || 0,
        0,
        new Date().toLocaleDateString("es-CO"),
        p.autor || "Administrador",
        p.proveedor || "Amoblarte"
    );

    const creado = db.prepare("SELECT * FROM productos WHERE id = ?").get(p.id);
    res.status(201).json(creado);
});

// Editar un producto
app.put("/api/productos/:id", (req, res) => {
    const actual = db.prepare("SELECT * FROM productos WHERE id = ?").get(req.params.id);
    if (!actual) {
        return res.status(404).json({ error: "Producto no encontrado" });
    }

    // Lo que no se envíe se queda como estaba
    const p = { ...actual, ...req.body, id: actual.id };

    db.prepare(`
        UPDATE productos SET
            nombre = ?, categoria = ?, precio = ?, dimensiones = ?, materiales = ?,
            descripcion = ?, imagen = ?, stock = ?
        WHERE id = ?
    `).run(
        p.nombre, p.categoria, p.precio, p.dimensiones, p.materiales,
        p.descripcion, p.imagen, Math.max(0, p.stock), p.id
    );

    const editado = db.prepare("SELECT * FROM productos WHERE id = ?").get(p.id);
    res.json(editado);
});

// Borrar un producto
app.delete("/api/productos/:id", (req, res) => {
    const resultado = db.prepare("DELETE FROM productos WHERE id = ?").run(req.params.id);
    if (resultado.changes === 0) {
        return res.status(404).json({ error: "Producto no encontrado" });
    }
    res.json({ mensaje: "Producto eliminado" });
});

// ---------- API: PEDIDOS ----------

// Registrar una compra y descontar stock
app.post("/api/pedidos", (req, res) => {
    const { cliente, items } = req.body;

    if (!cliente || !Array.isArray(items) || items.length === 0) {
        return res.status(400).json({ error: "Faltan datos: cliente e items son obligatorios" });
    }

    // Valida cada producto y calcula el total con los precios de la base
    const buscar = db.prepare("SELECT * FROM productos WHERE id = ?");
    const lineas = [];
    let total = 0;

    for (const it of items) {
        const prod = buscar.get(it.productoId);
        const cantidad = parseInt(it.cantidad, 10);

        if (!prod || !(cantidad > 0)) {
            return res.status(400).json({ error: "Producto o cantidad no válidos" });
        }
        if (prod.stock < cantidad) {
            return res.status(409).json({ error: `No hay stock suficiente de ${prod.nombre}` });
        }

        lineas.push({ productoId: prod.id, nombre: prod.nombre, precio: prod.precio, cantidad });
        total += prod.precio * cantidad;
    }

    const numero = "AMB-" + Date.now().toString().slice(-6);

    // Todo o nada: si algo falla, no se guarda nada a medias
    db.exec("BEGIN");
    try {
        const actualizar = db.prepare(
            "UPDATE productos SET stock = stock - ?, vendidos = vendidos + ? WHERE id = ?"
        );
        lineas.forEach(l => actualizar.run(l.cantidad, l.cantidad, l.productoId));

        db.prepare("INSERT INTO pedidos (numero, fecha, cliente, total, items) VALUES (?, ?, ?, ?, ?)")
            .run(numero, new Date().toLocaleString("es-CO"), cliente, total, JSON.stringify(lineas));

        db.exec("COMMIT");
    } catch (error) {
        db.exec("ROLLBACK");
        return res.status(500).json({ error: "No se pudo registrar el pedido" });
    }

    res.status(201).json({ numero, total });
});

// Listar los pedidos guardados
app.get("/api/pedidos", (req, res) => {
    const pedidos = db.prepare("SELECT * FROM pedidos").all();
    res.json(pedidos.map(p => ({ ...p, items: JSON.parse(p.items) })));
});

app.listen(PORT, () => {
    console.log(`Servidor listo en http://localhost:${PORT}`);
});