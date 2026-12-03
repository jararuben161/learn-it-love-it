// LADO: SERVIDOR (Node)
// ===== 1. TRAER LOS MODELOS =====
const Enlace = require("../models/enlaceModel");
const Tema = require("../models/temaModel");

// ===== 2. FUNCIÓN AYUDANTE: arreglar la URL =====
// Si la dirección no empieza con http:// o https://, se lo agrego
function arreglarUrl(url) {
  const minuscula = url.toLowerCase();////se pasa el textoe n minuscula

  if (minuscula.startsWith("http://")) { ///se compara el con que inicia 
    return url;
  }
  if (minuscula.startsWith("https://")) {
    return url;
  }

  return "https://" + url;
}

// ===== 3. CREAR: guardar un enlace nuevo dentro de un tema =====
function crear(req, res) {
  const temaId = req.params.temaId;///temaId sale de un comodin de ruta,

  // Reviso que el tema exista
  const tema = Tema.buscar(temaId);///vtema vieen del requiere, buscar de temamodel.js
  if (tema === undefined) {/// se verifica  el vacio
    res.redirect("/temas"); ///se redirige a 
    return;
  }

  let titulo = req.body.titulo;
  let url = req.body.url;

  if (titulo === undefined) {
    titulo = "";
  }
  if (url === undefined) {
    url = "";
  }

  titulo = titulo.trim();
  url = url.trim();

  // Solo guardo si hay título Y hay URL
  if (titulo !== "" && url !== "") {
    const urlCorregida = arreglarUrl(url);
    Enlace.crear(temaId, titulo, urlCorregida);
  }

  res.redirect("/temas/" + temaId);   // vuelvo a la página del mismo tema
}

// ===== 4. ACTUALIZAR: cambiar título y URL de un enlace =====
function actualizar(req, res) {
  const id = req.params.id;/// de la direccion /enalces/7
  let titulo = req.body.titulo;/// dentro del pedido
  let url = req.body.url;/// dentro del pedido com u nsobre

  if (titulo === undefined) {
    titulo = "";
  }
  if (url === undefined) {
    url = "";
  }

  titulo = titulo.trim();
  url = url.trim();

  // Si falta el título O falta la URL, rechazo el pedido
  if (titulo === "" || url === "") {
    res.status(400).json({ error: "Título y URL son obligatorios" });
    return;
  }

  const urlCorregida = arreglarUrl(url);
  Enlace.actualizar(id, titulo, urlCorregida);
  res.json({ ok: true });
}

// ===== 5. ELIMINAR: borrar un enlace =====
function eliminar(req, res) {
  const id = req.params.id;
  Enlace.eliminar(id);
  res.json({ ok: true });
}

// ===== 6. VOTAR: sumar un voto a un enlace =====
function votar(req, res) {
  const id = req.params.id;
  const enlace = Enlace.votar(id);///se verifica el voto en el query

  if (enlace === undefined) {         // si el enlace no existe, aviso
    res.status(404).json({ error: "Enlace no encontrado" });
    return;
  }

  res.json({ votos: enlace.votos });
}

// ===== 7. ENTREGAR LAS TAREAS =====
module.exports = {
  crear: crear,
  actualizar: actualizar,
  eliminar: eliminar,
  votar: votar
};