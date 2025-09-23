let productsCar = JSON.parse(localStorage.getItem("carrito")) || [];

let renderProducts = () => {
  let contenedor = document.querySelector(".carrito-contenedor");
  let html = "";

  productsCar.forEach((producto) => {
    html += `<div">
     <img class="product-card" src="${producto.imagen}" alt="${producto.nombre}" /> 
        <h3>${producto.nombre}</h3>
        <h5>${producto.precio}</h5>
        <form>
  <label for="colores">Elige un Color:</label>
  <select id="colores" name="colores">
    <option value="Verde">Verde</option>
    <option value="Azul">Azul</option>
    <option value="Negro">Negro</option>
  </select>
  <br><br>
  <label for="talles">Elige un Talle:</label>
  <select id="talles" name="talles">
    <option value="M">M</option>
    <option value="L">L</option>
    <option value="XL">XL</option>
  </select>
</form>
      </div>`;
  });
  contenedor.innerHTML = html;
};

renderProducts();

const botonesComprar = document.querySelectorAll(".comprarr");

botonesComprar.forEach((boton) => {
  boton.addEventListener("click", () => {
    Swal.fire({
      icon: "info",
      title: "Información de Pago",
      html: `
        <p><strong>CBU:</strong> 1234567890123456789012</p>
        <p><strong>Alias:</strong> GENIA.ZAPATO.SASTRE</p>
        <p><strong>Orden de Compra:</strong> 00123</p>
        <p><strong>Contacto:</strong> +54 36242723316</p>
        <p>Envía el comprobante al contacto indicado.</p>
      `,
      confirmButtonText: "¡Listo!",
    });
  });
});

let clean = document.getElementById("limpiar");
clean.addEventListener("click", () => {
  localStorage.removeItem("carrito");
  productsCar = [];
  renderProducts();
});
