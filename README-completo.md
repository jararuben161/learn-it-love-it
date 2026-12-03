# Learn It, Love It

Aplicación web donde los usuarios crean **temas de aprendizaje**, agregan **enlaces** a cada tema y **votan** por los que les resultan más útiles. La lista se reordena según los votos, sin recargar la página.

> Challenge 8 · Node.js + Express + EJS + SQLite + JavaScript puro

---

## 1. Cómo ejecutarlo

```bash
npm install      # descarga las librerías a node_modules
node app.js      # enciende el servidor
```

Después abrir `http://localhost:3000` en el navegador.

---

## 2. Qué pide el challenge y dónde se cumple

| Requisito obligatorio | Dónde está |
|---|---|
| Servidor Express con Node.js | `app.js` |
| Rutas para CRUD y votaciones | `routes/temaRoutes.js`, `routes/enlaceRoutes.js` |
| Manejo de solicitudes y respuestas HTTP | `controllers/` (usan `req` y `res`) |
| Motor de plantillas (EJS) | `views/temas/index.ejs`, `show.ejs` |
| CRUD de temas y de enlaces | Rutas, controladores y modelos de cada uno |
| Botón de votos que actualiza la base y reordena | `votar` en modelos y controladores; `reordenar` en `public/js/` |
| Interfaz que se actualiza sin recargar | `votarTema` y `votarEnlace` (usan `fetch` y cambian el DOM) |
| Arquitectura MVC | `models/`, `views/`, `controllers/` |
| JavaScript puro en el cliente | `public/js/temas.js`, `public/js/enlaces.js` |

Los requisitos opcionales (Tailwind y autenticación) no se implementaron.

---

## 3. Estructura del proyecto

```
learn-it-love-it/
├── app.js                  ← arranque del servidor
├── package.json            ← nombre y dependencias del proyecto
├── package-lock.json       ← versiones exactas instaladas
├── database.db             ← base SQLite (se crea sola)
├── .gitignore              ← node_modules y database.db
├── models/                 ← M: habla con la base de datos
│   ├── db.js
│   ├── temaModel.js
│   └── enlaceModel.js
├── views/temas/            ← V: páginas EJS
│   ├── index.ejs
│   └── show.ejs
├── controllers/            ← C: lógica de cada pedido
│   ├── temaController.js
│   └── enlaceController.js
├── routes/                 ← une cada dirección con su controlador
│   ├── temaRoutes.js
│   └── enlaceRoutes.js
├── public/                 ← frontend: lo que ejecuta el navegador
│   ├── css/style.css
│   └── js/temas.js, enlaces.js
└── node_modules/           ← librerías instaladas por npm
```

| Carpeta o archivo | Para qué sirve |
|---|---|
| `models/` | Consultas a la base de datos |
| `views/` | Plantillas que arman el HTML |
| `controllers/` | Reciben el pedido, validan y eligen la respuesta |
| `routes/` | Mapa de direcciones |
| `public/` | CSS y JS que carga el navegador |
| `node_modules/` | Librerías descargadas |
| `database.db` | La base de datos SQLite |
| `.gitignore` | Archivos que Git no sube |

---

## 4. `app.js` por secciones

1. **Traer las herramientas**: `express`, `path` y la conexión a la base (`./models/db`).
2. **Crear el servidor**: `express()` crea la aplicación y se define el puerto 3000.
3. **Configurar el servidor**:
   - `app.set("view engine", "ejs")` → el motor de plantillas es EJS.
   - `app.set("views", path.join(__dirname, "views"))` → dónde están las vistas.
   - `express.urlencoded(...)` → leer los datos de los formularios (`req.body`).
   - `express.json()` → leer los datos JSON que manda `fetch`.
   - `express.static(...)` → entregar la carpeta `public` (CSS y JS del navegador).
4. **Traer las rutas**: `temaRoutes` y `enlaceRoutes`.
5. **Conectar las rutas**: `app.use("/temas", ...)` y `app.use("/enlaces", ...)`.
6. **Página principal**: `GET /` redirige a `/temas`.
7. **Encender el servidor**: `app.listen(PORT, ...)`.

---

## 5. Todas las rutas del servidor

| # | Método | Dirección | Función | Quién la llama |
|---|---|---|---|---|
| 1 | `GET` | `/` | `irATemas` | El navegador, al abrir la app |
| 2 | `GET` | `/temas` | `listar` | El navegador |
| 3 | `POST` | `/temas` | `crear` | Formulario de `index.ejs` |
| 4 | `GET` | `/temas/:id` | `ver` | Enlace del título en `index.ejs` |
| 5 | `PUT` | `/temas/:id` | `actualizar` | `fetch` de `editarTema` |
| 6 | `DELETE` | `/temas/:id` | `eliminar` | `fetch` de `eliminarTema` |
| 7 | `POST` | `/temas/:id/votar` | `votar` | `fetch` de `votarTema` |
| 8 | `POST` | `/temas/:temaId/enlaces` | `crear` (enlaces) | Formulario de `show.ejs` |
| 9 | `PUT` | `/enlaces/:id` | `actualizar` | `fetch` de `editarEnlace` |
| 10 | `DELETE` | `/enlaces/:id` | `eliminar` | `fetch` de `eliminarEnlace` |
| 11 | `POST` | `/enlaces/:id/votar` | `votar` | `fetch` de `votarEnlace` |

La ruta 8 está en `temaRoutes.js` porque su dirección empieza con `/temas`.

### CRUD

| Operación | Temas | Enlaces |
|---|---|---|
| **C**rear | `POST /temas` | `POST /temas/:temaId/enlaces` |
| **R**eer | `GET /temas`, `GET /temas/:id` | Se leen dentro de `GET /temas/:id` |
| **U**pdate | `PUT /temas/:id` | `PUT /enlaces/:id` |
| **D**elete | `DELETE /temas/:id` | `DELETE /enlaces/:id` |

### Tipos de respuesta

| Cómo se llama la ruta | Cómo responde el servidor |
|---|---|
| Enlace o formulario (el navegador navega) | `res.render(...)` o `res.redirect(...)` |
| `fetch` (sin recargar) | `res.json(...)` |

---

## 6. Dos tipos de "ruta"

| | Ruta de carpeta (path) | Ruta del servidor (route) |
|---|---|---|
| Qué es | Dónde está un archivo en la computadora | Qué dirección pide el navegador |
| Quién la usa | Node | Express |
| Ejemplos | `require("./models/db")`, `path.join(__dirname, "views")` | `router.post("/:id/votar")`, `fetch("/temas/" + id)` |

Las dos se tocan en `express.static`: el navegador pide `/js/enlaces.js` y Express lo busca en la carpeta `public/js/enlaces.js`.

---

## 7. Servidor, backend y frontend

| Término | Qué es | En este proyecto |
|---|---|---|
| **Servidor** | El programa funcionando y escuchando pedidos | Lo que se enciende con `node app.js` |
| **Backend** | Todo el código que corre en Node | `app.js`, `routes/`, `controllers/`, `models/` |
| **Frontend** | Lo que corre en el navegador | El HTML recibido y `public/` |

### Cómo distinguir de qué lado está una línea

| Señal | Servidor | Navegador |
|---|---|---|
| Carpeta | `routes/`, `controllers/`, `models/`, `app.js` | `public/` |
| Palabras | `require`, `module.exports`, `req`, `res`, `app`, `router`, `db.prepare`, `path`, `__dirname` | `document`, `querySelector`, `addEventListener`, `evento.target`, `prompt`, `confirm`, `location.reload`, `textContent` |
| Etiquetas en `.ejs` | `<% %>` y `<%= %>` (se ejecutan antes de enviar la página) | HTML normal y `<script>` |
| Qué toca | La base de datos, `req`, `res` | Los elementos de la página |

---

## 8. Dónde se tocan el navegador y el servidor

Solo se comunican por **pedidos y respuestas HTTP**. Nunca comparten variables ni funciones, y solo el servidor toca la base de datos.

| Punto de contacto | Navegador → servidor | Servidor → navegador |
|---|---|---|
| Pedir una página | `GET /temas/5` | `res.render("temas/show", ...)` |
| Formulario | `<form action="/temas/<%= tema.id %>/enlaces" method="POST">` | `res.redirect(...)` |
| `fetch` | `fetch("/enlaces/" + id + "/votar", { method: "POST" })` | `res.json({ votos: ... })` |
| Entrega del JS del navegador | `<script src="/js/enlaces.js">` | `express.static(...)` |
| Datos en el HTML | `tarjeta.getAttribute("data-id")` | `<li data-id="<%= enlace.id %>">` |

### Recorrido de un voto a un enlace

1. **Servidor:** arma la página con `data-id="7"` en la tarjeta.
2. **Navegador:** el usuario hace clic en 👍 y `votarEnlace` lee el 7.
3. **Navegador → servidor:** `POST /enlaces/7/votar`.
4. **Servidor:** `enlaceRoutes.js` envía el pedido a `controller.votar`.
5. **Servidor:** `Enlace.votar(7)` ejecuta `UPDATE enlaces SET votos = votos + 1 ...`.
6. **Servidor → navegador:** `res.json({ votos: 5 })`.
7. **Navegador:** cambia el número en pantalla y ejecuta `reordenar`.

---

## 9. JavaScript del cliente y del servidor

Es el mismo lenguaje ejecutado en dos entornos.

| | JS del cliente | JS del servidor |
|---|---|---|
| Lo ejecuta | El navegador | Node.js |
| Archivos | `public/js/temas.js`, `enlaces.js` | `app.js`, `routes/`, `controllers/`, `models/` |
| Puede tocar | La página (botones, textos, listas) | Archivos y base de datos, `req` y `res` |
| No puede tocar | La base de datos | La página (no existe `document`) |

---

## 10. `fetch`

Función **del navegador** que manda un pedido al servidor sin recargar la página. Devuelve una promesa, por eso se usa con `async` / `await`.

```js
const respuesta = await fetch("/enlaces/" + id + "/votar", { method: "POST" });
if (respuesta.ok === false) { return; }
const datos = await respuesta.json();
tarjeta.querySelector(".votos").textContent = datos.votos;
```

| Parte | Qué hace |
|---|---|
| `fetch(url, opciones)` | Manda el pedido |
| `{ method: "POST" }` | Tipo de pedido |
| `await` | Espera la respuesta |
| `respuesta.ok` | Indica si el servidor respondió bien (`fetch` no falla por sí solo ante un error del servidor) |
| `respuesta.json()` | Abre la respuesta como objeto |

Se usa `fetch` para votar, editar y eliminar, porque un formulario HTML solo puede enviar `GET` y `POST` y siempre recarga la página.

---

## 11. Funciones del navegador que usa el proyecto

| Nombre | Tipo | Para qué |
|---|---|---|
| `fetch(url, opciones)` | Función | Pedir algo al servidor |
| `document.querySelectorAll(".clase")` | Función | Traer todos los elementos con esa clase |
| `elemento.querySelector(".clase")` | Función | Traer el primero dentro de un elemento |
| `elemento.addEventListener("click", f)` | Función | Escuchar un evento |
| `elemento.getAttribute("data-id")` | Función | Leer un atributo |
| `elemento.appendChild(otro)` | Función | Mover o agregar un elemento |
| `prompt(texto, valor)` | Función | Cuadro para escribir |
| `confirm(texto)` | Función | Cuadro Aceptar / Cancelar |
| `location.reload()` | Función | Recargar la página |
| `respuesta.json()` | Función | Abrir el cuerpo de la respuesta |
| `evento.target` | Propiedad | El elemento donde se hizo clic |
| `elemento.parentElement` | Propiedad | El elemento padre |
| `elemento.textContent` | Propiedad | El texto de un elemento |
| `respuesta.ok` | Propiedad | `true` si el servidor respondió bien |

Funciones del **lenguaje** (funcionan en el navegador y en Node): `Number`, `JSON.stringify`, `Array.from`, `sort`, `trim`, `console.log`.

---

## 12. Arquitectura MVC

| Parte | Hace | No hace |
|---|---|---|
| **Modelo** | Habla con la base de datos | Leer `req`/`res` ni dibujar HTML |
| **Vista** | Dibuja el HTML con los datos que recibe | Consultar la base de datos |
| **Controlador** | Lee `req`, valida, llama al modelo y elige la respuesta | Escribir SQL ni HTML |

**Regla clave:** el controlador es el único que conecta las otras dos. La vista y el modelo no se hablan entre sí.

```
Navegador → RUTA → CONTROLADOR ↔ MODELO ↔ BASE DE DATOS
                        │
                        ▼
                      VISTA → HTML → Navegador
```

### Ejemplo: `GET /temas/5` (función `ver`)

1. La ruta ejecuta `controller.ver`.
2. El controlador lee `req.params.id`.
3. Pide al modelo `Tema.buscar(id)` y `Enlace.porTema(tema.id)`.
4. Pasa los datos a la vista con `res.render("temas/show", { tema, enlaces })`.
5. EJS arma el HTML y se envía al navegador.

### Piezas que acompañan a MVC

| Pieza | Papel |
|---|---|
| `routes/` | Entrada: decide qué controlador atiende cada pedido |
| `models/db.js` | Conexión a SQLite y creación de tablas |
| `public/` | Frontend, fuera de MVC |

Las rutas de `fetch` (votar, editar, eliminar) no pasan por una vista: el controlador responde directamente con JSON.

---

## 13. `package.json`, `node_modules` y `package-lock.json`

| Archivo | Definición | Quién lo escribe |
|---|---|---|
| **`package.json`** | El **manifiesto de metadatos** del proyecto: dice cómo se llama, qué versión es, qué comandos tiene y **qué librerías necesita** (con un rango de versiones) | El desarrollador (y npm lo actualiza al instalar algo) |
| **`node_modules`** | La carpeta donde npm **descarga e instala** esas librerías (y las de ellas) para que `require` las encuentre | npm |
| **`package-lock.json`** | Una **foto exacta** de lo que npm instaló: cada librería, su versión precisa, de dónde vino y su código de verificación. También es un archivo de **metadatos** (del árbol de dependencias instalado) | npm, automáticamente |

### `package.json`: lo que se pide

Es la **lista de compras** del proyecto. Dice "necesito Express, EJS y better-sqlite3", con flexibilidad:

```json
"express": "^5.3.0"
```

El `^` significa *"cualquier versión 5.x compatible, desde la 5.3.0"*. Es un **rango**, no una versión fija.

| Dependencia | Qué hace |
|---|---|
| `express` | Servidor y rutas |
| `ejs` | Motor de plantillas |
| `better-sqlite3` | Conexión con SQLite |

### `package-lock.json`: lo que se instaló exactamente

Es el **ticket de la compra**: anota la versión precisa de cada librería, incluidas **las que Express trae adentro**.

| | `package.json` | `package-lock.json` |
|---|---|---|
| Qué guarda | Lo que se **pide** | Lo que se **instaló** |
| Versiones | Rangos (`^5.3.0`) | Exactas (`5.3.0`) |
| Incluye las dependencias de las dependencias | No | **Sí**, todas |
| Quién lo edita | El desarrollador | npm, solo |

### `node_modules`: la carpeta de las librerías

Es el **depósito**: ahí queda el código de cada librería, y de ahí `require("express")` lo carga. Es grande porque cada librería trae las suyas.

### Cómo trabajan juntos

```
package.json ──────┐
                   ├── npm install ──► node_modules/
package-lock.json ─┘
```

| Situación | Qué pasa |
|---|---|
| Hay `package.json` y `package-lock.json` | `npm install` instala **exactamente** las versiones del lock |
| Solo hay `package.json` | npm elige las versiones más recientes que cumplan los rangos y **crea** el lock |
| Se borra `node_modules` | `npm install` la reconstruye |

### Qué se sube a Git

| Archivo | ¿Se sube? | Por qué |
|---|---|---|
| `package.json` | **Sí** | Es el corazón del proyecto |
| `package-lock.json` | **Sí** | Está pensado para el control de versiones: así todos instalan lo mismo |
| `node_modules` | **No** | Es pesada y se reconstruye con `npm install` |
| `database.db` | **No** | Se crea sola con `CREATE TABLE IF NOT EXISTS` |

### Analogía

| Archivo | Analogía |
|---|---|
| `package.json` | La **receta** (ingredientes con cantidades aproximadas) |
| `package-lock.json` | La receta con **marcas y medidas exactas** de lo que se usó |
| `node_modules` | Los **ingredientes** ya en la cocina |

`require("express")` busca en `node_modules`; `require("./models/db")` busca un archivo del proyecto (por eso lleva `./`).

> **Frase:** "`package.json` es el archivo de metadatos del proyecto: lista las librerías que necesito, con rangos de versión. `package-lock.json` es la foto exacta de lo que npm instaló, para que cualquiera reproduzca lo mismo. `node_modules` es la carpeta donde se descargan. Subo los dos primeros a Git, y `node_modules` no, porque se reconstruye con `npm install`."

Fuentes: [npm: package.json](https://docs.npmjs.com/cli/v10/configuring-npm/package-json), [npm: folders](https://docs.npmjs.com/cli/v8/configuring-npm/folders/), [npm: package-lock.json](https://docs.npmjs.com/cli/v10/configuring-npm/package-lock-json)

---

## 14. Node.js

Entorno de ejecución de JavaScript que permite correrlo **fuera del navegador**. Es asíncrono y orientado a eventos: ejecuta funciones (callbacks) cuando ocurre algo, como la llegada de un pedido.

| Nombre | Qué es |
|---|---|
| **Node.js** | Ejecuta JavaScript fuera del navegador (`node app.js`) |
| **npm** | Gestor que descarga librerías (viene con Node) |
| **Express** | Librería sobre Node que facilita servidores y rutas |

---

## 15. Frases para la presentación

- **Rutas:** "Una ruta une un método HTTP y una dirección con una función del controlador. Las agrupo con `express.Router` y `app.js` las conecta con `app.use`."
- **Cliente y servidor:** "El JS del servidor corre en Node y es el único que toca la base. El JS del cliente corre en el navegador y toca la página. Se comunican con pedidos HTTP."
- **`fetch`:** "Manda un pedido al servidor sin recargar la página. Devuelve una promesa, por eso uso `await`."
- **MVC:** "El controlador es el intermediario: pide los datos al modelo y se los pasa a la vista."
- **`package.json`, `package-lock.json` y `node_modules`:** "`package.json` es el archivo de metadatos con las librerías que necesito; `package-lock.json` es la foto exacta de lo que npm instaló; `node_modules` es la carpeta donde se descargan."
- **Node.js:** "Me permite ejecutar JavaScript fuera del navegador; lo uso para el backend."

---

## Fuentes

- [Express: Routing](https://expressjs.com/en/guide/routing)
- [MDN: Client-Server overview](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/First_steps/Client-Server_overview)
- [MDN: Fetch API](https://developer.mozilla.org/es-ES/docs/Web/API/Fetch_API)
- [MDN: MVC](https://developer.mozilla.org/en-US/docs/Glossary/MVC)
- [npm: folders](https://docs.npmjs.com/cli/v8/configuring-npm/folders/)
- [npm: package.json](https://docs.npmjs.com/cli/v10/configuring-npm/package-json)
- [Node.js: About](https://nodejs.org/en/about)
