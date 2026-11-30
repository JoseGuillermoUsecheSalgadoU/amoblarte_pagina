// Pasarela de pago simulada.
// Requiere script.js cargado antes (getCart, saveCart, formatCurrency, api, escapeHTML).
// El pedido se envía al servidor (POST /api/pedidos), que valida el stock,
// calcula el total con los precios de la base de datos y descuenta el inventario.

document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("pay-form");
    if (!form) return;

    const cart = getCart();
    const layout = document.getElementById("pay-layout");
    const empty = document.getElementById("pay-empty");

    if (cart.length === 0) {
        layout.hidden = true;
        empty.hidden = false;
        return;
    }

    // ---------- Resumen del pedido ----------
    let total = 0;
    document.getElementById("pay-summary").innerHTML = cart.map(item => {
        const sub = item.precio * item.cantidad;
        total += sub;
        return `<li><span>${escapeHTML(item.nombre)} x${item.cantidad}</span><span>${formatCurrency(sub)}</span></li>`;
    }).join("");
    document.getElementById("pay-total-price").textContent = formatCurrency(total);

    // ---------- Formato automático ----------
    const numeroInput = document.getElementById("tarjeta-numero");
    numeroInput.addEventListener("input", () => {
        const digitos = numeroInput.value.replace(/\D/g, "").slice(0, 16);
        numeroInput.value = digitos.replace(/(.{4})/g, "$1 ").trim();
    });

    const venceInput = document.getElementById("tarjeta-vence");
    venceInput.addEventListener("input", () => {
        let d = venceInput.value.replace(/\D/g, "").slice(0, 4);
        if (d.length >= 3) d = d.slice(0, 2) + "/" + d.slice(2);
        venceInput.value = d;
    });

    ["tarjeta-cvv", "envio-telefono"].forEach(id => {
        const el = document.getElementById(id);
        el.addEventListener("input", () => { el.value = el.value.replace(/\D/g, ""); });
    });

    // ---------- Validaciones ----------
    function setError(id, mensaje) {
        const input = document.getElementById(id);
        document.getElementById("err-" + id).textContent = mensaje;
        input.setAttribute("aria-invalid", mensaje ? "true" : "false");
        return !mensaje;
    }

    function validar() {
        const v = id => document.getElementById(id).value.trim();
        const resultados = [];

        resultados.push(setError("envio-nombre", v("envio-nombre").length < 3 ? "Escribe tu nombre completo." : ""));
        resultados.push(setError("envio-email", /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v("envio-email")) ? "" : "Escribe un correo válido, por ejemplo nombre@correo.com."));
        resultados.push(setError("envio-telefono", v("envio-telefono").length < 7 ? "Escribe un teléfono de al menos 7 dígitos." : ""));
        resultados.push(setError("envio-ciudad", v("envio-ciudad") ? "" : "Escribe tu ciudad."));
        resultados.push(setError("envio-direccion", v("envio-direccion").length < 5 ? "Escribe tu dirección completa." : ""));

        const numero = v("tarjeta-numero").replace(/\s/g, "");
        resultados.push(setError("tarjeta-numero", numero.length === 16 ? "" : "El número debe tener 16 dígitos."));
        resultados.push(setError("tarjeta-titular", v("tarjeta-titular").length < 3 ? "Escribe el nombre que aparece en la tarjeta." : ""));

        // Vencimiento MM/AA y que no esté vencida
        let msgVence = "";
        const m = v("tarjeta-vence").match(/^(\d{2})\/(\d{2})$/);
        if (!m) {
            msgVence = "Usa el formato MM/AA.";
        } else {
            const mes = parseInt(m[1], 10);
            const anio = 2000 + parseInt(m[2], 10);
            const hoy = new Date();
            if (mes < 1 || mes > 12) msgVence = "El mes debe estar entre 01 y 12.";
            else if (anio < hoy.getFullYear() || (anio === hoy.getFullYear() && mes < hoy.getMonth() + 1)) msgVence = "La tarjeta está vencida.";
        }
        resultados.push(setError("tarjeta-vence", msgVence));

        resultados.push(setError("tarjeta-cvv", /^\d{3,4}$/.test(v("tarjeta-cvv")) ? "" : "El CVV debe tener 3 o 4 dígitos."));

        return resultados.every(Boolean);
    }

    // ---------- Enviar pago ----------
    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        if (!validar()) {
            const primerError = form.querySelector('[aria-invalid="true"]');
            if (primerError) primerError.focus();
            return;
        }

        const boton = form.querySelector(".btn-pay");
        boton.disabled = true;
        boton.textContent = "Procesando...";

        try {
            // Solo se envía qué se compra y cuántas unidades.
            // Los datos de la tarjeta NO se envían ni se guardan en ningún lado.
            const pedido = await api("/api/pedidos", {
                method: "POST",
                body: JSON.stringify({
                    cliente: document.getElementById("envio-nombre").value.trim(),
                    items: cart.map(item => ({ productoId: item.productoId, cantidad: item.cantidad }))
                })
            });

            saveCart([]);

            layout.hidden = true;
            document.getElementById("order-number").textContent = pedido.numero;
            document.getElementById("order-total-text").textContent = "Total pagado: " + formatCurrency(pedido.total);
            const ok = document.getElementById("pay-success");
            ok.hidden = false;
            ok.focus();
        } catch (error) {
            alert("No se pudo completar el pago: " + error.message);
            boton.disabled = false;
            boton.textContent = "Pagar ahora";
        }
    });
});
