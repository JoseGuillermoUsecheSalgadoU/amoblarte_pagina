// Array de productos de ejemplo (se inicializa con algunos datos por defecto si está vacío)
const DEFAULT_PRODUCTS = [
    {
        id: "base-madera",
        nombre: "Base moderna de madera",
        precio: 250000,
        cantidad: 1,
        imagen: "imagen_muebles_02.png"
    },
    {
        id: "mesita-noche",
        nombre: "Mesita de noche",
        precio: 120000,
        cantidad: 1,
        imagen: "imagen_muebles_02.png"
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
document.addEventListener("DOMContentLoaded", renderCart);