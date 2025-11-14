let carrito = [];
const contador = document.getElementById('contador');
const listaCarrito = document.getElementById('lista-carrito');
const total = document.getElementById('total');
const carritoDetalle = document.getElementById('carrito-detalle');
const btnVaciar = document.getElementById('vaciar-carrito');

function agregarAlCarrito(nombre, precio) {
  const productoExistente = carrito.find(item => item.nombre === nombre);
  if (productoExistente) {
    productoExistente.cantidad++;
  } else {
    carrito.push({ nombre, precio, cantidad: 1 });
  }
  actualizarCarrito();
  mostrarCarrito();
  mostrarToast(`${nombre} agregado al carrito 🛍️`);
}

function actualizarCarrito() {
  listaCarrito.innerHTML = '';
  let totalCompra = 0;

  carrito.forEach((item, index) => {
    const li = document.createElement('li');
    li.innerHTML = `
      <span>${item.nombre} x${item.cantidad}</span>
      <span>$${(item.precio * item.cantidad).toFixed(2)}</span>
      <button class="eliminar" data-index="${index}">❌</button>
    `;
    listaCarrito.appendChild(li);

    totalCompra += item.precio * item.cantidad;
  });

  contador.textContent = carrito.reduce((acc, item) => acc + item.cantidad, 0);
  total.textContent = `Total: $${totalCompra.toFixed(2)}`;

  document.querySelectorAll('.eliminar').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const index = e.target.getAttribute('data-index');
      carrito.splice(index, 1);
      actualizarCarrito();
      mostrarCarrito();
    });
  });
}


function mostrarCarrito() {
  carritoDetalle.style.display = carrito.length > 0 ? 'block' : 'none';
}

btnVaciar.addEventListener('click', () => {
  carrito = [];
  actualizarCarrito();
  mostrarCarrito();
});

window.addEventListener('beforeunload', () => {
  localStorage.setItem('carrito', JSON.stringify(carrito));
});

window.addEventListener('load', () => {
  const carritoGuardado = JSON.parse(localStorage.getItem('carrito')) || [];
  carrito = carritoGuardado;
  actualizarCarrito();
  mostrarCarrito();
});

function mostrarToast(mensaje) {
  const toast = document.getElementById("toast");
  toast.textContent = mensaje;
  toast.classList.add("show");
  setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}

const secciones = document.querySelectorAll('.productos');
const navLinks = document.querySelectorAll('nav ul li a');

navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const target = link.getAttribute('data-target');

    secciones.forEach(sec => {
      if (target === 'inicio') {
        sec.style.display = 'grid';
      } else if (sec.id === target) {
        sec.style.display = 'grid';
      } else {
        sec.style.display = 'none';
      }
    });
  });
});
