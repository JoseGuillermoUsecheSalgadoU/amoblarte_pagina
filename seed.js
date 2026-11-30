const fs = require("fs");
const path = require("path");
const db = require("./db");

// Lee script.js y extrae solo la lista CATALOGO_PRODUCTOS
const texto = fs.readFileSync(path.join(__dirname, "public", "script.js"), "utf8");
const inicio = texto.indexOf("const CATALOGO_PRODUCTOS = [");
const fin = texto.indexOf("\n];", inicio) + 3;
const bloque = texto.slice(inicio, fin).replace("const CATALOGO_PRODUCTOS =", "return");
const productos = new Function(bloque)();

// INSERT OR IGNORE: si lo ejecutas dos veces, no duplica productos
const insertar = db.prepare(`
    INSERT OR IGNORE INTO productos
    (id, nombre, categoria, precio, dimensiones, materiales, descripcion, imagen,
     stock, vendidos, fechaPublicacion, autor, proveedor)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
`);

productos.forEach((p, i) => {
    insertar.run(
        p.id, p.nombre, p.categoria, p.precio,
        p.dimensiones, p.materiales, p.descripcion, p.imagen,
        (i % 5) + 4,   // stock inicial entre 4 y 8
        (i % 4) + 1,   // vendidos de ejemplo entre 1 y 4
        "Catálogo inicial", "Administrador", "Amoblarte"
    );
});

const total = db.prepare("SELECT COUNT(*) AS n FROM productos").get().n;
console.log(`Productos en la base de datos: ${total}`);