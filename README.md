# perros-app-js

Aplicación web cliente que consulta fotos de perros según una raza ingresada, utilizando la [Dog API](https://dog.ceo/dog-api/). Construida con JavaScript Vainilla (ES6+), siguiendo el paradigma funcional.

- Carrera: Tec. Sup. en Informática Aplicada
- Materia: Programación III
- Comisión: 3-601 TM
- Profesor: Carlos E. Cimino

## Desafío #1 — Interfaz de búsqueda y renderizado

### Objetivo
Construir la interfaz de búsqueda y gestionar la lógica de renderizado.

### Consignas

1. Repositorio público en GitHub: `perros-app-js`.
2. `index.html` con un `<input>` para la raza, un `<button>` para buscar y un `<div>` vacío con id `contenedor-resultados`.
3. `estilo.css` con un diseño funcional y estéticamente agradable.
4. `script.js` con un objeto `estado`:
   ```js
   const estado = { raza: '', fotos: [] };
   ```
5. Función `render()` que recorra `estado.fotos` y cree elementos `<img>` dentro de `#contenedor-resultados`.
6. Al hacer clic en **Buscar**:
   - A. Capturar el valor del input y guardarlo en `estado.raza`.
   - B. Limpiar el contenido previo de `#contenedor-resultados`.
   - C. Por ahora, usar un array *hardcodeado* de 3 URLs de imágenes de perros para verificar el renderizado.
7. Marcar el último commit funcional con el tag `clase-01`.

### Estructura del proyecto

```
perros-app-js/
├── index.html
├── estilo.css
├── script.js
└── README.md
```

## Licencia

Esta obra está bajo una [Licencia Creative Commons Atribución-NoComercial-CompartirIgual 4.0 Internacional](https://creativecommons.org/licenses/by-nc-sa/4.0/).
