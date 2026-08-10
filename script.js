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
const indicadorCarga = document.getElementById("indicador-carga");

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
function mostrarCarga() {
  indicadorCarga.classList.remove("oculto");
}

function ocultarCarga() {
  indicadorCarga.classList.add("oculto");
}

function crearElementoImagen(url) {
  const img = document.createElement("img");
  img.src = url;
  img.alt = `Foto de ${estado.raza || "animal"}`;
  img.loading = "lazy";
  return img;
}

/* 2. Implementar la función buscarPerros() que utilice el método fetch() para realizar una 
petición a la Dog API que permita obtener una lista de fotos de perros según una raza. */

async function buscarPerros(raza) {
  const url = `https://dog.ceo/api/breed/${raza.toLowerCase()}/images`;

  try {
    await new Promise((resolve) => setTimeout(resolve, 2000));

    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`La API respondió con estado ${response.status}.`);
    }
    const datos = await response.json();

    if (datos.status !== "success") {
      // Lanzamos un error explícito si la raza no existe en la API
      throw new Error(`No se encontraron fotos para la raza "${raza}".`);
    }

    return datos.message; // Retorna el array de URLs de fotos
  } catch (error) {
    // Consigna 3E: notificar el error al usuario en la interfaz
    console.error("Error al buscar fotos de perros:", error);

    // Limpiamos el estado y la pantalla de búsquedas anteriores
    estado.fotos = [];
    render();

    mensajeEstado.textContent =
      error.message || "Ocurrió un error al buscar fotos. Inténtalo nuevamente.";

    return []; // Devolvemos un arreglo vacío para mantener la consistencia
  } finally {
    // Consigna 3: ocultar el indicador de carga al finalizar, haya éxito o error
    ocultarCarga();
  }
}

/**
 * Consigna 6: handler del submit del formulario
 */
function manejarBusqueda(evento) {
  evento.preventDefault();

  // Capturar el valor del input y actualizarlo en estado.raza
  estado.raza = inputRaza.value.trim();
  mensajeEstado.textContent = "";

  // Validación: Si el input está vacío, informamos en el DOM sin romper nada
  if (!estado.raza) {
    mensajeEstado.textContent = "Por favor, ingresa una raza para buscar.";
    estado.fotos = [];
    render();
    return;
  }

  // Consigna 3: mostrar el estado de carga durante la petición
  mostrarCarga();

  // Llamar a la API real a través de buscarPerros()
  // El ocultado del indicador de carga lo garantiza el "finally" de buscarPerros()
  buscarPerros(estado.raza).then((fotos) => {
    estado.fotos = fotos;
    render();
  });
}

form.addEventListener("submit", manejarBusqueda);
