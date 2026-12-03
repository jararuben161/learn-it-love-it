// LADO: SERVIDOR (Node)

// ===== 1. TRAER LAS HERRAMIENTAS =====
const express = require("express");/// se mete express en una caja varibale, express es una herramienta que nos yuda a rmar el servidor 
const path = require("path");/// path esun aherramienta que arma direcciones de carpeta 
require("./models/db");

// ===== 2. CREAR EL SERVIDOR =====
const app = express();/// express guardado en app nos ayuda a configurarlo en como se vera la apgina, como leer datos, repartir pedidos, se quda escuchando pedidosen el port
const PORT = 3000;

// ===== 3. CONFIGURAR EL SERVIDOR =====
// Decirle que las páginas se arman con EJS
app.set("view engine", "ejs");///set e suna funcion del servidor que configura el motor de vistas y que su  valor es ejs//de como se ve  

// Decirle en qué carpeta están las páginas
app.set("views", path.join(__dirname, "views"));///se hace una interpolacion en dirname se une este ajuste con join a la direccion de una carpeta con path, la segunda views es la subcarpeta//de lugar 

// Poder leer lo que llega de los formularios
app.use(express.urlencoded({ extended: true })); ///se establece que se leeran los formularios por medio del urlencoded///use instala una especie de filtro el servidor que permite 
// Poder leer los datos en formato JSON (los que manda fetch)
app.use(express.json());

// Entregar los archivos de la carpeta public (CSS y JS del navegador)
app.use(express.static(path.join(__dirname, "public")));

// ===== 4. TRAER LAS RUTAS =====
const temaRoutes = require("./routes/temaRoutes");
const enlaceRoutes = require("./routes/enlaceRoutes");

// ===== 5. CONECTAR LAS RUTAS =====
app.use("/temas", temaRoutes);/// se entrego el mapa en al cajon 
app.use("/enlaces", enlaceRoutes);

// ===== 6. PÁGINA PRINCIPAL =====
// Cuando alguien entra a "/", lo mando a "/temas"
function irATemas(req, res) { /// com ir a temas por medio del response
  res.redirect("/temas");
}
app.get("/", irATemas);/// ver que hay en irAtemas 

// ===== 7. ENCENDER EL SERVIDOR =====
// Esta función solo escribe un mensaje en la terminal
function avisarQueEstaListo() {
  console.log("Servidor escuchando en http://localhost:" + PORT);
}
app.listen(PORT, avisarQueEstaListo);