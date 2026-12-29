// Carrito único para todas las páginas.
(() => {
    const STORAGE_KEY = "elTazonCarrito";
    const WHATSAPP = "5493513547373";
    let carrito = cargar();

    const $ = selector => document.querySelector(selector);

    function cargar() {
        try {
            const data = JSON.parse(localStorage.getItem(STORAGE_KEY));
            return Array.isArray(data) ? data : [];
        } catch {
            return [];
        }
    }

    function guardar() {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(carrito));
    }

    function precio(valor) {
        return "$" + Number(valor).toLocaleString("es-AR");
    }

    function actualizar() {
        const lista = $("#listaCarrito");
        const total = $("#total");
        const contador = $("#cantidadProductos");
        const vacio = $("#carritoVacio");
        if (!lista || !total || !contador) return;

        lista.innerHTML = "";
        let suma = 0;
        let cantidad = 0;

        carrito.forEach((producto, index) => {
            const subtotal = producto.precio * producto.cantidad;
            suma += subtotal;
            cantidad += producto.cantidad;

            const item = document.createElement("article");
            item.className = "carrito-item";
            item.innerHTML = `
                <h4>${escapeHTML(producto.nombre)}</h4>
                <div class="carrito-item-price">${precio(producto.precio)} c/u · Subtotal: ${precio(subtotal)}</div>
                <div class="quantity-controls">
                    <button type="button" data-action="restar" data-index="${index}">−</button>
                    <strong>${producto.cantidad}</strong>
                    <button type="button" data-action="sumar" data-index="${index}">+</button>
                </div>
            `;
            lista.appendChild(item);
        });

        total.textContent = precio(suma);
        contador.textContent = cantidad;
        if (vacio) vacio.hidden = carrito.length > 0;
    }

    function agregarProducto(nombre, precioProducto) {
        const existente = carrito.find(p => p.nombre === nombre);
        if (existente) existente.cantidad++;
        else carrito.push({ nombre, precio: Number(precioProducto), cantidad: 1 });

        guardar();
        actualizar();
        abrir();
    }

    function sumar(index) {
        if (!carrito[index]) return;
        carrito[index].cantidad++;
        guardar();
        actualizar();
    }

    function restar(index) {
        if (!carrito[index]) return;
        carrito[index].cantidad--;
        if (carrito[index].cantidad <= 0) carrito.splice(index, 1);
        guardar();
        actualizar();
    }

    function abrir() {
        $("#carrito")?.classList.add("activo");
        document.body.classList.add("carrito-abierto");
    }

    function cerrar() {
        $("#carrito")?.classList.remove("activo");
        document.body.classList.remove("carrito-abierto");
    }

    function enviarWhatsApp() {
        if (!carrito.length) {
            alert("Tu carrito está vacío.");
            return;
        }

        let total = 0;
        const lineas = carrito.map(p => {
            const subtotal = p.precio * p.cantidad;
            total += subtotal;
            return `• ${p.nombre} x${p.cantidad} = ${precio(subtotal)}`;
        });

        const mensaje = ["Hola 👋 Quiero realizar el siguiente pedido:", "", ...lineas, "", `Total: ${precio(total)}`].join("\n");
        window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensaje)}`, "_blank", "noopener,noreferrer");
    }

    function escapeHTML(texto) {
        return String(texto).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#039;");
    }

    window.agregarProducto = agregarProducto;

    document.addEventListener("DOMContentLoaded", () => {
        $("#abrirCarrito")?.addEventListener("click", abrir);
        $("#cerrarCarrito")?.addEventListener("click", cerrar);
        $("#enviarWhatsapp")?.addEventListener("click", enviarWhatsApp);

        $("#listaCarrito")?.addEventListener("click", event => {
            const boton = event.target.closest("button[data-action]");
            if (!boton) return;
            const index = Number(boton.dataset.index);
            boton.dataset.action === "sumar" ? sumar(index) : restar(index);
        });

        actualizar();
    });
})();
function agregarCafeConInfusion(tamano, precio, selectId) {
    const select = document.getElementById(selectId);
    const infusionSeleccionada = select.value;
    
    // Nombre detallado para el carrito y el mensaje de WhatsApp
    const nombreProducto = `${infusionSeleccionada} (${tamano})`;
    
    // Llama a la función principal para agregar al carrito
    agregarProducto(nombreProducto, precio);
}

// Para productos con variantes que cambian de precio (Ej: Ciabatta, Croissant)
function agregarProductoDinamico(nombreBase, selectId) {
    const select = document.getElementById(selectId);
    const [variante, precio] = select.value.split('|');
    
    const nombreCompleto = `${nombreBase} (${variante})`;
    agregarProducto(nombreCompleto, parseInt(precio));
}

// Para las Tostadas (mismo precio, distinto tipo de pan)
function agregarTostada(selectId, precio) {
    const select = document.getElementById(selectId);
    const tipoPan = select.value;
    
    const nombreCompleto = `Tostadas (${tipoPan})`;
    agregarProducto(nombreCompleto, precio);
}

// Agrega Empanadas calculando según cantidad y gusto
function agregarEmpanadas(selectGustoId, selectCantId) {
    const gusto = document.getElementById(selectGustoId).value;
    const selectCant = document.getElementById(selectCantId);
    const [cantTexto, precio] = selectCant.value.split('|');

    const nombreCompleto = `Empanadas ${gusto} (${cantTexto})`;
    agregarProducto(nombreCompleto, parseInt(precio));
}

// Agrega Tarta con el gusto elegido
function agregarTarta(selectGustoId, precio) {
    const gusto = document.getElementById(selectGustoId).value;
    const nombreCompleto = `Tarta de ${gusto}`;
    agregarProducto(nombreCompleto, precio);
}

// Agrega Promo 2 Empanadas + Gaseosa
function agregarPromoEmpanadas(selectGustoId, precio) {
    const gustos = document.getElementById(selectGustoId).value;
    const nombreCompleto = `Promo 2 Empanadas (${gustos}) + Gaseosa`;
    agregarProducto(nombreCompleto, precio);
}

// Agrega Promo Tarta + Ensalada + Gaseosa
function agregarPromoTarta(selectGustoId, precio) {
    const gustoTarta = document.getElementById(selectGustoId).value;
    const nombreCompleto = `Promo Tarta de ${gustoTarta} + Ensalada + Gaseosa`;
    agregarProducto(nombreCompleto, precio);
}