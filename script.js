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

/* 2. Implementar la función buscarPerros() que utilice el método fetch() para realizar una 
petición a la Dog API que permita obtener una lista de fotos de perros según una raza. */

function buscarPerros(raza) {
  const url = `https://dog.ceo/api/breed/${raza}/images`;
  return fetch(url)
  .then(response => response.json)
  .then(datos => {
    if (datos.status === "success") {
      return datos.message; // Retorna el array de URLs de fotos
    } else {
      throw new Error("No se encontraron fotos para la raza especificada.");
      estado.fotos = [];
      render();
    } 
  })

  // 3 Usamos .catch() para manejar errores de la petición y mostrar un mensaje de error en el DOM.
  .catch(error => {
    console.error("Error al buscar fotos de perros:", error);
    mensajeEstado.textContent = "Ocurrió un error al buscar fotos de perros. Por favor, inténtalo nuevamente.";
  })
}
/**
 * Consigna 6: handler del submit del formulario (equivalente a
 * "click en el botón de búsqueda", usando submit para poder
 * disparar también con Enter).
 */
function manejarBusqueda(evento) {
  evento.preventDefault(); //

  // Consigna 6A: capturar el valor del input y actualizarlo en estado.raza
  estado.raza = inputRaza.value.trim(); // trim() para quitar espacios al inicio y final
  mensajeEstado.textContent = "";

  // Consigna 6C: usar el array hardcodeado para probar el renderizado
  estado.fotos = obtenerFotosHardcodeadas();

  render();
}

form.addEventListener("submit", manejarBusqueda);
