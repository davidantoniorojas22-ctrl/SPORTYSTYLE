let carrito = JSON.parse(sessionStorage.getItem("carrito")) || [];

function agregarCarrito(nombre, precio) {
  const producto = carrito.find(p => p.nombre === nombre);

  if (producto) {
    producto.cantidad++;
  } else {
    carrito.push({ nombre, precio, cantidad: 1 });
  }

  guardarCarrito();
  mostrarCarrito();
}

function guardarCarrito() {
  sessionStorage.setItem("carrito", JSON.stringify(carrito));
}

function mostrarCarrito() {
  const lista = document.getElementById("lista-carrito");
  const totalSpan = document.getElementById("total");

  lista.innerHTML = "";
  let total = 0;

  carrito.forEach(p => {
    const li = document.createElement("li");
    li.textContent = `${p.nombre} - $${p.precio} x ${p.cantidad}`;
    lista.appendChild(li);

    total += p.precio * p.cantidad;
  });

  totalSpan.textContent = total;
}

document.getElementById("formulario").addEventListener("submit", function(e) {
  e.preventDefault();

  const email = document.getElementById("email").value;
  const telefono = document.getElementById("telefono").value;

  if (!email.includes("@")) {
    alert("Email inválido");
    return;
  }

  if (!/^[0-9]+$/.test(telefono)) {
    alert("Teléfono inválido");
    return;
  }

  mostrarConfirmacion();
});

function mostrarConfirmacion() {
  document.getElementById("confirmacion").style.display = "block";

  let detalle = document.getElementById("detalle");
  detalle.innerHTML = "";

  let total = 0;

  carrito.forEach(p => {
    detalle.innerHTML += `<p>${p.nombre} x ${p.cantidad}</p>`;
    total += p.precio * p.cantidad;
  });

  detalle.innerHTML += `<h3>Total: $${total}</h3>`;

  sessionStorage.removeItem("carrito");
}

mostrarCarrito();
