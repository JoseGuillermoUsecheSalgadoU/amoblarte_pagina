const { DatabaseSync } = require("node:sqlite");

// Crea (o abre, si ya existe) el archivo de la base de datos
const db = new DatabaseSync("amoblarte.db");

// Crea las tablas solo si todavía no existen
db.exec(`
    CREATE TABLE IF NOT EXISTS productos (
        id TEXT PRIMARY KEY,
        nombre TEXT NOT NULL,
        categoria TEXT NOT NULL,
        precio INTEGER NOT NULL,
        dimensiones TEXT,
        materiales TEXT,
        descripcion TEXT,
        imagen TEXT,
        stock INTEGER DEFAULT 0,
        vendidos INTEGER DEFAULT 0,
        fechaPublicacion TEXT,
        autor TEXT,
        proveedor TEXT
    );

    CREATE TABLE IF NOT EXISTS pedidos (
        numero TEXT PRIMARY KEY,
        fecha TEXT,
        cliente TEXT,
        total INTEGER,
        items TEXT
    );
`);

module.exports = db;

// Si ejecutas este archivo directamente, muestra un mensaje de prueba
if (require.main === module) {
    console.log("Base de datos lista: amoblarte.db");
}