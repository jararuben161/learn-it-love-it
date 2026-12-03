# learn-it-love-it

Aplicación web donde se crean temas de aprendizaje, se agregan enlaces a cada tema y se vota. La lista se reordena según los votos, sin recargar la página.

## Introducción

Cuando se estudia algo nuevo, los mejores recursos quedan perdidos entre marcadores y mensajes. Esta aplicación los reúne: cada tema agrupa los enlaces útiles, y los votos hacen subir los mejores.

El proyecto sirvió para entender cómo funciona una aplicación web completa: qué hace el servidor, qué hace el navegador y cómo se comunican.

## Desarrollo

### Herramientas

| Herramienta | Para qué se usó |
|---|---|
| Node.js | Ejecutar el servidor en JavaScript |
| Express | Definir las rutas y atender los pedidos |
| EJS | Plantillas que generan las páginas HTML con datos del servidor |
| SQLite (better-sqlite3) | Base de datos de temas y enlaces |
| JavaScript y `fetch` | Votar, editar y eliminar desde el navegador sin recargar |

### Arquitectura MVC

| Parte | Carpeta | Responsabilidad |
|---|---|---|
| Modelo | `models/` | Habla con la base de datos |
| Vista | `views/` | Genera el HTML con EJS |
| Controlador | `controllers/` | Recibe el pedido y conecta modelo y vista |

Además: `routes/` define las direcciones que atiende el servidor y `public/` contiene el CSS y el JavaScript que corre en el navegador.

### Funcionalidades

- Crear, editar y eliminar temas y enlaces.
- Votar temas y enlaces, con reordenamiento según los votos.
- Cada enlace pertenece a un tema, y al borrar un tema se borran sus enlaces (`ON DELETE CASCADE`).

### Rutas principales

| Método | Dirección | Acción |
|---|---|---|
| GET | `/temas` | Ver la lista de temas |
| POST | `/temas` | Crear un tema |
| GET | `/temas/:id` | Ver un tema con sus enlaces |
| PUT / DELETE | `/temas/:id` | Editar o eliminar un tema |
| POST | `/temas/:id/votar` | Votar un tema |
| POST | `/temas/:temaId/enlaces` | Crear un enlace en un tema |
| PUT / DELETE | `/enlaces/:id` | Editar o eliminar un enlace |
| POST | `/enlaces/:id/votar` | Votar un enlace |

### Estructura

```
app.js          Enciende el servidor
routes/         Direcciones que atiende
controllers/    Qué hace con cada pedido
models/         Base de datos SQLite
views/          Plantillas EJS
public/         CSS y JavaScript del navegador
```

## Conclusión

Cada herramienta tiene su lugar: **Express** recibe los pedidos y los reparte, **EJS** arma las páginas con
