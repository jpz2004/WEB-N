// ================================
// MANEJO DEL CARRITO DE COMPRAS
// ================================

// Obtener carrito desde localStorage o crear vacío
function obtenerCarrito() {
  return JSON.parse(localStorage.getItem("carrito")) || [];
}

// Guardar carrito en localStorage
function guardarCarrito(carrito) {
  localStorage.setItem("carrito", JSON.stringify(carrito));
}

// Agregar producto al carrito
function agregarAlCarrito(nombre, precio, imagen) {
  let carrito = obtenerCarrito();

  // Verificamos si ya existe el producto en el carrito
  let productoExistente = carrito.find(item => item.nombre === nombre);

  if (productoExistente) {
    productoExistente.cantidad++;
  } else {
    carrito.push({ nombre, precio, imagen, cantidad: 1 });
  }

  guardarCarrito(carrito);
  actualizarContadorCarrito();
  alert(`${nombre} fue añadido a tu carrito 🛒`);
}

// Eliminar producto del carrito
function eliminarDelCarrito(nombre) {
  let carrito = obtenerCarrito();
  carrito = carrito.filter(item => item.nombre !== nombre);
  guardarCarrito(carrito);
  actualizarContadorCarrito();
  mostrarCarrito(); // Si estamos en la página del carrito
}

// Actualizar cantidad de un producto
function actualizarCantidad(nombre, nuevaCantidad) {
  let carrito = obtenerCarrito();

  carrito = carrito.map(item => {
    if (item.nombre === nombre) {
      return { ...item, cantidad: nuevaCantidad > 0 ? nuevaCantidad : 1 };
    }
    return item;
  });

  guardarCarrito(carrito);
  actualizarContadorCarrito();
  mostrarCarrito();
}

// Actualizar el contador del carrito en el menú
function actualizarContadorCarrito() {
  const carrito = obtenerCarrito();
  const totalItems = carrito.reduce((acc, item) => acc + item.cantidad, 0);

  const contador = document.getElementById("carrito-container");
  if (contador) contador.textContent = totalItems;
}

// Mostrar productos en la página del carrito
function mostrarCarrito() {
  const carrito = obtenerCarrito();
  const contenedor = document.getElementById("carrito-container");

  // Solo ejecutamos si estamos en la página del carrito
  if (!contenedor || contenedor.tagName !== "DIV") return;

  if (carrito.length === 0) {
    contenedor.innerHTML = "<p>Tu carrito está vacío 🛒</p>";
    return;
  }

  contenedor.innerHTML = "";

  carrito.forEach(item => {
    const productoHTML = `
      <div class="carrito-item">
        <img src="${item.imagen}" alt="${item.nombre}" width="80">
        <div>
          <h3>${item.nombre}</h3>
          <p>Precio: $${item.precio.toLocaleString()} COP</p>
          <p>Cantidad: 
            <input type="number" value="${item.cantidad}" min="1"
              onchange="actualizarCantidad('${item.nombre}', this.value)">
          </p>
          <button onclick="eliminarDelCarrito('${item.nombre}')">Eliminar</button>
        </div>
      </div>
    `;
    contenedor.innerHTML += productoHTML;
  });
}

// Inicializar en cada carga de página
document.addEventListener("DOMContentLoaded", () => {
  actualizarContadorCarrito();
  mostrarCarrito();
});
