// Datos de ejemplo de los proveedores (datos estáticos)
const proveedores = [
  { nombre: "Abarrotes del Centro", categoria: "Abarrotes", ubicacion: "Ciudad de México", calificacion: 4.8, precio: "Desde $500", productos: "arroz, frijol, aceite, azúcar" },
  { nombre: "Papelería y Más", categoria: "Papelería", ubicacion: "Guadalajara", calificacion: 4.6, precio: "Desde $300", productos: "cuadernos, plumas, carpetas" },
  { nombre: "Textiles del Bajío", categoria: "Textiles", ubicacion: "León", calificacion: 4.7, precio: "Desde $800", productos: "telas, uniformes" },
  { nombre: "Electrónica Mayorista MX", categoria: "Electrónica", ubicacion: "Monterrey", calificacion: 4.5, precio: "Desde $1,200", productos: "audífonos, cargadores" },
  { nombre: "La Huerta", categoria: "Alimentos", ubicacion: "Puebla", calificacion: 4.9, precio: "Desde $400", productos: "frutas, verduras" },
  { nombre: "Limpieza Total", categoria: "Limpieza", ubicacion: "Tlalnepantla", calificacion: 4.6, precio: "Desde $350", productos: "detergentes, jabones" }
];

// Muestra la lista de proveedores en buscar.html
function mostrarProveedores(lista) {
  const contenedor = document.getElementById("lista-proveedores");
  if (!contenedor) return;
  contenedor.innerHTML = "";
  lista.forEach(p => {
    contenedor.innerHTML += `
      <div class="col-12 col-md-4 mb-3">
        <div class="card h-100">
          <div class="card-body">
            <h5 class="card-title">${p.nombre} <span class="badge bg-success">Verificado</span></h5>
            <p class="card-text">${p.categoria} - ${p.ubicacion}<br>★ ${p.calificacion} | ${p.precio}<br>Productos: ${p.productos}</p>
            <a href="perfil.html" class="btn btn-primary">Ver perfil</a>
          </div>
        </div>
      </div>`;
  });
  document.getElementById("sin-resultados").style.display = lista.length === 0 ? "block" : "none";
}

// Filtra los proveedores por texto, categoría y ubicación
function filtrar() {
  const texto = document.getElementById("busqueda").value.toLowerCase();
  const categoria = document.getElementById("filtro-categoria").value;
  const ubicacion = document.getElementById("filtro-ubicacion").value;
  const resultado = proveedores.filter(p =>
    (p.nombre.toLowerCase().includes(texto) || p.productos.toLowerCase().includes(texto)) &&
    (categoria === "" || p.categoria === categoria) &&
    (ubicacion === "" || p.ubicacion === ubicacion)
  );
  mostrarProveedores(resultado);
}

// Buscador de la página de inicio: lleva a buscar.html
function buscarDesdeInicio(event) {
  event.preventDefault();
  const texto = document.getElementById("busqueda-inicio").value;
  window.location.href = "buscar.html";
}

// Registro de usuario nuevo
function registrarse(event) {
  event.preventDefault();
  const nombre = document.getElementById("nombre").value;
  const tipo = document.querySelector('input[name="tipo"]:checked').value;
  document.getElementById("mensaje-registro").textContent =
    "¡Cuenta creada con éxito! Bienvenido, " + nombre + " (" + tipo + ").";
}

// Inicio de sesión
function iniciarSesion(event) {
  event.preventDefault();
  const correo = document.getElementById("correo-login").value;
  document.getElementById("mensaje-login").textContent =
    "¡Bienvenido de nuevo! Sesión iniciada con " + correo + ".";
}

// Recuperar contraseña
function recuperar(event) {
  event.preventDefault();
  document.getElementById("mensaje-recuperar").textContent =
    "Te enviamos un correo para recuperar tu contraseña.";
}

// Botón de contactar al proveedor
function contactar() {
  document.getElementById("mensaje-contacto").textContent =
    "¡Gracias por tu interés! El proveedor te contactará pronto.";
}

// Formulario de contacto
function enviarContacto(event) {
  event.preventDefault();
  const nombre = document.getElementById("nombre-contacto").value;
  document.getElementById("mensaje-contacto-form").textContent =
    "¡Gracias, " + nombre + "! Tu mensaje fue enviado.";
}

// Al cargar la página, muestra todos los proveedores si existe la lista
mostrarProveedores(proveedores);
