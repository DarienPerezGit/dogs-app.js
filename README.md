# Buscador de Fotos de Perros (perros-app-js)

Aplicación web interactiva desarrollada en JavaScript Vainilla (ES6+) bajo el paradigma funcional, que consume la API pública Dog API para buscar y visualizar imágenes de perros según la raza ingresada por el usuario.

---

## Características

- Consumo de API: Integración con la Dog API mediante fetch().
- Manejo de Asincronía: Uso de Promesas con .then() y .catch() para gestionar las respuestas y errores de red.
- Manejo de Errores en el DOM: Ante una búsqueda vacía, raza inexistente o fallos de conexión, el programa muestra mensajes explicativos en la interfaz sin romper la aplicación.
- Gestión de Estado Centralizada: Uso de un objeto estado ({ raza: '', fotos: [] }) para desacoplar los datos de la lógica de renderizado.
- Renderizado Dinámico: Limpieza y generación de nodos <img> en el DOM de forma reactiva.
- Diseño Adaptativo: Interfaz accesible, moderna y responsive sin dependencias externas.

---

## Tecnologías Utilizadas

- HTML5: Estructura semántica de la interfaz.
- CSS3: Estilos personalizados, diseño responsive y estados de interacción.
- JavaScript (ES6+): Lógica del cliente, manejo del DOM y peticiones asíncronas.
- Dog API: Servicio web RESTful externo.

---

## Estructura del Proyecto

```text
perros-app-js/
├── index.html       # Estructura principal del DOM
├── estilo.css       # Hojas de estilo personalizadas
├── script.js        # Lógica de peticiones (fetch), estado y renderizado
└── README.md        # Documentación del proyecto
```

---

## Cómo Ejecutar el Proyecto

1. Clonar el repositorio:
   ```bash
   git clone https://github.com/tu-usuario/perros-app-js.git
   ```
2. Abrir la aplicación:
   No se requiere instalación de paquetes ni servidores Node.js. Basta con abrir el archivo index.html en cualquier navegador web moderno.

---

## Funcionamiento Técnico

### 1. Petición a la API (fetch)
La función buscarPerros(raza) realiza la petición a la API con sintaxis de Promesas:

```javascript
fetch(url)
  .then(response => response.json())
  .then(datos => {
    if (datos.status === "success") {
      return datos.message;
    } else {
      throw new Error(`No se encontraron fotos para la raza "${raza}".`);
    }
  })
  .catch(error => {
    // Limpieza de pantalla e informe de error en el DOM
    estado.fotos = [];
    render();
    mensajeEstado.textContent = error.message;
    return [];
  });
```

### 2. Renderizado Reactivo (render)
La función render() se encarga de sincronizar el estado actual (estado.fotos) con el elemento #contenedor-resultados del DOM.

---

## Información Académica

- Carrera: Tec. Sup. en Informática Aplicada
- Materia: Programación III
- Comisión: 3-601 TM
- Profesor: Carlos E. Cimino

---

## Licencia

Esta obra está bajo una Licencia Creative Commons Atribución-NoComercial-CompartirIgual 4.0 Internacional (https://creativecommons.org/licenses/by-nc-sa/4.0/).
