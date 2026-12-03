// LADO: SERVIDOR (Node)
// ===== 1. TRAER LOS MODELOS =====
const Tema = require("../models/temaModel");
const Enlace = require("../models/enlaceModel");

// ===== 2. LISTAR: mostrar todos los temas =====
function listar(req, res) {
  const temas = Tema.todos();/// aplica la funcon todos a temas
  res.render("temas/index", { temas: temas });/// se le pasan dos datos al render que son una plantilla y datos, y eso datos son unan cajita 
}/// 

// ===== 3. CREAR: guardar un tema nuevo =====
function crear(req, res) {
  let titulo = req.body.titulo;/// se requiere lo que es escribio en titulo(archivo index.ejs), que rellene el body y entra en titulo

  if (titulo === undefined) {/// si el titulo viene vacio
    titulo = "";////convertirlo en vacio para no romper el flujo 
  }

  titulo = titulo.trim();             // le quito los espacios de los costados

  if (titulo !== "") { ///si el titulo es distinto al vacio 
    Tema.crear(titulo); /// se crea el titulo
  }

  res.redirect("/temas");// vuelvo a la lista
}

// ===== 4. VER: mostrar un tema con sus enlaces =====
function ver(req, res) {
  const id = req.params.id;/// id viene de temaroutes, y se guarda en constid, el params es el que ayuda a guardaro saber al ruta 
  const tema = Tema.buscar(id);///buscar nace de temamodels y recibe el id y se mete en la caja 

  if (tema === undefined) {////si el tema viene vacio 
    res.redirect("/temas");/// se redirigie a 
    return;
  }

  const enlaces = Enlace.porTema(tema.id);/// se busca el enlace por id
  res.render("temas/show", { tema: tema, enlaces: enlaces });/// se completan los espacios de dato y se renderiza 
}

// ===== 5. ACTUALIZAR: cambiar el título de un tema =====
function actualizar(req, res) {
  const id = req.params.id;
  let titulo = req.body.titulo;

  if (titulo === undefined) {
    titulo = "";
  }

  titulo = titulo.trim();

  if (titulo === "") {                // si está vacío, rechazo el pedido
    res.status(400).json({ error: "El título no puede estar vacío" });
    return;
  }

  Tema.actualizar(id, titulo);////actualizar nace de models/tememodels.js y temas es la caja de tareas del model
  res.json({ ok: true });
}

// ===== 6. ELIMINAR: borrar un tema =====
function eliminar(req, res) {
  const id = req.params.id;
  Tema.eliminar(id);
  res.json({ ok: true });
}

// ===== 7. VOTAR: sumar un voto a un tema =====
function votar(req, res) {
  const id = req.params.id;
  const tema = Tema.votar(id);

  if (tema === undefined) {           // si el tema no existe, aviso
    res.status(404).json({ error: "Tema no encontrado" });
    return;
  }

  res.json({ votos: tema.votos });
}

// ===== 8. ENTREGAR LAS TAREAS =====
module.exports = {/// casilleo que ayuda a entregar funciones a lo largo del archivo
  listar: listar,////etiqueta:funcion 
  crear: crear,
  ver: ver,
  actualizar: actualizar,
  eliminar: eliminar,
  votar: votar
};