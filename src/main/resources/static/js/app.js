const API_URL = "/api/productos";

const formulario = document.getElementById("productoForm");
const tabla = document.getElementById("tablaProductos");
const mensaje = document.getElementById("mensaje");
const cancelarBtn = document.getElementById("cancelarBtn");

// Consulta el inventario al cargar la página.
document.addEventListener("DOMContentLoaded", cargarProductos);

formulario.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    const id = document.getElementById("productoId").value;
    const producto = {
        nombre: document.getElementById("nombre").value.trim(),
        categoria: document.getElementById("categoria").value,
        precio: Number(document.getElementById("precio").value),
        stock: Number(document.getElementById("stock").value),
        descripcion: document.getElementById("descripcion").value.trim()
    };

    // Validación sencilla en el navegador antes de enviar al servidor.
    if (!producto.nombre || !producto.categoria ||
        producto.precio <= 0 || producto.stock < 0) {
        mostrarMensaje("Revise los campos obligatorios.", true);
        return;
    }

    try {
        const respuesta = await fetch(id ? `${API_URL}/${id}` : API_URL, {
            method: id ? "PUT" : "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(producto)
        });

        if (!respuesta.ok) {
            throw new Error("No fue posible guardar. Verifique los datos.");
        }

        mostrarMensaje(id ? "Producto actualizado correctamente." :
            "Producto registrado correctamente.");
        limpiarFormulario();
        await cargarProductos();
    } catch (error) {
        mostrarMensaje(error.message, true);
    }
});

cancelarBtn.addEventListener("click", limpiarFormulario);

async function cargarProductos() {
    try {
        const respuesta = await fetch(API_URL);
        if (!respuesta.ok) throw new Error("No se pudo consultar el inventario.");

        const productos = await respuesta.json();
        document.getElementById("contador").textContent =
            `${productos.length} producto(s)`;

        if (productos.length === 0) {
            tabla.innerHTML = '<tr><td colspan="5" class="vacio">No hay productos registrados.</td></tr>';
            return;
        }

        tabla.innerHTML = productos.map((producto) => `
            <tr>
                <td><strong>${escaparHTML(producto.nombre)}</strong></td>
                <td>${escaparHTML(producto.categoria)}</td>
                <td>${formatearPrecio(producto.precio)}</td>
                <td class="${producto.stock <= 5 ? "stock-bajo" : ""}">${producto.stock}</td>
                <td>
                    <button class="accion-tabla editar" onclick="editarProducto(${producto.id})">Editar</button>
                    <button class="accion-tabla eliminar" onclick="eliminarProducto(${producto.id})">Eliminar</button>
                </td>
            </tr>
        `).join("");
    } catch (error) {
        tabla.innerHTML = `<tr><td colspan="5" class="vacio">${escaparHTML(error.message)}</td></tr>`;
    }
}

async function editarProducto(id) {
    try {
        const respuesta = await fetch(`${API_URL}/${id}`);
        if (!respuesta.ok) throw new Error("No se encontró el producto.");
        const producto = await respuesta.json();

        document.getElementById("productoId").value = producto.id;
        document.getElementById("nombre").value = producto.nombre;
        document.getElementById("categoria").value = producto.categoria;
        document.getElementById("precio").value = producto.precio;
        document.getElementById("stock").value = producto.stock;
        document.getElementById("descripcion").value = producto.descripcion || "";
        document.getElementById("tituloFormulario").textContent = "Editar producto";
        document.getElementById("guardarBtn").textContent = "Actualizar producto";
        cancelarBtn.classList.remove("oculto");
        window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (error) {
        mostrarMensaje(error.message, true);
    }
}

async function eliminarProducto(id) {
    if (!confirm("¿Está seguro de eliminar este producto?")) return;

    try {
        const respuesta = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
        if (!respuesta.ok) throw new Error("No fue posible eliminar el producto.");
        mostrarMensaje("Producto eliminado correctamente.");
        await cargarProductos();
    } catch (error) {
        mostrarMensaje(error.message, true);
    }
}

function limpiarFormulario() {
    formulario.reset();
    document.getElementById("productoId").value = "";
    document.getElementById("tituloFormulario").textContent = "Registrar producto";
    document.getElementById("guardarBtn").textContent = "Guardar producto";
    cancelarBtn.classList.add("oculto");
}

function mostrarMensaje(texto, esError = false) {
    mensaje.textContent = texto;
    mensaje.classList.toggle("error", esError);
}

function formatearPrecio(valor) {
    return new Intl.NumberFormat("es-CO", {
        style: "currency", currency: "COP", maximumFractionDigits: 0
    }).format(valor);
}

// Evita interpretar como HTML los textos que vienen de la base de datos.
function escaparHTML(valor) {
    return String(valor ?? "").replace(/[&<>"']/g, caracter => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
    })[caracter]);
}
