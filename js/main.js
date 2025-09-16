let productos = [
  {
    id: 1,
    nombre: "Buzo",
    precio: "$15000",
    src: "https://acdn-us.mitiendanube.com/stores/001/490/877/products/hoodie-1-adelante-web-fd21f242e91aae934417539065531700-1024-1024.webp",
  },
  {
    id: 2,
    nombre: "Remera",
    precio: "$10000",
    src: "https://acdn-us.mitiendanube.com/stores/001/490/877/products/diseno-sin-titulo-6-513a4fd3ee3546f5a217538812383271-1024-1024.webp",
  },
  {
    id: 3,
    nombre: "Jean",
    precio: "$35000",
    src: "https://acdn-us.mitiendanube.com/stores/001/490/877/products/denim-dusk-web-6d96cfaaf76695620417399054724214-1024-1024.webp",
  },
  {
    id: 4,
    nombre: "Camisa Boxy",
    precio: "$15000",
    src: "https://acdn-us.mitiendanube.com/stores/003/623/480/products/img-20241110-wa0046-b8fb765fbb3482e92417312639218668-1024-1024.jpg",
  },
  {
    id: 5,
    nombre: "Chaqueta",
    precio: "$50000",
    src: "https://m.media-amazon.com/images/I/91JTEoDM+AL._AC_UL1500_.jpg",
  },
  {
    id: 6,
    nombre: "Gorra",
    precio: "$40000",
    src: "https://i5.walmartimages.com/asr/4925de48-2999-451a-9fa3-afd35786a412.527916a217bc48e097aa8e3010d73ea9.jpeg",
  },
];

let renderProducts = () => {
  let contenedor = document.querySelector(".contenedor");
  let html = "";

  productos.forEach((producto) => {
    html += `<div class="product-card">
      <img src="${producto.src}" />
       <h3>${producto.nombre}</h3>
      <h5>${producto.precio}</h5>
      <button onclick="addToCard(${producto.id})" class="btn-comprar">Agregar al Carrito</button>
    </div>`;
  });

  contenedor.innerHTML = html;
};

renderProducts();

let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
const addToCard = (id) => {
  let product = productos.find((producto) => producto.id === id);
  carrito.push(product);
  localStorage.setItem("carrito", JSON.stringify(carrito));
};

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

//asincronia y fetch
const url = `https://jsonplaceholder.typicode.com/posts`;

async function fetchData() {
  const response = await fetch(url);
  const data = await response.json();
  console.log(data);
}
fetchData();
