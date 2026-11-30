// =====================================================================
// AMOBLARTE - script.js (versión con servidor)
// El catálogo vive en la base de datos y se pide a la API (/api/productos).
// El carrito sigue en localStorage porque es del navegador de cada cliente.
// =====================================================================

// ---------- Utilidades ----------

// Evita que un texto con código (<script>...) se ejecute al mostrarlo en la página
function escapeHTML(texto) {
    return String(texto ?? "").replace(/[&<>"']/g, c => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[c]));
}

function formatCurrency(amount) {
    return "$ " + Number(amount).toLocaleString("es-CO");
}

// ---------- Comunicación con la API ----------

async function api(url, opciones = {}) {
    const respuesta = await fetch(url, {
        headers: { "Content-Type": "application/json" },
        ...opciones
    });
    const datos = await respuesta.json().catch(() => ({}));
    if (!respuesta.ok) {
        throw new Error(datos.error || "Error en el servidor");
    }
    return datos;
}

// Copia en memoria del catálogo (se llena una vez al abrir cada página)
let CATALOGO = [];

async function cargarCatalogo() {
    CATALOGO = await api("/api/productos");
    return CATALOGO;
}

function getCatalogo() {
    return CATALOGO;
}

// ---------- Configuración de categorías ----------

const NOMBRES_CATEGORIA = {
    todas: "Todas",
    sala: "Sala",
    dormitorio: "Dormitorio",
    comedor: "Cocina y Comedor",
    estudio: "Oficina y Estudio"
};

const CONFIG_CATEGORIAS = {
    dormitorio: { volverUrl: "dormitorio.html", volverTexto: "Volver a Dormitorio" },
    sala: { volverUrl: "sala.html", volverTexto: "Volver a Sala" },
    comedor: { volverUrl: "cocina.html", volverTexto: "Volver a Cocina y Comedor" },
    estudio: { volverUrl: "oficina.html", volverTexto: "Volver a Oficina y Estudio" }
};

let categoriaAdminActual = "todas";

// =====================================================================
// CARRITO (localStorage)
// =====================================================================

function getCart() {
    try {
        const cart = JSON.parse(localStorage.getItem("amoblarte_cart")) || [];
        // Descarta productos guardados con el formato viejo (sin productoId)
        return cart.filter(item => item.productoId);
    } catch (error) {
        return [];
    }
}

function saveCart(cart) {
    localStorage.setItem("amoblarte_cart", JSON.stringify(cart));
}

function addProductToCart(producto) {
    const cart = getCart();
    const existing = cart.find(item => item.productoId === producto.id);

    if (existing) {
        existing.cantidad += 1;
    } else {
        cart.push({
            productoId: producto.id,
            nombre: producto.nombre,
            precio: producto.precio,
            cantidad: 1,
            imagen: producto.imagen
        });
    }

    saveCart(cart);
}

function removeFromCart(index) {
    const cart = getCart();
    cart.splice(index, 1);
    saveCart(cart);
    renderCart();
}

function renderCart() {
    const tableBody = document.querySelector("#cart-table-body");
    const totalElement = document.querySelector("#cart-total-price");
    if (!tableBody || !totalElement) return;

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
                    <span class="cart-prod-name">${escapeHTML(item.nombre)}</span>
                    <div class="cart-prod-img-box">
                        <img src="${escapeHTML(item.imagen)}" alt="${escapeHTML(item.nombre)}" />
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

// =====================================================================
// CATÁLOGO Y DETALLE DE PRODUCTO (cliente)
// =====================================================================

function cargarDetalleProducto() {
    const nombreEl = document.getElementById("prod-nombre");
    if (!nombreEl) return; // No estamos en producto.html

    const productoId = new URLSearchParams(window.location.search).get("id");
    const producto = getCatalogo().find(item => item.id === productoId);

    if (!producto) {
        nombreEl.textContent = "Producto no encontrado";
        return;
    }

    document.title = `${producto.nombre} - Amoblarte`;

    const destino = CONFIG_CATEGORIAS[producto.categoria];
    const btnVolver = document.getElementById("btn-volver");
    if (btnVolver && destino) {
        btnVolver.href = destino.volverUrl;
        btnVolver.title = destino.volverTexto;
    }

    nombreEl.textContent = producto.nombre;
    document.getElementById("prod-imagen").src = producto.imagen;
    document.getElementById("prod-imagen").alt = producto.nombre;
    document.getElementById("prod-dimensiones").textContent = producto.dimensiones;
    document.getElementById("prod-materiales").textContent = producto.materiales;
    document.getElementById("prod-descripcion").textContent = producto.descripcion;
    document.getElementById("prod-precio").textContent = formatCurrency(producto.precio);

    document.getElementById("btn-vista-3d").href = `visualizador3d.html?id=${encodeURIComponent(producto.id)}`;

    document.getElementById("btn-agregar-carrito").addEventListener("click", () => {
        addProductToCart(producto);
    });
}

function cargarCategoria() {
    const grid = document.getElementById("catalogo-grid");
    if (!grid) return; // No estamos en una página de categoría

    const categoria = grid.dataset.categoria;
    const productosFiltrados = getCatalogo().filter(item => item.categoria === categoria);

    if (productosFiltrados.length === 0) {
        grid.innerHTML = `<p style="grid-column: 1 / -1; color:#666;">No hay productos en esta categoría.</p>`;
        return;
    }

    grid.innerHTML = productosFiltrados.map(producto => `
        <a href="producto.html?id=${encodeURIComponent(producto.id)}" class="product-card">
            <div class="product-image-wrapper">
                <img src="${escapeHTML(producto.imagen)}" alt="${escapeHTML(producto.nombre)}" />
            </div>
            <div class="product-info">
                <h3>${escapeHTML(producto.nombre)}</h3>
                <p class="product-price">${formatCurrency(producto.precio)}</p>
            </div>
        </a>
    `).join("");
}

// =====================================================================
// INVENTARIO Y PRECIOS (inventario_precios.html)
// =====================================================================

function filtrarPorCategoria(categoria) {
    const catalogo = getCatalogo();
    return categoria === "todas" ? catalogo : catalogo.filter(p => p.categoria === categoria);
}

function actualizarEtiquetaCategoria(categoria) {
    const labelCat = document.getElementById("current-category-label");
    if (labelCat) labelCat.textContent = `Categoría Actual: ${NOMBRES_CATEGORIA[categoria]}`;
}

function renderInventario(categoria = categoriaAdminActual) {
    const tbody = document.getElementById("inventory-table-body");
    if (!tbody) return;

    categoriaAdminActual = categoria;
    actualizarEtiquetaCategoria(categoria);

    tbody.innerHTML = filtrarPorCategoria(categoria).map(prod => `
        <tr>
            <td>${escapeHTML(prod.nombre)}</td>
            <td id="stock-val-${escapeHTML(prod.id)}">${prod.stock}</td>
            <td>
                <div class="adjust-btn-group">
                    <button type="button" class="btn-plus" onclick="ajustarStock('${escapeHTML(prod.id)}', 1)">+</button>
                    <button type="button" class="btn-minus" onclick="ajustarStock('${escapeHTML(prod.id)}', -1)">-</button>
                </div>
            </td>
            <td>
                <div class="price-cell-wrapper">
                    <input type="number" id="price-input-${escapeHTML(prod.id)}" class="price-input" value="${prod.precio}" min="0" step="1000" />
                    <button type="button" id="save-btn-${escapeHTML(prod.id)}" class="btn-save-row" title="Guardar precio" onclick="guardarPrecio('${escapeHTML(prod.id)}')">💾</button>
                </div>
            </td>
        </tr>
    `).join("");
}

async function ajustarStock(id, cambio) {
    const prod = getCatalogo().find(p => p.id === id);
    if (!prod) return;

    const nuevoStock = Math.max(0, prod.stock + cambio);

    try {
        const actualizado = await api(`/api/productos/${encodeURIComponent(id)}`, {
            method: "PUT",
            body: JSON.stringify({ stock: nuevoStock })
        });
        prod.stock = actualizado.stock;

        const celdaStock = document.getElementById(`stock-val-${id}`);
        if (celdaStock) celdaStock.textContent = prod.stock;
    } catch (error) {
        alert("No se pudo actualizar el stock: " + error.message);
    }
}

async function guardarPrecio(id) {
    const input = document.getElementById(`price-input-${id}`);
    const btn = document.getElementById(`save-btn-${id}`);
    const nuevoPrecio = parseInt(input.value, 10);

    if (isNaN(nuevoPrecio) || nuevoPrecio < 0) {
        alert("Ingresa un precio válido.");
        return;
    }

    const prod = getCatalogo().find(p => p.id === id);
    if (!prod) return;

    try {
        const actualizado = await api(`/api/productos/${encodeURIComponent(id)}`, {
            method: "PUT",
            body: JSON.stringify({ precio: nuevoPrecio })
        });
        prod.precio = actualizado.precio;

        if (btn) {
            btn.textContent = "✅";
            setTimeout(() => { btn.textContent = "💾"; }, 1200);
        }
    } catch (error) {
        alert("No se pudo guardar el precio: " + error.message);
    }
}

// =====================================================================
// PANEL DE CONTROL (panel_control.html)
// =====================================================================

function renderPanelControl(categoria = categoriaAdminActual) {
    const tbody = document.getElementById("admin-table-body");
    if (!tbody) return;

    categoriaAdminActual = categoria;
    actualizarEtiquetaCategoria(categoria);

    tbody.innerHTML = filtrarPorCategoria(categoria).map(prod => `
        <tr>
            <td>${escapeHTML(prod.nombre)}</td>
            <td>${prod.vendidos}</td>
            <td>${prod.vendidos + prod.stock}</td>
            <td>${prod.stock}</td>
        </tr>
    `).join("");
}

// =====================================================================
// GESTIÓN DE PRODUCTOS (gestion_productos.html)
// =====================================================================

let productoSeleccionadoId = null;
let nuevaImagenBase64 = "";
let editarImagenBase64 = "";

function renderUltimaPublicacion() {
    const imgEl = document.getElementById("last-pub-img");
    if (!imgEl) return;

    const catalogo = getCatalogo();
    if (catalogo.length === 0) return;

    const ultimo = catalogo[catalogo.length - 1];
    imgEl.src = ultimo.imagen;
    imgEl.alt = ultimo.nombre;
    document.getElementById("last-pub-title").innerHTML = `${escapeHTML(ultimo.nombre)}<br>${formatCurrency(ultimo.precio)}`;
    document.getElementById("last-pub-fecha").textContent = ultimo.fechaPublicacion || "Catálogo inicial";
    document.getElementById("last-pub-autor").textContent = ultimo.autor || "Administrador";
    document.getElementById("last-pub-proveedor").textContent = ultimo.proveedor || "Amoblarte";
}

function renderGestionTabla(categoria = categoriaAdminActual) {
    const tbody = document.getElementById("edit-products-tbody");
    if (!tbody) return;

    categoriaAdminActual = categoria;
    actualizarEtiquetaCategoria(categoria);

    const filtrados = filtrarPorCategoria(categoria);

    tbody.innerHTML = filtrados.map(prod => `
        <tr class="edit-row ${prod.id === productoSeleccionadoId ? "selected-row" : ""}" onclick="seleccionarProductoEditar('${escapeHTML(prod.id)}')">
            <td>${escapeHTML(prod.nombre)}</td>
            <td>${escapeHTML(NOMBRES_CATEGORIA[prod.categoria] || prod.categoria)}</td>
            <td>${escapeHTML(prod.id)}</td>
            <td>${prod.stock}</td>
        </tr>
    `).join("");

    // Si el producto seleccionado ya no está en la lista, elige el primero
    const sigueVisible = filtrados.some(p => p.id === productoSeleccionadoId);
    if (!sigueVisible && filtrados.length > 0) {
        seleccionarProductoEditar(filtrados[0].id);
    }
}

function seleccionarProductoEditar(id) {
    const prod = getCatalogo().find(p => p.id === id);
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

    document.querySelectorAll("#edit-products-tbody tr").forEach(tr => {
        const esActiva = tr.children[2] && tr.children[2].textContent === id;
        tr.classList.toggle("selected-row", esActiva);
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

function initGestionProductos() {
    const btnAgregar = document.getElementById("btn-add-product");
    if (!btnAgregar) return; // No estamos en gestion_productos.html

    const uploadBox = document.getElementById("add-upload-box");
    const fileInputAdd = document.getElementById("add-img-file");
    const urlInputAdd = document.getElementById("add-img-url");

    // Imagen desde archivo local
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

    // Imagen desde URL
    urlInputAdd.addEventListener("input", () => {
        const url = urlInputAdd.value.trim();
        if (url) {
            nuevaImagenBase64 = url;
            uploadBox.innerHTML = `<img src="${escapeHTML(url)}" alt="Vista previa" style="width:100%; height:100%; object-fit:cover; border-radius:15px;" />`;
        } else {
            nuevaImagenBase64 = "";
            uploadBox.textContent = "+";
        }
    });

    // ----- AGREGAR producto nuevo -----
    btnAgregar.addEventListener("click", async () => {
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
        const idGenerado = nombre.toLowerCase()
            .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
            .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")
            + "-" + Date.now().toString().slice(-3);

        const nuevoProducto = {
            id: idGenerado,
            nombre,
            categoria,
            precio,
            dimensiones,
            materiales,
            descripcion,
            imagen: imagenFinal,
            stock: Math.max(0, cantidad)
        };

        try {
            await api("/api/productos", { method: "POST", body: JSON.stringify(nuevoProducto) });
            await cargarCatalogo();

            limpiarFormularioAgregar();
            productoSeleccionadoId = nuevoProducto.id;
            renderUltimaPublicacion();
            renderGestionTabla(categoriaAdminActual);
            seleccionarProductoEditar(nuevoProducto.id);
            alert(`"${nombre}" fue agregado al catálogo.`);
        } catch (error) {
            alert("No se pudo agregar el producto: " + error.message);
        }
    });

    document.getElementById("btn-clear-form").addEventListener("click", limpiarFormularioAgregar);

    // ----- Cambiar imagen en la previsualización -----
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

    // ----- CAMBIAR (guardar edición) -----
    document.getElementById("btn-update-product").addEventListener("click", async () => {
        if (!productoSeleccionadoId) {
            alert("Selecciona primero un producto de la tabla.");
            return;
        }

        const prod = getCatalogo().find(p => p.id === productoSeleccionadoId);
        if (!prod) return;

        const cambios = {
            nombre: document.getElementById("edit-nombre").value.trim() || prod.nombre,
            categoria: document.getElementById("edit-categoria").value,
            dimensiones: document.getElementById("edit-dimensiones").value.trim(),
            materiales: document.getElementById("edit-materiales").value.trim(),
            descripcion: document.getElementById("edit-descripcion").value.trim(),
            precio: parseInt(document.getElementById("edit-precio").value, 10) || 0,
            stock: Math.max(0, parseInt(document.getElementById("edit-cantidad").value, 10) || 0),
            imagen: editarImagenBase64 || prod.imagen
        };

        try {
            await api(`/api/productos/${encodeURIComponent(productoSeleccionadoId)}`, {
                method: "PUT",
                body: JSON.stringify(cambios)
            });
            await cargarCatalogo();

            renderUltimaPublicacion();
            renderGestionTabla(categoriaAdminActual);
            alert(`Cambios guardados en "${cambios.nombre}".`);
        } catch (error) {
            alert("No se pudieron guardar los cambios: " + error.message);
        }
    });

    // ----- BORRAR producto -----
    document.getElementById("btn-delete-product").addEventListener("click", async () => {
        if (!productoSeleccionadoId) return;

        const prod = getCatalogo().find(p => p.id === productoSeleccionadoId);
        if (!prod) return;

        if (!confirm(`¿Seguro que deseas eliminar "${prod.nombre}" del catálogo?`)) return;

        try {
            await api(`/api/productos/${encodeURIComponent(productoSeleccionadoId)}`, { method: "DELETE" });
            await cargarCatalogo();

            productoSeleccionadoId = null;
            renderUltimaPublicacion();
            renderGestionTabla(categoriaAdminActual);
        } catch (error) {
            alert("No se pudo eliminar el producto: " + error.message);
        }
    });
}

// =====================================================================
// SELECTOR DESPLEGABLE DE CATEGORÍAS (paneles de administración)
// =====================================================================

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

// =====================================================================
// VISUALIZADOR 3D (visualizador3d.html)
// =====================================================================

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
    if (!visor) return; // No estamos en visualizador3d.html

    const params = new URLSearchParams(window.location.search);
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

    // 2. Título, descripción y botón de volver
    const tituloDesc = document.getElementById("viewer-product-title");
    const textoDesc = document.getElementById("viewer-product-desc");
    const btnBack = document.getElementById("viewer-back-btn");

    if (tituloDesc) tituloDesc.textContent = producto.nombre;
    if (textoDesc) textoDesc.textContent = `${producto.descripcion} | Materiales: ${producto.materiales}`;
    if (btnBack) btnBack.href = `producto.html?id=${encodeURIComponent(producto.id)}`;

    // 3. Botón "Ver dimensiones"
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

// =====================================================================
// ARRANQUE (un solo bloque para toda la página)
// =====================================================================

document.addEventListener("DOMContentLoaded", async () => {
    // El carrito no depende del servidor
    renderCart();

    try {
        await cargarCatalogo();
    } catch (error) {
        console.error("No se pudo cargar el catálogo:", error);
        const grid = document.getElementById("catalogo-grid");
        if (grid) {
            grid.innerHTML = `<p style="grid-column: 1 / -1; color:#A00000;">No se pudo conectar con el servidor. Verifica que esté encendido.</p>`;
        }
        return;
    }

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
