const container = document.querySelector(".contenedor");
let productos = []; // <-- fuera del fetch, accesible globalmente
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

fetch("./productos.json")
  .then((response) => response.json())
  .then((data) => {
    productos = data; // guardamos los productos globalmente
    renderProductos();
  })
  .catch((error) => console.error("Error cargando productos:", error));

function renderProductos() {
  let contenido = "";

  productos.forEach((producto) => {
    contenido += `
      <div class="producto">
      <div class="anybody">
        <img class="product-card" src="${producto.imagen}" alt="${producto.nombre}" />
        <h3>${producto.nombre}</h3>
        <p>Precio: ${producto.precio}</p>
        <button class="apreta" onclick="addToCart(${producto.id})">Agregar al Carrito</button>
        </div>
      </div>
    `;
  });

  container.innerHTML = contenido;
}

function addToCart(id) {
  const product = productos.find((producto) => producto.id === id);
  if (product) {
    const urlImagenCompleta = window.location.origin + "/" + product.imagen;
    const productoParaGuardar = {
      ...product,
      imagen: urlImagenCompleta,
    };
    carrito.push(productoParaGuardar);
    localStorage.setItem("carrito", JSON.stringify(carrito));

    Swal.fire({
      title: "!Tu producto a sido agregado con extito!",
      text: "",
      icon: "success",
      confirmButtonText: "Aceptar",
    });
  }
}

document.querySelector(".descuento").addEventListener("click", () => {
  Swal.fire({
    title: "Regístrate para obtener un descuento del 10%",
    text: "Ingresa tu correo electrónico a continuación:",
    input: "email",
    inputLabel: " Tu correo electrónico",
    inputPlaceholder: "Enter your email address",
  });
  if (email) {
    Swal.fire(`Entered email: ${email}`);
  }
});
