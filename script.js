// ==========================================================
// Desafío #1 — Intro a JS del lado cliente
// JavaScript Vainilla (ES6+), paradigma funcional, sin dependencias.
// ==========================================================

// Consigna 4: objeto "estado" con la estructura { raza: '', fotos: [] }
const estado = {
  raza: "",
  fotos: [],
};

// --- Referencias al DOM (se toman una sola vez) ---
const form = document.getElementById("form-busqueda");
const inputRaza = document.getElementById("input-raza");
const contenedorResultados = document.getElementById("contenedor-resultados");
const mensajeEstado = document.getElementById("mensaje-estado");

/**
 * Consigna 5: recorre estado.fotos y crea un <img> por cada URL
 * dentro de #contenedor-resultados. Es una función pura respecto
 * al DOM objetivo: siempre pinta lo que hay en "estado" en ese momento.
 */
function render() {
  // Consigna 6B: limpiar contenido previo antes de mostrar nuevos resultados
  contenedorResultados.innerHTML = "";

  estado.fotos
    .map(crearElementoImagen)
    .forEach((img) => contenedorResultados.appendChild(img));
}

/**
 * Crea un elemento <img> a partir de una URL.
 * Separado de render() para mantener funciones chicas y reutilizables.
 */
function crearElementoImagen(url) {
  const img = document.createElement("img");
  img.src = url;
  img.alt = `Foto de ${estado.raza || "animal"}`;
  img.loading = "lazy";
  return img;
}

/**
 * Consigna 6C: por ahora, un array harcodeado de 3 URLs para
 * probar que el renderizado funciona. Más adelante esto se
 * reemplaza por una llamada real a una API.
 */
function obtenerFotosHardcodeadas() {
  return [
    "https://images.dog.ceo/breeds/hound-afghan/n02088094_1003.jpg",
    "https://images.dog.ceo/breeds/husky/n02110185_10047.jpg",
    "https://images.dog.ceo/breeds/labrador/n02099712_1076.jpg",
  ];
}

/**
 * Consigna 6: handler del submit del formulario (equivalente a
 * "click en el botón de búsqueda", usando submit para poder
 * disparar también con Enter).
 */
function manejarBusqueda(evento) {
  evento.preventDefault();

  // Consigna 6A: capturar el valor del input y actualizarlo en estado.raza
  estado.raza = inputRaza.value.trim();
  mensajeEstado.textContent = "";

  // Consigna 6C: usar el array hardcodeado para probar el renderizado
  estado.fotos = obtenerFotosHardcodeadas();

  render();
}

form.addEventListener("submit", manejarBusqueda);
