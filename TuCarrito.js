// ---- FUNCIONES DE CARRITO ----

// Cargar carrito desde localStorage o inicializar vacío
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

// Guardar carrito en localStorage
function guardarCarrito() {
  localStorage.setItem("carrito", JSON.stringify(carrito));
  actualizarContador();
}

// Actualizar el número del carrito en el header
function actualizarContador() {
  const contador = document.getElementById("carrito-container");
  if (contador) contador.textContent = carrito.length;
}

// Agregar producto al carrito
function agregarAlCarrito(nombre, precio, imagen) {
  const producto = { nombre, precio, imagen };
  carrito.push(producto);
  guardarCarrito();
  alert(`${nombre} añadido al carrito ✅`);
}

// Mostrar carrito en TuCarrito.html
function mostrarCarrito() {
  const lista = document.getElementById("lista-carrito");
  const totalPrecio = document.getElementById("total-precio");

  if (!lista || !totalPrecio) return;

  lista.innerHTML = "";

  if (carrito.length === 0) {
    lista.innerHTML = "<p>Tu carrito está vacío 🛒</p>";
    totalPrecio.textContent = "$0 COP";
    return;
  }

  let total = 0;

  carrito.forEach((producto, index) => {
    total += producto.precio;

    const item = document.createElement("div");
    item.classList.add("item-carrito");
    item.innerHTML = `
      <img src="${producto.imagen}" alt="${producto.nombre}" width="60">
      <span>${producto.nombre}</span>
      <span>$${producto.precio.toLocaleString("es-CO")} COP</span>
      <button onclick="eliminarDelCarrito(${index})">❌</button>
    `;
    lista.appendChild(item);
  });

  totalPrecio.textContent = `$${total.toLocaleString("es-CO")} COP`;
}

// Eliminar producto del carrito
function eliminarDelCarrito(index) {
  carrito.splice(index, 1);
  guardarCarrito();
  mostrarCarrito();
}

// Vaciar carrito completo
document.addEventListener("DOMContentLoaded", () => {
  const btnVaciar = document.getElementById("vaciar-carrito");
  if (btnVaciar) {
    btnVaciar.addEventListener("click", () => {
      carrito = [];
      guardarCarrito();
      mostrarCarrito();
    });
  }

  // Mostrar carrito al cargar página
  mostrarCarrito();
  actualizarContador();
});
