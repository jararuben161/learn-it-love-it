// LADO: SERVIDOR (Node)
// Traer la conexión a la base de datos
const db = require("./db");

// Traer todos los temas, el más votado primero
function todos() {
  const consulta = db.prepare("SELECT * FROM temas ORDER BY votos DESC, id DESC");/// que db prepare el query 
  const lista = consulta.all();
  return lista;
}

// Traer un solo tema por su id
function buscar(id) {
  const consulta = db.prepare("SELECT * FROM temas WHERE id = ?");
  const tema = consulta.get(id);
  return tema;
}

// Guardar un tema nuevo
function crear(titulo) {
  const consulta = db.prepare("INSERT INTO temas (titulo) VALUES (?)");
  consulta.run(titulo); /// run es una funcion que significa "hacelo"
}

// Cambiar el título de un tema
function actualizar(id, titulo) {
  const consulta = db.prepare("UPDATE temas SET titulo = ? WHERE id = ?");
  consulta.run(titulo, id);
}

// Borrar un tema
function eliminar(id) {
  const consulta = db.prepare("DELETE FROM temas WHERE id = ?");
  consulta.run(id);
}

// Sumar un voto y devolver el tema ya actualizado
function votar(id) {
  const sumar = db.prepare("UPDATE temas SET votos = votos + 1 WHERE id = ?");
  sumar.run(id);
  const tema = buscar(id);
  return tema;
}

// Entregar las funciones a quien las pida
module.exports = {
  todos: todos,
  buscar: buscar,
  crear: crear,
  actualizar: actualizar,
  eliminar: eliminar,
  votar: votar
};