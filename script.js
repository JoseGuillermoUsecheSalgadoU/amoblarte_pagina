const CATALOGO_PRODUCTOS = [
    // ================= DORMITORIO =================
    {
        id: "cama-serena",
        nombre: "Cama doble Serena",
        categoria: "dormitorio",
        volverUrl: "dormitorio.html",
        volverTexto: "Volver a Dormitorio",
        precio: 300000,
        dimensiones: "160cm x 190cm x 35cm",
        materiales: "Madera Roble / Acabado Mate",
        descripcion: "Base cama de alta resistencia con diseño contemporáneo.",
        imagen: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=85"
    },
    {
        id: "cama-nube",
        nombre: "Cama tapizada Nube",
        categoria: "dormitorio",
        volverUrl: "dormitorio.html",
        volverTexto: "Volver a Dormitorio",
        precio: 950000,
        dimensiones: "140cm x 190cm x 110cm",
        materiales: "Madera maciza / Espuma de alta densidad / Tela tapizada",
        descripcion: "Cama de diseño moderno con estructura resistente y acabado suave. Su estilo minimalista aporta comodidad y armonía a cualquier habitación.",
        imagen: "https://images.unsplash.com/photo-1558997519-83ea9252edf8?auto=format&fit=crop&w=900&q=85"
    },
    {
        id: "mesita-clasica",
        nombre: "Mesita de noche clásica",
        categoria: "dormitorio",
        volverUrl: "dormitorio.html",
        volverTexto: "Volver a Dormitorio",
        precio: 180000,
        dimensiones: "45cm x 35cm x 55cm",
        materiales: "Madera de pino / Tablero MDF / Acabado blanco mate",
        descripcion: "Mesita de noche compacta con diseño contemporáneo, perfecta para colocar lámparas, libros y objetos personales junto a la cama.",
        imagen: "https://images.unsplash.com/photo-1499933374294-4584851497cc?auto=format&fit=crop&w=900&q=85"
    },
    {
        id: "mesita-industrial",
        nombre: "Mesita de noche industrial",
        categoria: "dormitorio",
        volverUrl: "dormitorio.html",
        volverTexto: "Volver a Dormitorio",
        precio: 220000,
        dimensiones: "50cm x 40cm x 50cm",
        materiales: "Madera Roble / Estructura metálica / Acabado natural",
        descripcion: "Mesita auxiliar de estilo industrial que combina materiales naturales con líneas modernas. Ideal para complementar dormitorios y espacios de descanso.",
        imagen: "https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=900&q=85"
    },
    {
        id: "estanteria-clasica",
        nombre: "Estantería clásica",
        categoria: "dormitorio",
        volverUrl: "dormitorio.html",
        volverTexto: "Volver a Dormitorio",
        precio: 850000,
        dimensiones: "180cm x 30cm x 200cm",
        materiales: "Madera de pino / Tablero MDF / Acabado natural",
        descripcion: "Estantería amplia con múltiples compartimentos para organizar libros, decorar espacios y almacenar objetos. Su diseño combina funcionalidad y estilo clásico.",
        imagen: "https://images.unsplash.com/photo-1594620302200-9a762244a156?auto=format&fit=crop&w=900&q=85"
    },
    {
        id: "estanteria-roble",
        nombre: "Estantería Roble",
        categoria: "dormitorio",
        volverUrl: "dormitorio.html",
        volverTexto: "Volver a Dormitorio",
        precio: 1100000,
        dimensiones: "200cm x 35cm x 220cm",
        materiales: "Madera Roble / Tableros de alta resistencia / Acabado barnizado",
        descripcion: "Estantería de gran capacidad con diseño elegante y espacios abiertos. Ideal para bibliotecas, salas de estar y oficinas que necesitan almacenamiento y organización.",
        imagen: "https://images.unsplash.com/photo-1594620302200-9a762244a156?auto=format&fit=crop&w=900&q=85"
    },

    // ================= SALA =================
    {
        id: "sofa-oslo",
        nombre: "Sofá contemporáneo Oslo",
        categoria: "sala",
        volverUrl: "sala.html",
        volverTexto: "Volver a Sala",
        precio: 1250000,
        dimensiones: "210cm x 90cm x 85cm",
        materiales: "Madera de pino / Tapizado en terciopelo verde / Patas de madera maciza",
        descripcion: "Sofá de tres puestos con diseño contemporáneo y tejido suave al tacto. Aporta elegancia y soporte ergonómico a tu sala de estar.",
        imagen: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=85"
    },
    {
        id: "sillon-nordico",
        nombre: "Sillón lounge Nórdico",
        categoria: "sala",
        volverUrl: "sala.html",
        volverTexto: "Volver a Sala",
        precio: 580000,
        dimensiones: "80cm x 75cm x 85cm",
        materiales: "Estructura en madera / Tela tipo bouclé / Espuma de alta densidad",
        descripcion: "Poltrona de acento con tejido estilo capitoneado y patas estilizadas. Ideal para crear un rincón de lectura cómodo y acogedor.",
        imagen: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=900&q=85"
    },
    {
        id: "sofa-verona",
        nombre: "Sofá modular Verona",
        categoria: "sala",
        volverUrl: "sala.html",
        volverTexto: "Volver a Sala",
        precio: 1850000,
        dimensiones: "280cm x 160cm x 80cm",
        materiales: "Estructura de acero y madera / Lona poliéster lavable / Cojines de microfibra",
        descripcion: "Juego de muebles modulares adaptables a espacios amplios e industriales. Ofrece una amplia capacidad de asientos con la máxima comodidad.",
        imagen: "https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=900&q=85"
    },
    {
        id: "sala-ambar",
        nombre: "Sala minimalista Ámbar",
        categoria: "sala",
        volverUrl: "sala.html",
        volverTexto: "Volver a Sala",
        precio: 2400000,
        dimensiones: "Sofá: 220cm x 90cm x 82cm | Sillas: 75cm x 80cm x 78cm",
        materiales: "Cuero sintético tipo cognac / Estructura metálica negra / Madera maciza",
        descripcion: "Set de sala integral con acabado cálido y líneas sobrias. Diseñado para combinar amplitud visual, estética nórdica y confort extremo.",
        imagen: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85"
    },
    {
        id: "mesa-centro-circular",
        nombre: "Mesa de centro circular",
        categoria: "sala",
        volverUrl: "sala.html",
        volverTexto: "Volver a Sala",
        precio: 420000,
        dimensiones: "90cm x 90cm x 45cm",
        materiales: "Vidrio templado / Base de madera maciza",
        descripcion: "Mesa de centro elegante y minimalista que aporta ligereza visual al espacio de la sala.",
        imagen: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=900&q=85"
    },
    {
        id: "centro-tv",
        nombre: "Centro de entretenimiento TV",
        categoria: "sala",
        volverUrl: "sala.html",
        volverTexto: "Volver a Sala",
        precio: 650000,
        dimensiones: "160cm x 40cm x 50cm",
        materiales: "Melamina de alta densidad / Detalles en madera natural",
        descripcion: "Mueble para TV moderno con compartimentos abiertos y cerrados para equipos multimedia y decoración.",
        imagen: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=900&q=85"
    },

    // ================= COMEDOR =================
    {
        id: "mesa-comedor-6",
        nombre: "Mesa de comedor 6 puestos",
        categoria: "comedor",
        volverUrl: "comedor.html",
        volverTexto: "Volver a Comedor",
        precio: 1400000,
        dimensiones: "150cm x 90cm x 75cm",
        materiales: "Madera de roble macizo / Acabado protector mate",
        descripcion: "Mesa de comedor robusta y elegante diseñada para reunir a toda la familia con el máximo confort.",
        imagen: "https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&w=900&q=85"
    },
    {
        id: "silla-comedor-tapizada",
        nombre: "Silla de comedor tapizada",
        categoria: "comedor",
        volverUrl: "comedor.html",
        volverTexto: "Volver a Comedor",
        precio: 180000,
        dimensiones: "45cm x 50cm x 90cm",
        materiales: "Estructura de madera / Tela tapizada acolchada",
        descripcion: "Silla ergonómica para comedor con respaldo cómodo y diseño contemporáneo.",
        imagen: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=900&q=85"
    },
    {
        id: "aparador-cocina",
        nombre: "Aparador de cocina moderno",
        categoria: "comedor",
        volverUrl: "comedor.html",
        volverTexto: "Volver a Comedor",
        precio: 890000,
        dimensiones: "120cm x 45cm x 85cm",
        materiales: "Madera y herrajes metálicos de alta calidad",
        descripcion: "Mueble aparador auxiliar perfecto para almacenamiento de vajilla y utensilios de cocina.",
        imagen: "https://images.unsplash.com/photo-1595515106967-1ce29566ff1c?auto=format&fit=crop&w=900&q=85"
    },

    // ================= ESTUDIO =================
    {
        id: "escritorio-ejecutivo",
        nombre: "Escritorio ejecutivo minimalista",
        categoria: "estudio",
        volverUrl: "estudio.html",
        volverTexto: "Volver a Estudio",
        precio: 480000,
        dimensiones: "120cm x 60cm x 75cm",
        materiales: "Tablero contrachapado y estructura metálica",
        descripcion: "Escritorio moderno ideal para oficina en casa o estudio profesional con diseño limpio.",
        imagen: "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=900&q=85"
    },
    {
        id: "silla-ergonomica",
        nombre: "Silla ergonómica de oficina",
        categoria: "estudio",
        volverUrl: "estudio.html",
        volverTexto: "Volver a Estudio",
        precio: 520000,
        dimensiones: "60cm x 60cm x 110cm",
        materiales: "Malla antitranspirante y base metálica con ruedas",
        descripcion: "Silla de oficina ajustable en altura con soporte lumbar para largas jornadas de trabajo.",
        imagen: "https://images.unsplash.com/photo-1580481077494-e3299ac25b08?auto=format&fit=crop&w=900&q=85"
    },
    {
        id: "libreria-modular",
        nombre: "Librería de pared modular",
        categoria: "estudio",
        volverUrl: "estudio.html",
        volverTexto: "Volver a Estudio",
        precio: 610000,
        dimensiones: "90cm x 30cm x 180cm",
        materiales: "Madera y soportes de acero reforzado",
        descripcion: "Estantería vertical alta para optimizar el almacenamiento de libros y documentos en estudio.",
        imagen: "https://images.unsplash.com/photo-1544457070-4cd773b4d71e?auto=format&fit=crop&w=900&q=85"
    },
    {
        id: "archivero-rodante",
        nombre: "Archivero rodante de madera",
        categoria: "estudio",
        volverUrl: "estudio.html",
        volverTexto: "Volver a Estudio",
        precio: 350000,
        dimensiones: "45cm x 50cm x 60cm",
        materiales: "Madera laminada con ruedas de seguridad",
        descripcion: "Mueble con cajones y ruedas para organizar documentos de oficina debajo del escritorio.",
        imagen: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=900&q=85"
    }
];





// Array de productos de ejemplo (se inicializa con algunos datos por defecto si está vacío)
const DEFAULT_PRODUCTS = [
    {
        id: "cama-serena",
        nombre: "Cama doble Serena",
        precio: 250000,
        cantidad: 1,
        imagen: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=85"
    },
    {
        id: "mesita-noche",
        nombre: "Mesita de noche",
        precio: 120000,
        cantidad: 1,
        imagen: "https://images.unsplash.com/photo-1499933374294-4584851497cc?auto=format&fit=crop&w=900&q=85"
    }
];

// Obtener productos guardados en LocalStorage
function getCart() {
    const cart = localStorage.getItem("amoblarte_cart");
    if (!cart) {
        localStorage.setItem("amoblarte_cart", JSON.stringify(DEFAULT_PRODUCTS));
        return DEFAULT_PRODUCTS;
    }
    return JSON.parse(cart);
}

// Guardar estado del carrito
function saveCart(cart) {
    localStorage.setItem("amoblarte_cart", JSON.stringify(cart));
}

// Función para agregar un producto (se llama desde producto.html)
function addProductToCart(nombre, precio, imagen) {
    let cart = getCart();
    
    // Verificar si el producto ya está en el carrito
    const existing = cart.find(item => item.nombre === nombre);
    if (existing) {
        existing.cantidad += 1;
    } else {
        cart.push({
            id: 'prod-' + Date.now(),
            nombre: nombre,
            precio: precio,
            cantidad: 1,
            imagen: imagen
        });
    }
    
    saveCart(cart);
}

// Función para eliminar un producto por su índice (se llama desde carrito.html)
function removeFromCart(index) {
    let cart = getCart();
    cart.splice(index, 1);
    saveCart(cart);
    renderCart(); // Volver a renderizar la tabla
}

// Formatear precios a moneda COP / Local
function formatCurrency(amount) {
    return '$ ' + amount.toLocaleString('es-CO');
}

// Renderizar dinámicamente la tabla en carrito.html
function renderCart() {
    const tableBody = document.querySelector("#cart-table-body");
    const totalElement = document.querySelector("#cart-total-price");

    if (!tableBody || !totalElement) return; // Si no estamos en la página del carrito, no ejecuta

    const cart = getCart();
    tableBody.innerHTML = "";
    let total = 0;

    if (cart.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="3" style="text-align: center; padding: 20px; color: #666;">
                    El carrito está vacío.
                </td>
            </tr>
        `;
        totalElement.textContent = formatCurrency(0);
        return;
    }

    cart.forEach((item, index) => {
        const itemTotal = item.precio * item.cantidad;
        total += itemTotal;

        const row = document.createElement("tr");
        row.innerHTML = `
            <td>
                <div class="cart-product-info">
                    <span class="cart-prod-name">${item.nombre}</span>
                    <div class="cart-prod-img-box">
                        <img src="${item.imagen}" alt="${item.nombre}" />
                    </div>
                </div>
            </td>
            <td>
                <span class="cart-quantity">${item.cantidad}</span>
            </td>
            <td>
                <div class="cart-price-action">
                    <span class="price-val">${formatCurrency(itemTotal)}</span>
                    <button class="btn-delete-item" onclick="removeFromCart(${index})" title="Eliminar producto">🗑️</button>
                </div>
            </td>
        `;
        tableBody.appendChild(row);
    });

    totalElement.textContent = formatCurrency(total);
}

// Cargar la tabla cuando abra la página
// Cargar dinámicamente la información en producto.html
function cargarDetalleProducto() {
    const nombreEl = document.getElementById("prod-nombre");
    if (!nombreEl) return; // Si no estamos en producto.html, no hace nada

    // Leer el ?id=... de la URL
    const params = new URLSearchParams(window.location.search);
    const productoId = params.get("id");

    // Buscar el mueble en el catálogo
    const producto = getCatalogo().find(item => item.id === productoId);

    if (!producto) {
        nombreEl.textContent = "Producto no encontrado";

        const btn3d = document.getElementById("btn-ver-3d");
if (btn3d) {
    btn3d.href = `visualizador_3d.html?id=${producto.id}`;
}
        return;
    }

    // Actualizar pestaña y botón de volver según la categoría
    document.title = `${producto.nombre} - Amoblarte`;
    const btnVolver = document.getElementById("btn-volver");
    const destino = CONFIG_CATEGORIAS[producto.categoria] || producto;
    btnVolver.href = destino.volverUrl;
    btnVolver.title = destino.volverTexto;

    // Llenar los datos del mueble
    nombreEl.textContent = producto.nombre;
    document.getElementById("prod-imagen").src = producto.imagen;
    document.getElementById("prod-imagen").alt = producto.nombre;
    document.getElementById("prod-dimensiones").textContent = producto.dimensiones;
    document.getElementById("prod-materiales").textContent = producto.materiales;
    document.getElementById("prod-descripcion").textContent = producto.descripcion;
    document.getElementById("prod-precio").textContent = formatCurrency(producto.precio);

    // Dejar listo el enlace del visualizador 3D con el id del producto
    document.getElementById("btn-vista-3d").href = `visualizador3d.html?id=${producto.id}`;

    // Conectar el botón de agregar al carrito
    const btnAgregar = document.getElementById("btn-agregar-carrito");
    btnAgregar.addEventListener("click", () => {
        addProductToCart(producto.nombre, producto.precio, producto.imagen);
    });
}

// Dibujar automáticamente las tarjetas de cada categoría (dormitorio, sala, comedor, estudio)
function cargarCategoria() {
    const grid = document.getElementById("catalogo-grid");
    if (!grid) return; // Si no estamos en una página de categoría, no hace nada

    const categoria = grid.dataset.categoria;
    const productosFiltrados = getCatalogo().filter(item => item.categoria === categoria);

    grid.innerHTML = productosFiltrados.map(producto => `
        <a href="producto.html?id=${producto.id}" class="product-card">
            <div class="product-image-wrapper">
                <img src="${producto.imagen}" alt="${producto.nombre}" />
            </div>
            <div class="product-info">
                <h3>${producto.nombre}</h3>
                <p class="product-price">${formatCurrency(producto.precio)}</p>
            </div>
        </a>
    `).join("");
}

// Ejecutar las funciones al cargar la página
document.addEventListener("DOMContentLoaded", () => {
    renderCart();
    cargarDetalleProducto();
    cargarCategoria(); // <-- Nueva línea
});

// Ejecutar las funciones al cargar la página
// ================= GESTIÓN DE INVENTARIO Y PRECIOS (LOCALSTORAGE) =================

// Carga el catálogo desde LocalStorage (si es la primera vez, asigna stock y vendidos de prueba)
function getCatalogo() {
    const guardado = localStorage.getItem("amoblarte_inventario");
    if (!guardado) {
        const inicial = CATALOGO_PRODUCTOS.map((prod, index) => ({
            ...prod,
            stock: (index % 5) + 4,      // Valores de ejemplo entre 4 y 8
            vendidos: (index % 4) + 1    // Valores de ejemplo entre 1 y 4
        }));
        localStorage.setItem("amoblarte_inventario", JSON.stringify(inicial));
        return inicial;
    }
    return JSON.parse(guardado);
}

function saveCatalogo(catalogo) {
    localStorage.setItem("amoblarte_inventario", JSON.stringify(catalogo));
}

// Nombres bonitos para mostrar en "Categoría Actual: ..."
const NOMBRES_CATEGORIA = {
    todas: "Todas",
    sala: "Sala",
    dormitorio: "Dormitorio",
    comedor: "Cocina y Comedor",
    estudio: "Oficina y Estudio"
};

let categoriaAdminActual = "todas";

// ================= INVENTARIO Y PRECIOS (inventario_precios.html) =================

function renderInventario(categoria = categoriaAdminActual) {
    const tbody = document.getElementById("inventory-table-body");
    if (!tbody) return;

    categoriaAdminActual = categoria;
    const labelCat = document.getElementById("current-category-label");
    if (labelCat) labelCat.textContent = `Categoría Actual: ${NOMBRES_CATEGORIA[categoria]}`;

    const catalogo = getCatalogo();
    const filtrados = categoria === "todas"
        ? catalogo
        : catalogo.filter(p => p.categoria === categoria);

    tbody.innerHTML = filtrados.map(prod => `
        <tr>
            <td>${prod.nombre}</td>
            <td id="stock-val-${prod.id}">${prod.stock}</td>
            <td>
                <div class="adjust-btn-group">
                    <button type="button" class="btn-plus" onclick="ajustarStock('${prod.id}', 1)">+</button>
                    <button type="button" class="btn-minus" onclick="ajustarStock('${prod.id}', -1)">-</button>
                </div>
            </td>
            <td>
                <div class="price-cell-wrapper">
                    <input type="number" id="price-input-${prod.id}" class="price-input" value="${prod.precio}" min="0" step="1000" />
                    <button type="button" id="save-btn-${prod.id}" class="btn-save-row" title="Guardar precio" onclick="guardarPrecio('${prod.id}')">💾</button>
                </div>
            </td>
        </tr>
    `).join("");
}

function ajustarStock(id, cambio) {
    const catalogo = getCatalogo();
    const prod = catalogo.find(p => p.id === id);
    if (!prod) return;

    prod.stock = Math.max(0, prod.stock + cambio); // Evita stock negativo
    saveCatalogo(catalogo);

    const celdaStock = document.getElementById(`stock-val-${id}`);
    if (celdaStock) celdaStock.textContent = prod.stock;
}

function guardarPrecio(id) {
    const input = document.getElementById(`price-input-${id}`);
    const btn = document.getElementById(`save-btn-${id}`);
    const nuevoPrecio = parseInt(input.value, 10);

    if (isNaN(nuevoPrecio) || nuevoPrecio < 0) {
        alert("Ingresa un precio válido.");
        return;
    }

    const catalogo = getCatalogo();
    const prod = catalogo.find(p => p.id === id);
    if (!prod) return;

    prod.precio = nuevoPrecio;
    saveCatalogo(catalogo);

    // Confirmación visual rápida en el botón
    if (btn) {
        btn.textContent = "✅";
        setTimeout(() => { btn.textContent = "💾"; }, 1200);
    }
}

// ================= PANEL DE CONTROL (panel_control.html) =================

function renderPanelControl(categoria = categoriaAdminActual) {
    const tbody = document.getElementById("admin-table-body");
    if (!tbody) return;

    categoriaAdminActual = categoria;
    const labelCat = document.getElementById("current-category-label");
    if (labelCat) labelCat.textContent = `Categoría Actual: ${NOMBRES_CATEGORIA[categoria]}`;

    const catalogo = getCatalogo();
    const filtrados = categoria === "todas"
        ? catalogo
        : catalogo.filter(p => p.categoria === categoria);

    tbody.innerHTML = filtrados.map(prod => {
        const totalUnidades = prod.vendidos + prod.stock;
        return `
            <tr>
                <td>${prod.nombre}</td>
                <td>${prod.vendidos}</td>
                <td>${totalUnidades}</td>
                <td>${prod.stock}</td>
            </tr>
        `;
    }).join("");
}

// ================= SELECTOR DESPLEGABLE DE CATEGORÍAS =================

// ================= GESTIÓN DE PRODUCTOS (gestion_productos.html) =================

const CONFIG_CATEGORIAS = {
    dormitorio: { volverUrl: "dormitorio.html", volverTexto: "Volver a Dormitorio" },
    sala: { volverUrl: "sala.html", volverTexto: "Volver a Sala" },
    comedor: { volverUrl: "cocina.html", volverTexto: "Volver a Comedor" },
    estudio: { volverUrl: "oficina.html", volverTexto: "Volver a Estudio" }
};

let productoSeleccionadoId = null;
let nuevaImagenBase64 = "";
let editarImagenBase64 = "";

// Muestra el último producto publicado (o el último del catálogo)
function renderUltimaPublicacion() {
    const imgEl = document.getElementById("last-pub-img");
    if (!imgEl) return;

    const catalogo = getCatalogo();
    if (catalogo.length === 0) return;

    const ultimo = catalogo[catalogo.length - 1];
    imgEl.src = ultimo.imagen;
    imgEl.alt = ultimo.nombre;
    document.getElementById("last-pub-title").innerHTML = `${ultimo.nombre}<br>${formatCurrency(ultimo.precio)}`;
    document.getElementById("last-pub-fecha").textContent = ultimo.fechaPublicacion || "Catálogo inicial";
    document.getElementById("last-pub-autor").textContent = ultimo.autor || "Administrador";
    document.getElementById("last-pub-proveedor").textContent = ultimo.proveedor || "Amoblarte";
}

// Dibuja la tabla de "Editar Producto" filtrada por categoría
function renderGestionTabla(categoria = categoriaAdminActual) {
    const tbody = document.getElementById("edit-products-tbody");
    if (!tbody) return;

    categoriaAdminActual = categoria;
    const labelCat = document.getElementById("current-category-label");
    if (labelCat) labelCat.textContent = `Categoría Actual: ${NOMBRES_CATEGORIA[categoria]}`;

    const catalogo = getCatalogo();
    const filtrados = categoria === "todas"
        ? catalogo
        : catalogo.filter(p => p.categoria === categoria);

    tbody.innerHTML = filtrados.map(prod => `
        <tr class="edit-row ${prod.id === productoSeleccionadoId ? 'selected-row' : ''}" onclick="seleccionarProductoEditar('${prod.id}')">
            <td>${prod.nombre}</td>
            <td>${NOMBRES_CATEGORIA[prod.categoria] || prod.categoria}</td>
            <td>${prod.id}</td>
            <td>${prod.stock}</td>
        </tr>
    `).join("");

    // Si no hay ninguno seleccionado aún, carga el primero en la previsualización
    if (!productoSeleccionadoId && filtrados.length > 0) {
        seleccionarProductoEditar(filtrados[0].id);
    }
}

// Carga los datos de un producto en la sección "Previsualización del producto"
function seleccionarProductoEditar(id) {
    const catalogo = getCatalogo();
    const prod = catalogo.find(p => p.id === id);
    if (!prod) return;

    productoSeleccionadoId = id;
    editarImagenBase64 = prod.imagen;

    document.getElementById("edit-img-preview").src = prod.imagen;
    document.getElementById("edit-img-preview").alt = prod.nombre;
    document.getElementById("edit-img-url").value = prod.imagen.startsWith("data:") ? "" : prod.imagen;
    document.getElementById("edit-nombre").value = prod.nombre;
    document.getElementById("edit-categoria").value = prod.categoria;
    document.getElementById("edit-dimensiones").value = prod.dimensiones;
    document.getElementById("edit-materiales").value = prod.materiales;
    document.getElementById("edit-descripcion").value = prod.descripcion;
    document.getElementById("edit-precio").value = prod.precio;
    document.getElementById("edit-cantidad").value = prod.stock;

    // Resaltar fila activa en la tabla
    document.querySelectorAll("#edit-products-tbody tr").forEach(tr => tr.classList.remove("selected-row"));
    const filas = document.querySelectorAll("#edit-products-tbody tr");
    filas.forEach(tr => {
        if (tr.children[2] && tr.children[2].textContent === id) {
            tr.classList.add("selected-row");
        }
    });
}

// Configura todos los eventos de botones e imágenes en gestion_productos.html
function initGestionProductos() {
    const btnAgregar = document.getElementById("btn-add-product");
    if (!btnAgregar) return; // Si no estamos en gestion_productos.html, no hace nada

    const uploadBox = document.getElementById("add-upload-box");
    const fileInputAdd = document.getElementById("add-img-file");
    const urlInputAdd = document.getElementById("add-img-url");

    // Cargar imagen desde archivo local al hacer clic en "+"
    uploadBox.addEventListener("click", () => fileInputAdd.click());
    fileInputAdd.addEventListener("change", (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (ev) => {
            nuevaImagenBase64 = ev.target.result;
            uploadBox.innerHTML = `<img src="${nuevaImagenBase64}" alt="Vista previa" style="width:100%; height:100%; object-fit:cover; border-radius:15px;" />`;
            urlInputAdd.value = "";
        };
        reader.readAsDataURL(file);
    });

    // O pegar una URL de imagen para previsualizarla
    urlInputAdd.addEventListener("input", () => {
        const url = urlInputAdd.value.trim();
        if (url) {
            nuevaImagenBase64 = url;
            uploadBox.innerHTML = `<img src="${url}" alt="Vista previa" style="width:100%; height:100%; object-fit:cover; border-radius:15px;" />`;
        } else {
            nuevaImagenBase64 = "";
            uploadBox.textContent = "+";
        }
    });

    // Botón AGREGAR producto nuevo
    btnAgregar.addEventListener("click", () => {
        const nombre = document.getElementById("add-nombre").value.trim();
        const categoria = document.getElementById("add-categoria").value;
        const dimensiones = document.getElementById("add-dimensiones").value.trim() || "Por definir";
        const materiales = document.getElementById("add-materiales").value.trim() || "Por definir";
        const descripcion = document.getElementById("add-descripcion").value.trim() || "Mueble de diseño Amoblarte.";
        const precio = parseInt(document.getElementById("add-precio").value, 10);
        const cantidad = parseInt(document.getElementById("add-cantidad").value, 10);

        if (!nombre || isNaN(precio) || isNaN(cantidad)) {
            alert("Por favor completa al menos Nombre, Precio y Cantidad con valores válidos.");
            return;
        }

        const imagenFinal = nuevaImagenBase64 || "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=85";
        const idGenerado = nombre.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-") + "-" + Date.now().toString().slice(-3);
        const configCat = CONFIG_CATEGORIAS[categoria] || CONFIG_CATEGORIAS.sala;

        const nuevoProducto = {
            id: idGenerado,
            nombre,
            categoria,
            volverUrl: configCat.volverUrl,
            volverTexto: configCat.volverTexto,
            precio,
            dimensiones,
            materiales,
            descripcion,
            imagen: imagenFinal,
            stock: Math.max(0, cantidad),
            vendidos: 0,
            fechaPublicacion: new Date().toLocaleDateString("es-CO"),
            autor: "Administrador",
            proveedor: "Amoblarte"
        };

        const catalogo = getCatalogo();
        catalogo.push(nuevoProducto);
        saveCatalogo(catalogo);

        limpiarFormularioAgregar();
        renderUltimaPublicacion();
        productoSeleccionadoId = nuevoProducto.id;
        renderGestionTabla(categoriaAdminActual);
        seleccionarProductoEditar(nuevoProducto.id);
        alert(`"${nombre}" fue agregado al catálogo.`);
    });

    // Botón LIMPIAR
    document.getElementById("btn-clear-form").addEventListener("click", limpiarFormularioAgregar);

    // Cambiar imagen en la Previsualización
    const editImgBox = document.getElementById("edit-img-box");
    const fileInputEdit = document.getElementById("edit-img-file");
    const urlInputEdit = document.getElementById("edit-img-url");

    editImgBox.addEventListener("click", () => fileInputEdit.click());
    fileInputEdit.addEventListener("change", (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (ev) => {
            editarImagenBase64 = ev.target.result;
            document.getElementById("edit-img-preview").src = editarImagenBase64;
            urlInputEdit.value = "";
        };
        reader.readAsDataURL(file);
    });

    urlInputEdit.addEventListener("input", () => {
        const url = urlInputEdit.value.trim();
        if (url) {
            editarImagenBase64 = url;
            document.getElementById("edit-img-preview").src = url;
        }
    });

    // Botón CAMBIAR (guardar edición del producto seleccionado)
    document.getElementById("btn-update-product").addEventListener("click", () => {
        if (!productoSeleccionadoId) {
            alert("Selecciona primero un producto de la tabla.");
            return;
        }

        const catalogo = getCatalogo();
        const prod = catalogo.find(p => p.id === productoSeleccionadoId);
        if (!prod) return;

        const nuevaCat = document.getElementById("edit-categoria").value;
        const configCat = CONFIG_CATEGORIAS[nuevaCat] || CONFIG_CATEGORIAS.sala;

        prod.nombre = document.getElementById("edit-nombre").value.trim() || prod.nombre;
        prod.categoria = nuevaCat;
        prod.volverUrl = configCat.volverUrl;
        prod.volverTexto = configCat.volverTexto;
        prod.dimensiones = document.getElementById("edit-dimensiones").value.trim();
        prod.materiales = document.getElementById("edit-materiales").value.trim();
        prod.descripcion = document.getElementById("edit-descripcion").value.trim();
        prod.precio = parseInt(document.getElementById("edit-precio").value, 10) || 0;
        prod.stock = Math.max(0, parseInt(document.getElementById("edit-cantidad").value, 10) || 0);
        prod.imagen = editarImagenBase64 || prod.imagen;

        saveCatalogo(catalogo);
        renderUltimaPublicacion();
        renderGestionTabla(categoriaAdminActual);
        alert(`Cambios guardados en "${prod.nombre}".`);
    });

    // Botón BORRAR PRODUCTO
    document.getElementById("btn-delete-product").addEventListener("click", () => {
        if (!productoSeleccionadoId) return;
        const catalogo = getCatalogo();
        const prod = catalogo.find(p => p.id === productoSeleccionadoId);
        if (!prod) return;

        if (!confirm(`¿Seguro que deseas eliminar "${prod.nombre}" del catálogo?`)) return;

        const actualizado = catalogo.filter(p => p.id !== productoSeleccionadoId);
        saveCatalogo(actualizado);
        productoSeleccionadoId = null;

        renderUltimaPublicacion();
        renderGestionTabla(categoriaAdminActual);
    });
}

function limpiarFormularioAgregar() {
    document.getElementById("add-nombre").value = "";
    document.getElementById("add-categoria").value = "sala";
    document.getElementById("add-dimensiones").value = "";
    document.getElementById("add-materiales").value = "";
    document.getElementById("add-descripcion").value = "";
    document.getElementById("add-precio").value = "";
    document.getElementById("add-cantidad").value = "";
    document.getElementById("add-img-url").value = "";
    document.getElementById("add-img-file").value = "";
    nuevaImagenBase64 = "";
    document.getElementById("add-upload-box").textContent = "+";
}

// ================= SELECTOR DESPLEGABLE DE CATEGORÍAS =================

function initDropdownCategorias() {
    const btn = document.getElementById("btn-category-toggle");
    const menu = document.getElementById("category-dropdown-menu");
    if (!btn || !menu) return;

    btn.addEventListener("click", (e) => {
        e.stopPropagation();
        menu.classList.toggle("open");
    });

    menu.querySelectorAll("button[data-cat]").forEach(opcion => {
        opcion.addEventListener("click", () => {
            const cat = opcion.dataset.cat;
            menu.classList.remove("open");
            renderInventario(cat);
            renderPanelControl(cat);
            renderGestionTabla(cat);
        });
    });

    document.addEventListener("click", () => {
        menu.classList.remove("open");
    });
}
// ================= VISUALIZADOR 3D (visualizador_3d.html) =================

// Asocia el ID del producto con su archivo en la carpeta modelos/
const MODELOS_3D = {
    "base-moderna-madera": "modelos/base_madera.glb",
    "mesa-centro": "modelos/mesa_centro/scene.gltf",
    "mesita-clasica": "modelos/mesa_noche/scene.gltf",
    "cama-serena": "modelos/mesa_noche/cama_doble.glb",
    "estanteria-roble": "modelos/mesa_noche/closet.glb",
    "estanteria-clasica": "modelos/mesa_noche/closet.glb",
    "sofa-oslo": "modelos/mesa_noche/sofa_contemporaneo.glb",
    "sillon-nordico": "modelos/mesa_noche/Sillon_lounge.glb",
    "sofa-verona": "modelos/mesa_noche/Sofa_modular.glb",
    "mesa-centro-circular": "modelos/mesa_noche/Mesa_de_centro_circular.glb",
    "mesa-comedor-6": "modelos/mesa_noche/Mesa_de_comedor.glb",
    "silla-comedor-tapizada": "modelos/mesa_noche/silla_de_comedor.glb",
    "escritorio-ejecutivo": "modelos/mesa_noche/escritorio_ejecutivo.glb",
    "libreria-modular": "modelos/mesa_noche/Libreria_de_pared.glb"
};

function cargarVisualizador3D() {
    const visor = document.getElementById("visor-3d");
    if (!visor) return; // Si no estamos en visualizador_3d.html, no hace nada

    const params = new URLSearchParams(window.location.search);
    // Si entran directo sin ?id=, carga por defecto el primero que tenga modelo 3D
    const idProducto = params.get("id") || Object.keys(MODELOS_3D)[0];

    const catalogo = getCatalogo();
    const producto = catalogo.find(p => p.id === idProducto) || catalogo[0];
    if (!producto) return;

    // 1. Cargar el modelo 3D si existe para este producto
    const rutaModelo = MODELOS_3D[producto.id];
    const avisoSin3d = document.getElementById("aviso-sin-3d");

    if (rutaModelo) {
        visor.setAttribute("src", rutaModelo);
        visor.setAttribute("alt", `Modelo 3D de ${producto.nombre}`);
        visor.style.display = "block";
        if (avisoSin3d) avisoSin3d.style.display = "none";
    } else {
        visor.style.display = "none";
        if (avisoSin3d) {
            avisoSin3d.textContent = `El modelo 3D para "${producto.nombre}" aún no está disponible.`;
            avisoSin3d.style.display = "flex";
        }
    }

    // 2. Actualizar título, descripción y botón de volver
    const tituloDesc = document.getElementById("viewer-product-title");
    const textoDesc = document.getElementById("viewer-product-desc");
    const btnBack = document.getElementById("viewer-back-btn");

    if (tituloDesc) tituloDesc.textContent = producto.nombre;
    if (textoDesc) textoDesc.textContent = `${producto.descripcion} | Materiales: ${producto.materiales}`;
    if (btnBack) btnBack.href = `producto.html?id=${producto.id}`;

    // 3. Configurar el botón "Ver dimensiones"
    const btnDim = document.getElementById("btn-ver-dimensiones");
    const panelDim = document.getElementById("panel-dimensiones");
    const textoDim = document.getElementById("texto-dimensiones");

    if (textoDim) textoDim.textContent = producto.dimensiones;

    if (btnDim && panelDim) {
        btnDim.addEventListener("click", () => {
            const visible = panelDim.style.display === "block";
            panelDim.style.display = visible ? "none" : "block";
            btnDim.textContent = visible ? "Ver dimensiones" : "Ocultar dimensiones";
        });
    }
}

// Ejecutar todas las funciones al cargar la página
document.addEventListener("DOMContentLoaded", () => {
    renderCart();
    cargarDetalleProducto();
    cargarCategoria();
    initDropdownCategorias();
    renderInventario("todas");
    renderPanelControl("todas");
    renderUltimaPublicacion();
    renderGestionTabla("todas");
    initGestionProductos();
    cargarVisualizador3D();
});