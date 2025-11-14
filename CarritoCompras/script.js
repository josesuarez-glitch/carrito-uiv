// Lista de productos
// Lista de productos con imágenes reales
const productos = [
  { 
    id: 1, 
    nombre: "Camiseta Negra Básica", 
    precio: 19.99, 
    img: "img/camiseta_negra.webp"
  },
  { 
    id: 2, 
    nombre: "Pantalón Jean Azul", 
    precio: 39.99, 
    img: "img/jean_azul.webp"
  },
  { 
    id: 3, 
    nombre: "Zapatillas Deportivas Blancas", 
    precio: 79.99, 
    img: "img/Zapatillas_blanca.webp"
  },
  { 
    id: 4, 
    nombre: "Gorra Negra con Logo", 
    precio: 15.99, 
    img: "img/gorra_blanca.webp"
  },
  { 
    id: 5, 
    nombre: "Reloj Digital Deportivo", 
    precio: 129.99, 
    img: "img/reloj_dijital.webp"
  },
  { 
    id: 6, 
    nombre: "Mochila Urbana Gris", 
    precio: 49.99, 
    img: "img/mochila urbana gris.webp"
  }
];

let carrito = [];

// Elementos del DOM
const contenedorProductos = document.getElementById('productos');
const listaCarrito = document.getElementById('lista-carrito');
const totalElement = document.getElementById('total');
const vaciarCarritoBtn = document.getElementById('vaciar-carrito');

// Mostrar productos
function mostrarProductos() {
  contenedorProductos.innerHTML = '';
  productos.forEach(producto => {
    const col = document.createElement('div');
    col.className = 'col-md-4 mb-4';
    col.innerHTML = `
      <div class="card h-100 card-producto">
        <img src="${producto.img}" class="card-img-top" alt="${producto.nombre}">
        <div class="card-body d-flex flex-column">
          <h5 class="card-title">${producto.nombre}</h5>
          <p class="card-text text-success fw-bold">$${producto.precio.toFixed(2)}</p>
          <button class="btn btn-agregar mt-auto" onclick="agregarAlCarrito(${producto.id})">
            <i class="bi bi-cart-plus"></i> Agregar
          </button>
        </div>
      </div>
    `;
    contenedorProductos.appendChild(col);
  });
}

// Agregar al carrito
function agregarAlCarrito(id) {
  const producto = productos.find(p => p.id === id);
  const itemExistente = carrito.find(item => item.id === id);

  if (itemExistente) {
    itemExistente.cantidad++;
  } else {
    carrito.push({ ...producto, cantidad: 1 });
  }

  actualizarCarrito();
}

// Actualizar vista del carrito
function actualizarCarrito() {
  listaCarrito.innerHTML = '';
  let total = 0;

  carrito.forEach(item => {
    const subtotal = item.precio * item.cantidad;
    total += subtotal;

    const fila = document.createElement('tr');
    fila.innerHTML = `
      <td>${item.nombre}</td>
      <td>$${item.precio.toFixed(2)}</td>
      <td>
        <input type="number" class="form-control form-control-sm w-50" value="${item.cantidad}" min="1"
               onchange="cambiarCantidad(${item.id}, this.value)">
      </td>
      <td>$${subtotal.toFixed(2)}</td>
      <td><button class="btn btn-sm btn-danger" onclick="eliminarDelCarrito(${item.id})">X</button></td>
    `;
    listaCarrito.appendChild(fila);
  });

  totalElement.textContent = `$${total.toFixed(2)}`;
}

// Cambiar cantidad
function cambiarCantidad(id, nuevaCantidad) {
  nuevaCantidad = parseInt(nuevaCantidad);
  if (nuevaCantidad < 1) nuevaCantidad = 1;

  const item = carrito.find(i => i.id === id);
  if (item) {
    item.cantidad = nuevaCantidad;
    actualizarCarrito();
  }
}

// Eliminar del carrito
function eliminarDelCarrito(id) {
  carrito = carrito.filter(item => item.id !== id);
  actualizarCarrito();
}

// Vaciar carrito
vaciarCarritoBtn.addEventListener('click', () => {
  carrito = [];
  actualizarCarrito();
});

// Inicializar
mostrarProductos();