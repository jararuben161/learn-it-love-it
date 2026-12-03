- que son rutas en un servidor
- que es js del lado del cliente y del lado del servidor
-que es y para que se usa fetch
-como se organiza la arquitectura mvc 
-para que sirve el package.json y el node_modules
-que es y para que sirve node.js
# Learn It, Love It

| Del **servidor** (Node) | Para qué |
|---|---|
| `app.js` | Enciende el servidor |
| `routes/` | Las direcciones que atiende |
| `controllers/` | Qué hace con cada pedido |
| `models/` | Habla con la base de datos |
| `views/` | Plantillas que el servidor convierte en HTML |
| `database.db` | La base de datos SQLite |
| `package.json`, `package-lock.json`, `node_modules/` | Herramientas del proyecto |

| Del **navegador** | Para qué |
|---|---|
| `public/js/temas.js` | Editar, eliminar y votar temas |
| `public/js/enlaces.js` | Editar, eliminar y votar enlaces |
| `public/css/style.css` | El diseño |

Caso mixto: las vistas `.ejs`. Las etiquetas `<% %>` las ejecuta el servidor, y el HTML resultante viaja al navegador.

---

## Preguntas y respuestas

### 1. ¿Qué son las rutas en un servidor?

La lista de **direcciones que el servidor sabe atender**. Cada ruta une un **tipo de pedido** (ver, crear, editar, borrar), una **dirección** y la **función** que se ejecuta.

Las rutas son solo del servidor. El navegador no tiene rutas: tiene **direcciones que pide**, y esas apuntan a rutas del servidor.

### 2. ¿Qué es JavaScript del lado del cliente y del lado del servidor?

El mismo lenguaje ejecutado en dos lugares:

| | Cliente | Servidor |
|---|---|---|
| Lo ejecuta | El navegador | Node.js |
| Archivos | `public/js/` | `app.js`, `routes/`, `controllers/`, `models/` |
| Toca | La página (botones, textos) | La base de datos, `req` y `res` |

Se comunican solo por **pedidos HTTP**.

### 3. ¿Qué es `fetch` y para qué se usa?

Una **función del navegador** que se comunica con el servidor sin recargar la página. Primero **envía** un pedido a una dirección y después **espera** la respuesta (`await`).

Está en `public/js/temas.js` y `public/js/enlaces.js`, para votar (`POST`), editar (`PUT`) y eliminar (`DELETE`).

```js
const respuesta = await fetch("/temas/" + id, { method: "PUT", ... });
if (respuesta.ok) { location.reload(); }
```

### 4. ¿Cómo se organiza la arquitectura MVC?

| Parte | Carpeta | Hace |
|---|---|---|
| **Modelo** | `models/` | Habla con la base de datos |
| **Vista** | `views/` | Dibuja el HTML |
| **Controlador** | `controllers/` | Recibe el pedido y conecta las otras dos |

El controlador conecta la vista y el modelo, que **nunca se tocan entre sí**. Cada carpeta tiene una sola responsabilidad.

Acompañan a MVC: `routes/` (entrada del controlador), `models/db.js` (conexión del modelo) y `public/` (frontend, fuera de MVC).

### 5. ¿Para qué sirven `package.json`, `node_modules` y `package-lock.json`?

| Archivo | Para qué |
|---|---|
| `package.json` | Archivo de **metadatos**: nombre del proyecto y librerías que necesita (Express, EJS, better-sqlite3) |
| `node_modules/` | Carpeta donde `npm install` **descarga esas librerías** |
| `package-lock.json` | **Foto exacta** de lo que npm instaló (versiones precisas) |

Se suben a Git `package.json` y `package-lock.json`. `node_modules` no, porque se reconstruye con `npm install`.

### 6. ¿Qué es Node.js y para qué sirve?

Un **entorno de ejecución de JavaScript** (asíncrono y orientado a eventos) que permite ejecutarlo **fuera del navegador**.

En este proyecto ejecuta todo el servidor: `node app.js` lo enciende, carga los módulos con `require` y queda escuchando pedidos en el puerto 3000.

---

## Todas las rutas

| Método | Dirección | Función | Quién la llama |
|---|---|---|---|
| `GET` | `/` | `irATemas` | El navegador |
| `GET` | `/temas` | `listar` | El navegador |
| `POST` | `/temas` | `crear` | Formulario de `index.ejs` |
| `GET` | `/temas/:id` | `ver` | Enlace del título |
| `PUT` | `/temas/:id` | `actualizar` | `fetch` de `editarTema` |
| `DELETE` | `/temas/:id` | `eliminar` | `fetch` de `eliminarTema` |
| `POST` | `/temas/:id/votar` | `votar` | `fetch` de `votarTema` |
| `POST` | `/temas/:temaId/enlaces` | `crear` (enlaces) | Formulario de `show.ejs` |
| `PUT` | `/enlaces/:id` | `actualizar` | `fetch` de `editarEnlace` |
| `DELETE` | `/enlaces/:id` | `eliminar` | `fetch` de `eliminarEnlace` |
| `POST` | `/enlaces/:id/votar` | `votar` | `fetch` de `votarEnlace` |

## Recorrido de un voto a un enlace

1. El servidor arma la página con `data-id="7"` en la tarjeta.
2. El navegador: el clic en  ejecuta `votarEnlace`, que lee el 7.
3. `fetch` manda `POST /enlaces/7/votar` al servidor.
4. El servidor suma el voto en SQLite y responde `{ votos: 5 }`.
5. El navegador cambia el número en pantalla y reordena las tarjetas.

## Fuentes

- [Express: Routing](https://expressjs.com/en/guide/routing)
- [MDN: Client-Server overview](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/First_steps/Client-Server_overview)
- [MDN: Fetch API](https://developer.mozilla.org/es-ES/docs/Web/API/Fetch_API)
- [MDN: MVC](https://developer.mozilla.org/en-US/docs/Glossary/MVC)
- [npm: package.json](https://docs.npmjs.com/cli/v10/configuring-npm/package-json)
- [npm: package-lock.json](https://docs.npmjs.com/cli/v10/configuring-npm/package-lock-json)
- [Node.js: About](https://nodejs.org/en/about)
  const id = tarjeta.getAttribute("data-id"); //// leer el atributo de dataid de tarjeta 
  // Leo el título que se ve ahora en la tarjeta
  const tituloActual = tarjeta.querySelector(".titulo").textContent;/// busca la tarjeta y lee lo   que dice 
 const quiereEditar = confirm("¿editar este tema?");
  // Si dijo Cancelar, no hago nada y termino
  if (quiereEditar === false) {
    return;
  }
  if (quiereEditar===true ){
    return prompt("Nuevo título:", tituloActual)
  }
  // Abro un cuadro para escribir el título nuevo, con el actual ya escrito
  const tituloNuevo = prompt("Nuevo título:", tituloActual);///prompt abre un cuadro para escribir que dice la etiqueta 
